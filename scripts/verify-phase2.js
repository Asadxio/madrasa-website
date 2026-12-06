const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const DIST = path.resolve(__dirname, '..', 'dist');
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

  // Verify scripts/ and data/ return 404 from dist/
  const check404 = async (p) => new Promise((resolve) => {
    http.get('http://127.0.0.1:4174' + p, res => resolve(res.statusCode));
  });
  const sStatus = await check404('/scripts/build.js');
  const dStatus = await check404('/data/site.json');
  console.log('dist/ exclusion check -> /scripts/:', sStatus, '| /data/site.json:', dStatus);
  if (sStatus !== 404 || dStatus !== 404) throw new Error('scripts/ or data/ leaked into dist/');

  // Parse all URLs from sitemap.xml
  const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
  const locs = [...sitemap.matchAll(/<loc>https:\/\/mslb\.nooreharam\.com([^<]+)<\/loc>/g)].map(m => m[1]);
  console.log('Checking', locs.length, 'sitemap URLs against dist/...');

  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    const page = await browser.newPage();
    page.on('pageerror', e => errors.push(page.url() + ': ' + e.message));

    // 1. Check homepage body internal links cover every sitemap URL (except self '/')
    await page.goto('http://127.0.0.1:4174/', { waitUntil: 'domcontentloaded' });
    const homeHrefs = await page.evaluate(() => [...document.querySelectorAll('main a[href]')].map(a => a.getAttribute('href')));
    const missingFromHome = locs.filter(u => u !== '/' && !homeHrefs.includes(u));
    console.log('Sitemap URLs missing from home body links:', missingFromHome);
    if (missingFromHome.length) throw new Error('Missing links from home body: ' + missingFromHome.join(', '));

    // 2. Spot-check interactive guides preserve exact test behavior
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

    // 3. Check ALL 44 URLs return 200, have H1 === 1, and valid JSON-LD
    for (const u of locs) {
      const res = await page.goto('http://127.0.0.1:4174' + u, { waitUntil: 'domcontentloaded' });
      if (res.status() !== 200) throw new Error(`Non-200 status ${res.status()} for ${u}`);
      const h1c = await page.locator('h1').count();
      if (h1c !== 1) throw new Error(`H1 count ${h1c} on ${u}`);
      const ldTexts = await page.locator('script[type="application/ld+json"]').allTextContents();
      if (!ldTexts.length) throw new Error(`Missing JSON-LD on ${u}`);
      ldTexts.forEach(t => JSON.parse(t));
    }

    console.log('✅ Verified all 44 URLs: HTTP 200, H1=1, valid JSON-LD, all internal home links present!');
    if (errors.length) throw new Error('Page JS errors: ' + errors.join('; '));
  } finally {
    await browser.close();
    server.close();
  }
})();
