const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);
const { chromium } = require('playwright');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.toml': 'text/plain'
};

const ROOT = process.cwd();

const server = http.createServer((req, res) => {
  let reqPath = (req.url || '/').split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(ROOT, reqPath);
  if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const p404 = path.join(ROOT, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.existsSync(p404) ? fs.readFileSync(p404) : 'Not Found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

(async () => {
  await new Promise(resolve => server.listen(4173, '127.0.0.1', resolve));
  console.log('Local server running at http://127.0.0.1:4173');

  const consoleErrors = [];
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    page.on('pageerror', err => consoleErrors.push('pageerror: ' + err.message));
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push('console.error: ' + msg.text());
    });

    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(800);

    const checks = await page.evaluate(() => {
      const prayerItems = [...document.querySelectorAll('#dashPrayerList li')].map(el => el.textContent.trim());
      const eventsItems = [...document.querySelectorAll('#dashEventsList li')].map(el => el.textContent.trim());
      const quoteText = document.querySelectorAll('.dash-card')[2]?.textContent?.trim() || '';
      const hijriText = document.getElementById('hijriDate')?.textContent?.trim() || '';
      const hasThreeOnInit = typeof window.THREE !== 'undefined';
      const hasFirebaseOnInit = typeof window.firebase !== 'undefined';
      const appRowVisible = !!document.querySelector('.app-store-row');
      const phoneMockVisible = !!document.querySelector('.phone-mock');
      const heroStatNums = [...document.querySelectorAll('.hero-stats .num')].map(e => e.textContent.trim());
      const yearText = document.querySelector('.js-year')?.textContent?.trim();
      return {
        prayerItems, eventsItems, quoteHasWisdom: quoteText.includes('Sunan Ibn Majah'),
        hijriText, hasThreeOnInit, hasFirebaseOnInit, appRowVisible, phoneMockVisible,
        heroStatNums, yearText
      };
    });

    // Test Urdu language toggle -> Hijri localization
    await page.evaluate(() => window.applyLang && window.applyLang('ur'));
    await page.waitForTimeout(200);
    const hijriUrdu = await page.locator('#hijriDate').textContent();
    await page.evaluate(() => window.applyLang && window.applyLang('en'));

    // Check zakat-calculator.html
    await page.goto('http://127.0.0.1:4173/zakat-calculator.html', { waitUntil: 'domcontentloaded' });
    await page.locator('#gold22').fill('100');
    const zakatRes = {
      badge: await page.locator('#rateAsOfBadge').textContent(),
      due: await page.locator('#zakatDueAmount').textContent(),
      status: await page.locator('#nisabStatusText').textContent()
    };

    // Check verify.html
    await page.goto('http://127.0.0.1:4173/verify.html', { waitUntil: 'domcontentloaded' });
    const verifyRes = {
      robots: await page.locator('meta[name="robots"]').getAttribute('content'),
      placeholder: await page.locator('#certInput').getAttribute('placeholder')
    };

    // Check JSON-LD validity
    const indexRaw = fs.readFileSync('index.html', 'utf8');
    const ldMatch = indexRaw.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    const ldGraph = JSON.parse(ldMatch[1])['@graph'];

    console.log('\n=== FUNCTIONAL VERIFICATION ===');
    console.log('Home checks:', JSON.stringify(checks, null, 2));
    console.log('Hijri (Urdu switch):', hijriUrdu);
    console.log('Zakat checks:', JSON.stringify(zakatRes, null, 2));
    console.log('Verify checks:', JSON.stringify(verifyRes, null, 2));
    console.log('JSON-LD valid items:', ldGraph.length);
    console.log('Console/Page errors:', consoleErrors);

    if (consoleErrors.length > 0) throw new Error('Console errors found: ' + consoleErrors.join('; '));
    if (!checks.prayerItems.some(x => x.includes('Zuhr'))) throw new Error('Zuhr missing from prayer times!');
    if (!checks.quoteHasWisdom) throw new Error('Quote card overwritten!');
    if (checks.hasThreeOnInit) throw new Error('Three.js loaded eagerly on initial load!');
    if (checks.hasFirebaseOnInit) throw new Error('Firebase loaded eagerly on initial load!');
    if (!checks.appRowVisible || !checks.phoneMockVisible) throw new Error('#app elements missing!');
  } finally {
    await browser.close();
  }

  console.log('\n🔦 Running Lighthouse Mobile Audit against local Phase 1 server...');
  try {
    await execAsync(
      'npx lighthouse http://127.0.0.1:4173/ --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless" --output=json --output-path=lighthouse-phase1.json',
      { timeout: 120000 }
    );
    const lh = JSON.parse(fs.readFileSync('lighthouse-phase1.json', 'utf8'));
    console.log('\n=== LIGHTHOUSE PHASE 1 MOBILE SCORES ===');
    for (const [k, v] of Object.entries(lh.categories)) {
      console.log(`  ${k}: ${Math.round(v.score * 100)}`);
    }
    ['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift', 'speed-index', 'interactive'].forEach(id => {
      if (lh.audits[id]) console.log(`  ${id}: ${lh.audits[id].displayValue}`);
    });
  } catch (lhErr) {
    console.error('Lighthouse run error:', lhErr.message);
  }

  server.close();
})();
