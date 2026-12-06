const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(DIST, reqPath === '/' ? 'index.html' : reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!filePath.startsWith(DIST) || !fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(path.join(DIST, '404.html')));
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

(async () => {
  await new Promise(resolve => server.listen(4174, '127.0.0.1', resolve));

  const check404 = async p => new Promise(resolve => {
    http.get('http://127.0.0.1:4174' + p, res => resolve(res.statusCode));
  });
  const sStatus = await check404('/scripts/build.js');
  const dStatus = await check404('/data/site.json');
  console.log('dist/ exclusion check -> /scripts/:', sStatus, '| /data/site.json:', dStatus);
  if (sStatus !== 404 || dStatus !== 404) throw new Error('scripts/ or data/ leaked into dist/');

  const pagesMeta = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/pages.json'), 'utf8'));
  const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/site.json'), 'utf8'));
  const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
  const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

  const expectedIndexableUrls = pagesMeta.pages.filter(p => p.index).map(p => site.baseUrl + p.path);
  console.log('Sitemap URLs:', sitemapLocs.length, '| Expected indexable:', expectedIndexableUrls.length);
  if (JSON.stringify(sitemapLocs) !== JSON.stringify(expectedIndexableUrls)) {
    throw new Error(`Sitemap mismatch!\nActual: ${sitemapLocs.join(', ')}\nExpected: ${expectedIndexableUrls.join(', ')}`);
  }

  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    const page = await browser.newPage();
    page.on('pageerror', e => errors.push(page.url() + ': ' + e.message));

    // 1. Homepage links cover every non-home sitemap URL
    await page.goto('http://127.0.0.1:4174/', { waitUntil: 'domcontentloaded' });
    const homeHrefs = await page.evaluate(() => [...document.querySelectorAll('main a[href]')].map(a => a.getAttribute('href')));
    const missingFromHome = pagesMeta.pages
      .filter(p => p.index && p.path !== '/' && !homeHrefs.includes(p.path))
      .map(p => p.path);
    console.log('Indexable URLs missing from home body links:', missingFromHome);
    if (missingFromHome.length) throw new Error('Missing links from home body: ' + missingFromHome.join(', '));

    // 2. Interactive regression checks
    await page.goto('http://127.0.0.1:4174/daily-duas.html', { waitUntil: 'domcontentloaded' });
    const duaCount = await page.locator('.dua-card').count();
    if (duaCount !== 6) throw new Error('Expected 6 .dua-card items, got ' + duaCount);

    await page.goto('http://127.0.0.1:4174/womens-taharah-guide.html', { waitUntil: 'domcontentloaded' });
    const fardCount = await page.locator('.fard-card').count();
    const stepCount = await page.locator('.step-item').count();
    if (fardCount !== 3 || stepCount !== 6) throw new Error(`Taharah cards/steps mismatch: ${fardCount}/${stepCount}`);

    await page.goto('http://127.0.0.1:4174/zakat-calculator.html', { waitUntil: 'domcontentloaded' });
    await page.locator('#gold22').fill('100');
    const zDue = await page.locator('#zakatDueAmount').textContent();
    const zBadge = await page.locator('#rateAsOfBadge').textContent();
    console.log('Zakat test:', zBadge, 'Due:', zDue);

    // 3. Audit ALL 45 pages in dist/
    for (const p of pagesMeta.pages) {
      const res = await page.goto('http://127.0.0.1:4174' + p.path, { waitUntil: 'domcontentloaded' });
      if (res.status() !== 200) throw new Error(`Non-200 status ${res.status()} for ${p.path}`);

      const h1c = await page.locator('h1').count();
      if (h1c !== 1) throw new Error(`H1 count ${h1c} on ${p.path}`);

      // Robots meta must match p.index
      const robots = await page.locator('meta[name="robots"]').getAttribute('content');
      if (p.index && (!robots || robots.includes('noindex'))) {
        throw new Error(`Expected indexable robots meta on ${p.path}, got ${robots}`);
      }
      if (!p.index && (!robots || !robots.includes('noindex'))) {
        throw new Error(`Expected noindex robots meta on ${p.path}, got ${robots}`);
      }

      // Canonical == site.baseUrl + p.path
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      const expectedCanonical = site.baseUrl + p.path;
      if (canonical !== expectedCanonical) {
        throw new Error(`Canonical mismatch on ${p.path}: ${canonical} vs ${expectedCanonical}`);
      }

      // No public visibility of TODO-REVIEW-BY-USTADHA in default public build
      const visibleText = await page.evaluate(() => {
        const clone = document.body.cloneNode(true);
        clone.querySelectorAll('script, style, noscript, svg').forEach(el => el.remove());
        return (clone.textContent || '').replace(/\s+/g, ' ').trim();
      });
      if (visibleText.includes('TODO-REVIEW-BY-USTADHA')) {
        throw new Error(`Public TODO-REVIEW-BY-USTADHA leak on ${p.path}`);
      }

      // Validate JSON-LD & ensure EVERY FAQPage question is visibly present on the page
      const ldTexts = await page.locator('script[type="application/ld+json"]').allTextContents();
      if (p.path !== '/verify.html' && !ldTexts.length) throw new Error(`Missing JSON-LD on ${p.path}`);
      const visibleLower = visibleText.toLowerCase();
      for (const rawLd of ldTexts) {
        const parsed = JSON.parse(rawLd);
        const nodes = parsed['@graph'] || [parsed];
        for (const node of nodes) {
          if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
            for (const q of node.mainEntity) {
              const snippet = q.name.replace(/\s+/g, ' ').toLowerCase().slice(0, 26);
              if (!visibleLower.includes(snippet)) {
                throw new Error(`Hidden FAQPage JSON-LD question on ${p.path}: ${q.name}`);
              }
            }
          }
        }
      }
    }

    console.log(`✅ Verified all ${pagesMeta.pages.length} pages (${expectedIndexableUrls.length} indexable in sitemap, ${pagesMeta.pages.length - expectedIndexableUrls.length} noindex), canonicals == sitemap, visible FAQPage match, and 0 public TODO-REVIEW-BY-USTADHA leaks!`);
    if (errors.length) throw new Error('Page JS errors: ' + errors.join('; '));
  } finally {
    await browser.close();
    server.close();
  }
})();
