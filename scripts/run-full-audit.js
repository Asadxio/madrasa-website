// @ts-check
const { chromium } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');
const fs = require('fs');
const path = require('path');

const PAGES = [
  { path: '/', file: 'index.html', name: 'Homepage' },
  { path: '/hajj-umrah-guide.html', file: 'hajj-umrah-guide.html', name: "Women's Umrah & Hajj Guide" },
  { path: '/womens-namaz-guide.html', file: 'womens-namaz-guide.html', name: "Women's Namaz Guide" },
  { path: '/womens-hijab-guide.html', file: 'womens-hijab-guide.html', name: "Women's Hijab & Mahram Guide" },
  { path: '/womens-taharah-guide.html', file: 'womens-taharah-guide.html', name: "Women's Taharah & Ghusl Guide" },
  { path: '/daily-duas.html', file: 'daily-duas.html', name: 'Daily Masnoon Duas & Azkar' },
  { path: '/zakat-calculator.html', file: 'zakat-calculator.html', name: 'Gold & Silver Zakat Calculator' },
  { path: '/islamic-quiz.html', file: 'islamic-quiz.html', name: 'Interactive Islamic Quiz & Sanad' },
  { path: '/tosha-khatam-qadria.html', file: 'tosha-khatam-qadria.html', name: 'Tosha & Khatam-e-Qadria Guide' },
  { path: '/404.html', file: '404.html', name: 'Custom 404 Page' }
];

const BASE_URL = 'https://mslb.nooreharam.com';

(async () => {
  console.log('🚀 Starting Comprehensive Phase 0 Audit...');
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const auditReport = {
    timestamp: new Date().toISOString(),
    pages: [],
    globalIssues: []
  };

  for (const item of PAGES) {
    console.log(`\nAuditing: ${item.name} (${item.path})...`);
    const pageReport = {
      name: item.name,
      path: item.path,
      file: item.file,
      url: `${BASE_URL}${item.path}`,
      meta: {},
      headings: [],
      mobileOverflow: {},
      axe: {},
      brokenLinks: [],
      brokenImages: [],
      claimsAndAnomalies: []
    };

    // 1. Load desktop
    await page.setViewportSize({ width: 1280, height: 800 });
    const response = await page.goto(pageReport.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    pageReport.status = response?.status();

    await page.waitForTimeout(1000);

    // Meta & Headings
    pageReport.meta = await page.evaluate(() => {
      const getMeta = (name) => document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.getAttribute('content') || null;
      return {
        title: document.title,
        titleLength: document.title ? document.title.length : 0,
        description: getMeta('description'),
        descLength: getMeta('description') ? getMeta('description').length : 0,
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || null,
        ogTitle: getMeta('og:title'),
        ogDesc: getMeta('og:description'),
        ogImage: getMeta('og:image'),
        ogUrl: getMeta('og:url'),
        ogLocale: getMeta('og:locale'),
        twitterCard: getMeta('twitter:card'),
        hreflangs: Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]')).map(l => ({
          hreflang: l.getAttribute('hreflang'),
          href: l.getAttribute('href')
        }))
      };
    });

    pageReport.headings = await page.evaluate(() => {
      const hs = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      return Array.from(hs).map(h => ({
        tag: h.tagName.toLowerCase(),
        text: (h.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80)
      }));
    });

    // Broken links and images
    const linkCheck = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href'));
      const images = Array.from(document.querySelectorAll('img')).map(img => ({
        src: img.getAttribute('src'),
        alt: img.getAttribute('alt'),
        naturalWidth: img.naturalWidth
      }));
      return { links, images };
    });

    pageReport.brokenImages = linkCheck.images.filter(img => img.naturalWidth === 0 && img.src && !img.src.startsWith('data:'));
    pageReport.imagesMissingAlt = linkCheck.images.filter(img => img.alt === null || img.alt === undefined);

    // Axe audit
    try {
      const axeResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();

      pageReport.axe = {
        totalViolations: axeResults.violations.length,
        critical: axeResults.violations.filter(v => v.impact === 'critical').map(v => ({ id: v.id, desc: v.description, nodes: v.nodes.length })),
        serious: axeResults.violations.filter(v => v.impact === 'serious').map(v => ({ id: v.id, desc: v.description, nodes: v.nodes.length })),
        moderate: axeResults.violations.filter(v => v.impact === 'moderate').map(v => ({ id: v.id, desc: v.description, nodes: v.nodes.length })),
        minor: axeResults.violations.filter(v => v.impact === 'minor').map(v => ({ id: v.id, desc: v.description, nodes: v.nodes.length }))
      };
    } catch (e) {
      pageReport.axe = { error: e.message };
    }

    // Mobile layout audit (360px & 375px)
    for (const vw of [360, 375]) {
      await page.setViewportSize({ width: vw, height: 640 });
      await page.waitForTimeout(500);
      const overflow = await page.evaluate((width) => {
        const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
        return {
          viewport: width,
          scrollWidth: sw,
          hasOverflow: sw > width + 2
        };
      }, vw);
      pageReport.mobileOverflow[`${vw}px`] = overflow;
    }

    // Content claims and anomalies scanner
    const textContent = await page.evaluate(() => document.body.innerText || '');
    const claims = [];
    if (/4\.8\s*★|4\.8\s*stars/i.test(textContent)) claims.push('Rating claim: 4.8★');
    if (/2,?000\+\s*downloads/i.test(textContent)) claims.push('Download claim: 2,000+ downloads');
    if (/play\.google\.com/i.test(await page.content())) claims.push('Play Store generic link present');
    if (/500\+\s*students/i.test(textContent)) claims.push('Student count claim: 500+ students');
    if (/5\+\s*years/i.test(textContent)) claims.push('Experience claim: 5+ years');
    if (/Registered Educational Trust/i.test(textContent)) claims.push('Trust registration claim without public registration number');
    if (/Maslak Aala Hazrat Certified Curriculum/i.test(textContent)) claims.push('Curriculum certification claim (who certified?)');
    if (/2025\s*[-–]\s*20?26/i.test(textContent)) claims.push('Academic year reference: 2025-26');
    if (/Our Campus/i.test(textContent)) claims.push('Campus photo tile for online madrasa');
    if (/Fatimah Rashida/i.test(textContent)) claims.push('Generic board/principal name: Fatimah Rashida');
    if (/Maulana Abdul Qadeer/i.test(textContent)) claims.push('Generic director name: Maulana Abdul Qadeer');

    pageReport.claimsAndAnomalies = claims;
    auditReport.pages.push(pageReport);
  }

  await browser.close();

  fs.writeFileSync(path.join(__dirname, '..', 'audit-raw.json'), JSON.stringify(auditReport, null, 2), 'utf-8');
  console.log('\n✅ Audit completed successfully! Saved raw report to audit-raw.json');
})();
