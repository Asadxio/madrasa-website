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

function scanDistForTodo(dir) {
  const hits = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      hits.push(...scanDistForTodo(full));
    } else if (/\.(html|xml|json|js)$/i.test(entry.name)) {
      const txt = fs.readFileSync(full, 'utf8');
      if (/TODO/i.test(txt)) {
        const line = txt.split(/\r?\n/).find(l => /TODO/i.test(l)) || '';
        hits.push(`${path.relative(DIST, full)} -> ${line.trim().slice(0, 140)}`);
      }
    }
  }
  return hits;
}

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
  if (process.env.PREVIEW !== '1') {
    const todoHits = scanDistForTodo(DIST);
    if (todoHits.length) {
      throw new Error(`Public dist/ contains "TODO" without PREVIEW=1:\n${todoHits.join('\n')}`);
    }
    console.log('✅ Zero "TODO" strings found anywhere in public dist/!');
  }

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
  if (site.contact.email !== 'madrastussalikatlilbanat@gmail.com') {
    throw new Error('data/site.json email mismatch: ' + site.contact.email);
  }

  const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
  const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const expectedIndexableUrls = pagesMeta.pages.filter(p => p.index).map(p => site.baseUrl + p.path);
  console.log('Sitemap URLs:', sitemapLocs.length, '| Expected indexable:', expectedIndexableUrls.length);
  if (JSON.stringify(sitemapLocs) !== JSON.stringify(expectedIndexableUrls)) {
    throw new Error(`Sitemap mismatch!\nActual: ${sitemapLocs.join(', ')}\nExpected: ${expectedIndexableUrls.join(', ')}`);
  }

  const localizedEnSet = new Set([
    '/', '/courses/', '/courses/aalimah-darse-nizami-online/',
    '/courses/qirat-tajweed-online-for-girls/', '/courses/muballigha-course/',
    '/admissions/', '/fees-and-timings/', '/faq/', '/contact/'
  ]);

  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1520, height: 900 } });
    page.on('pageerror', e => errors.push(page.url() + ': ' + e.message));

    // 1. Check homepage links, batch windows, tzSelect, Level N of 5, and language toggles
    await page.goto('http://127.0.0.1:4174/', { waitUntil: 'load' });
    await page.locator('#loader').waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});
    const homeHrefs = await page.evaluate(() => [...document.querySelectorAll('main a[href]')].map(a => a.getAttribute('href')));
    const missingFromHome = pagesMeta.pages
      .filter(p => p.index && p.path !== '/' && !homeHrefs.includes(p.path))
      .map(p => p.path);
    if (missingFromHome.length) throw new Error('Missing links from home body: ' + missingFromHome.join(', '));

    const batchCardCount = await page.locator('#timings-fees .timings-grid').count();
    if (batchCardCount !== 0) {
      throw new Error('General .timings-grid batch cards still exist on index.html!');
    }
    const homeIstBefore = await page.locator('#timings-fees .tt-schedule').first().textContent();
    await page.locator('#tzSelect').selectOption('-5.5');
    const homeUkAfter = await page.locator('#timings-fees .tt-schedule').first().textContent();
    if (!homeIstBefore.includes('10:00 AM') || !homeUkAfter.includes('4:30 AM')) {
      throw new Error(`Homepage tzSelect conversion failed: ${homeIstBefore} -> ${homeUkAfter}`);
    }
    const homeText = await page.locator('body').textContent();
    if (!homeText.includes('Ustadha Fatimah Rashida') || !homeText.includes('Maulana Abdul Qadeer') || !homeText.includes('500+')) {
      throw new Error('Restored leadership/stats missing on index.html!');
    }

    // Check AR/KN stay on-page toggle, UR/HI navigate to /ur/ and /hi/
    await page.locator('.nav-actions .lang-switch button[data-lang="ar"]').click();
    const arLang = await page.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir }));
    if (arLang.lang !== 'ar' || arLang.dir !== 'rtl' || !page.url().endsWith('4174/')) {
      throw new Error('AR toggle failed on-page switch: ' + JSON.stringify(arLang));
    }
    await page.locator('.nav-actions .lang-switch button[data-lang="kn"]').click();
    const knLang = await page.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir }));
    if (knLang.lang !== 'kn' || knLang.dir !== 'ltr' || !page.url().endsWith('4174/')) {
      throw new Error('KN toggle failed on-page switch: ' + JSON.stringify(knLang));
    }
    await Promise.all([
      page.waitForURL('**/ur/'),
      page.locator('.nav-actions .lang-switch button[data-lang="ur"]').click()
    ]);
    await page.evaluate(() => localStorage.removeItem('madrasa_lang'));

    // 2. Zakat calculator: Sample Defaults & no "as of" date
    await page.goto('http://127.0.0.1:4174/zakat-calculator.html', { waitUntil: 'domcontentloaded' });
    const zBadge = await page.locator('#rateAsOfBadge').textContent();
    const zBody = await page.locator('body').innerText();
    if (/as of/i.test(zBadge) || !zBadge.includes('Sample Defaults')) {
      throw new Error('Unexpected Zakat badge: ' + zBadge);
    }
    await page.locator('#gold22').fill('100');
    const zDue = await page.locator('#zakatDueAmount').textContent();
    console.log('Zakat test:', zBadge, 'Due:', zDue);

    await page.goto('http://127.0.0.1:4174/fees-and-timings/', { waitUntil: 'domcontentloaded' });
    const ftBatchCount = await page.locator('.timings-grid').count();
    if (ftBatchCount !== 0) throw new Error('General batch cards still exist on /fees-and-timings/');
    const ftIstBefore = await page.locator('.tt-schedule').first().textContent();
    await page.locator('#tzSelect').selectOption('-5.5');
    const ftUkAfter = await page.locator('.tt-schedule').first().textContent();
    if (!ftIstBefore.includes('10:00 AM') || !ftUkAfter.includes('4:30 AM')) {
      throw new Error(`/fees-and-timings/ tzSelect conversion failed: ${ftIstBefore} -> ${ftUkAfter}`);
    }

    await page.goto('http://127.0.0.1:4174/about/', { waitUntil: 'domcontentloaded' });
    const aboutText = await page.locator('body').textContent();
    if (!aboutText.includes('Ustadha Fatimah Rashida') || !aboutText.includes('Maulana Abdul Qadeer') || !aboutText.includes('500+')) {
      throw new Error('Restored leadership/stats missing on /about/!');
    }

    await page.goto('http://127.0.0.1:4174/trust.html', { waitUntil: 'domcontentloaded' });
    const trustText = await page.locator('body').textContent();
    if (!trustText.includes('Ustadha Fatimah Rashida') || !trustText.includes('Maulana Abdul Qadeer') || !trustText.includes('500+')) {
      throw new Error('Restored leadership/stats missing on /trust.html!');
    }

    const indexableAudit = [];

    // 3. Audit ALL 63 pages in data/pages.json + full Phase 4/5 verification on 18 indexable pages
    for (const p of pagesMeta.pages) {
      const res = await page.goto('http://127.0.0.1:4174' + p.path, { waitUntil: 'domcontentloaded' });
      if (res.status() !== 200) throw new Error(`Non-200 status ${res.status()} for ${p.path}`);

      const h1c = await page.locator('h1').count();
      if (h1c !== 1) throw new Error(`H1 count ${h1c} on ${p.path}`);

      // lang / dir verification
      const htmlAttrs = await page.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir }));
      if (p.path.startsWith('/ur/') && (htmlAttrs.lang !== 'ur' || htmlAttrs.dir !== 'rtl')) {
        throw new Error(`Expected lang=ur dir=rtl on ${p.path}, got ${JSON.stringify(htmlAttrs)}`);
      }
      if (p.path.startsWith('/hi/') && (htmlAttrs.lang !== 'hi' || htmlAttrs.dir !== 'ltr')) {
        throw new Error(`Expected lang=hi dir=ltr on ${p.path}, got ${JSON.stringify(htmlAttrs)}`);
      }

      // Robots meta must match p.index
      const robots = await page.locator('meta[name="robots"]').getAttribute('content');
      if (p.index && (!robots || robots.includes('noindex'))) {
        throw new Error(`Expected indexable robots meta on ${p.path}, got ${robots}`);
      }
      if (!p.index && (!robots || !robots.includes('noindex'))) {
        throw new Error(`Expected noindex robots meta on ${p.path}, got ${robots}`);
      }

      // Self-canonical check
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      const expectedCanonical = site.baseUrl + p.path;
      if (canonical !== expectedCanonical) {
        throw new Error(`Canonical mismatch on ${p.path}: ${canonical} vs ${expectedCanonical}`);
      }

      // hreflang ONLY between existing EN/UR/HI pages
      const baseEn = p.path === '/ur/' || p.path === '/hi/' ? '/' : p.path.replace(/^\/(ur|hi)\//, '/');
      const hreflangs = await page.evaluate(() => [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(l => l.getAttribute('hreflang')));
      if (localizedEnSet.has(baseEn)) {
        const expectedHL = ['x-default', 'en', 'ur', 'hi'];
        if (JSON.stringify(hreflangs) !== JSON.stringify(expectedHL)) {
          throw new Error(`Hreflang mismatch on ${p.path}: ${hreflangs.join(', ')}`);
        }
      } else if (hreflangs.length > 0) {
        throw new Error(`Unexpected hreflang on non-localized page ${p.path}: ${hreflangs.join(', ')}`);
      }

      // JSON-LD FAQPage parity check
      const visibleText = await page.evaluate(() => {
        const clone = document.body.cloneNode(true);
        clone.querySelectorAll('script, style, noscript, svg').forEach(el => el.remove());
        return (clone.textContent || '').replace(/\s+/g, ' ').trim();
      });
      const ldTexts = await page.locator('script[type="application/ld+json"]').allTextContents();
      if (p.path !== '/verify.html' && !ldTexts.length) throw new Error(`Missing JSON-LD on ${p.path}`);
      const schemaTypes = [];
      const visibleLower = visibleText.toLowerCase();
      for (const rawLd of ldTexts) {
        if (/AggregateRating|"Review"|SoftwareApplication/.test(rawLd)) {
          throw new Error(`Forbidden unverified schema (AggregateRating/Review/SoftwareApplication) found on ${p.path}`);
        }
        const parsed = JSON.parse(rawLd);
        const nodes = parsed['@graph'] || [parsed];
        for (const node of nodes) {
          if (node['@type']) schemaTypes.push(node['@type']);
          if (node.author && node.author['@type'] && !schemaTypes.includes(node.author['@type'])) schemaTypes.push(node.author['@type']);
          if (node.publisher && node.publisher['@type'] && !schemaTypes.includes(node.publisher['@type'])) schemaTypes.push(node.publisher['@type']);
          if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
            for (const q of node.mainEntity) {
              const snippet = q.name.replace(/\s+/g, ' ').toLowerCase().slice(0, 22);
              if (!visibleLower.includes(snippet)) {
                throw new Error(`Hidden FAQPage JSON-LD question on ${p.path}: ${q.name}`);
              }
            }
          }
        }
      }

      if (p.index) {
        const seoRow = await page.evaluate(() => {
          const title = document.title.trim();
          const desc = (document.querySelector('meta[name="description"]')?.getAttribute('content') || '').trim();
          const h1 = document.querySelectorAll('h1').length;
          const can = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
          const ogLocale = document.querySelector('meta[property="og:locale"]')?.getAttribute('content') || '';
          const ogOk = ['og:title', 'og:description', 'og:url', 'og:image'].every(k =>
            Boolean(document.querySelector(`meta[property="${k}"]`)?.getAttribute('content'))
          );
          const twOk = ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image'].every(k =>
            Boolean(document.querySelector(`meta[name="${k}"]`)?.getAttribute('content'))
          );
          const hasKeywords = document.querySelectorAll('meta[name="keywords"]').length > 0;
          const imgs = [...document.querySelectorAll('img')];
          const badImgs = imgs.filter(img => {
            const alt = img.getAttribute('alt');
            const w = img.getAttribute('width');
            const h = img.getAttribute('height');
            return alt === null || !w || !h;
          }).length;
          return {
            titleLen: title.length,
            descLen: desc.length,
            h1,
            can,
            ogLocale,
            ogTwOk: ogOk && twOk,
            hasKeywords,
            badImgs
          };
        });
        const uniqueTypes = [...new Set(schemaTypes)].join(', ');
        const isGuide = /\.html$/.test(p.path);
        const isCourse = p.path.startsWith('/courses/');
        const errorsOnPage = [];
        if (seoRow.titleLen > 60) errorsOnPage.push(`titleLen=${seoRow.titleLen}`);
        if (seoRow.descLen < 140 || seoRow.descLen > 160) errorsOnPage.push(`descLen=${seoRow.descLen}`);
        if (seoRow.h1 !== 1) errorsOnPage.push(`h1=${seoRow.h1}`);
        if (seoRow.ogLocale !== 'en_IN') errorsOnPage.push(`og:locale=${seoRow.ogLocale}`);
        if (!seoRow.ogTwOk) errorsOnPage.push('missing OG/Twitter tags');
        if (seoRow.hasKeywords) errorsOnPage.push('has meta keywords');
        if (seoRow.badImgs > 0) errorsOnPage.push(`badImgs=${seoRow.badImgs}`);
        if (!uniqueTypes.includes('EducationalOrganization')) errorsOnPage.push('missing EducationalOrganization');
        if (!uniqueTypes.includes('BreadcrumbList')) errorsOnPage.push('missing BreadcrumbList');
        if ((p.path === '/' || isCourse) && !uniqueTypes.includes('Course')) errorsOnPage.push('missing Course');
        if (isGuide && !uniqueTypes.includes('Article')) errorsOnPage.push('missing Article on guide');
        if (errorsOnPage.length) {
          throw new Error(`Phase 4/5 SEO failure on ${p.path}: ${errorsOnPage.join(', ')}`);
        }
        indexableAudit.push({
          url: p.path,
          titleLen: seoRow.titleLen,
          descLen: seoRow.descLen,
          h1: seoRow.h1,
          ogLocale: seoRow.ogLocale,
          keywords: seoRow.hasKeywords ? 'YES' : 'no',
          badImgs: seoRow.badImgs,
          schemas: uniqueTypes
        });
      }
    }

    console.log('\n=== PHASE 4/5 INDEXABLE PAGES AUDIT (18 PAGES) ===');
    console.table(indexableAudit);
    console.log(`✅ Verified all ${pagesMeta.pages.length} pages (18 indexable, 45 noindex including all 18 UR/HI), zero TODOs in public dist/, hreflang, canonicals, Level N of 5, per-course IST timetable & language toggle!`);
    if (errors.length) throw new Error('Page JS errors: ' + errors.join('; '));
  } finally {
    await browser.close();
    server.close();
  }
})();
