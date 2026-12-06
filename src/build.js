// @ts-check
const fs = require('fs');
const path = require('path');

const { loadSiteData, renderPage, escapeHtml } = require('./templates/layout');
const { COURSE_SLUG_MAP, TEACHER_SLUG_MAP, buildAllCoursePages } = require('./content/course-guides');
const { buildInfoPages } = require('./content/info-pages');
const { buildSeasonal2027Pages } = require('./content/seasonal-2027');
const { EXISTING_GUIDE_UPDATES } = require('./content/existing-guides-refresh');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const LAST_MOD = '2026-12-06';

function countWords(html) {
  const bodyOnly = (html.match(/<body[\s\S]*?<\/body>/i) || [html])[0];
  const text = bodyOnly
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text ? text.split(' ').filter(Boolean).length : 0;
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyDir(src, dest) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function run() {
  console.log('🏗️ Building Madarsa Tus Salikat Lil Banat (Phase 2 Architecture)...');
  const data = loadSiteData(ROOT);
  const { site, courses, teachers } = data;

  const newPages = [
    ...buildAllCoursePages(ROOT, data),
    ...buildInfoPages(data),
    ...buildSeasonal2027Pages(data)
  ];

  // 1. Write all generated clean-URL pages into ROOT (for local dev/tests)
  const reportRows = [];
  for (const page of newPages) {
    const rendered = renderPage({ site, ...page });
    const outFile = path.join(ROOT, page.file);
    ensureDir(path.dirname(outFile));
    fs.writeFileSync(outFile, rendered, 'utf8');
    const words = countWords(rendered);
    const isGuide = page.ogType === 'article' || page.path.includes('-guide') || page.path.includes('muharram');
    const minReq = isGuide ? 1000 : 600;
    reportRows.push({ url: page.path, file: page.file, words, minReq, ok: words >= minReq });
  }

  // 2. Refresh the 8 existing standalone guide pages (preserving exact URLs & interactive logic)
  for (const [fileName, cfg] of Object.entries(EXISTING_GUIDE_UPDATES)) {
    const filePath = path.join(ROOT, fileName);
    if (!fs.existsSync(filePath)) continue;
    let raw = fs.readFileSync(filePath, 'utf8');

    // Remove previous generated .guide-editorial block for idempotency
    raw = raw.replace(/\s*<!-- Phase 2 Guide Expansion -->[\s\S]*?<!-- \/Phase 2 Guide Expansion -->/g, '');

    // Update dateModified / add TODO-REVIEW-BY-USTADHA note
    raw = raw.replace(/"dateModified":\s*"[^"]+"/g, `"dateModified": "${LAST_MOD}"`);

    // Relabel Zakat sample defaults without unverified as-of date per Phase 2 instruction
    if (fileName === 'zakat-calculator.html') {
      raw = raw.replace(
        /<span class="card-badge" id="rateAsOfBadge">[^<]+<\/span>/,
        '<span class="card-badge" id="rateAsOfBadge">Sample Defaults (TODO-CONFIRM)</span>'
      );
      raw = raw.replace(
        /Editable gold &amp; silver rates: pre-filled with reference INR defaults as of <strong>[^<]+<\/strong>[^<]+<mark[^>]*>TODO-CONFIRM<\/mark>[^<]+<span class="unit-label">[^<]+<\/span>[^<]+/,
        'Sample default rates pre-filled (<mark style="background:rgba(201,162,75,0.2);padding:0 4px;border-radius:3px;">TODO-CONFIRM</mark>) — please enter your local jeweller\'s current rate per <span class="unit-label">per gram</span> before finalizing.'
      );
    }

    // Simplify overly verbose H1 on tosha-khatam-qadria.html if needed while preserving subheadings
    if (fileName === 'tosha-khatam-qadria.html') {
      raw = raw.replace(
        /<h1>[\s\S]*?Tosha ki Fatiha ka Tarika aur Khatam Gyarween Sharif[\s\S]*?<\/h1>/,
        '<h1>Tosha ki Fatiha &amp; Khatam-e-Qadria Guide (توشہ کی فاتحہ و ختمِ قادریہ)</h1>'
      );
    }

    const block = `\n    <!-- Phase 2 Guide Expansion -->\n${cfg.expansionHtml}\n    <!-- /Phase 2 Guide Expansion -->\n`;

    // Insert cleanly right before CTA or footer
    if (raw.includes('<!-- Call to Action Banner -->')) {
      raw = raw.replace('<!-- Call to Action Banner -->', block + '\n    <!-- Call to Action Banner -->');
    } else if (raw.includes('<!-- Support Students Call to Action -->')) {
      raw = raw.replace('<!-- Support Students Call to Action -->', block + '\n    <!-- Support Students Call to Action -->');
    } else if (raw.includes('<!-- Admission Referral Banner -->')) {
      raw = raw.replace('<!-- Admission Referral Banner -->', block + '\n      <!-- Admission Referral Banner -->');
    } else if (raw.includes('<!-- Call to Action -->')) {
      raw = raw.replace('<!-- Call to Action -->', block + '\n    <!-- Call to Action -->');
    }

    fs.writeFileSync(filePath, raw, 'utf8');
    const words = countWords(raw);
    reportRows.push({ url: '/' + fileName, file: fileName, words, minReq: 1000, ok: words >= 1000 });
  }

  // 3. Inject internal hub links into index.html body (courses, teachers, info, 8 guides, 4 seasonal)
  const indexPath = path.join(ROOT, 'index.html');
  let idxHtml = fs.readFileSync(indexPath, 'utf8');

  // Remove prior Phase 2 homepage hub section if rebuilding
  idxHtml = idxHtml.replace(/\s*<!-- Phase 2 Hub Links Directory -->[\s\S]*?<!-- \/Phase 2 Hub Links Directory -->/g, '');
  idxHtml = idxHtml.replace(/\s*<a href="\/courses\/[^"]+" class="p2-syllabus-link"[^>]*>[^<]+<\/a>/g, '');
  idxHtml = idxHtml.replace(/\s*<a href="\/ustadhas\/[^"]+" class="p2-ustadha-link"[^>]*>[^<]+<\/a>/g, '');

  // Add individual /courses/<slug>/ link inside each course card's action row
  courses.forEach(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    const marker = `<!-- Course ${courses.indexOf(c) + 1}: ${c.name} -->`;
    const cIdx = idxHtml.indexOf(marker);
    if (cIdx !== -1) {
      const applyOnlineSnippet = `<a href="#admissions" class="btn btn--secondary" style="font-size:0.85rem;padding:9px 16px;">`;
      const applyPos = idxHtml.indexOf(applyOnlineSnippet, cIdx);
      if (applyPos !== -1 && applyPos - cIdx < 2500) {
        const endBtn = idxHtml.indexOf('</a>', applyPos) + 4;
        const syllabusLink = `\n          <a href="/courses/${slug}/" class="p2-syllabus-link" style="font-size:0.85rem;padding:9px 14px;border:1px solid var(--border-gold);border-radius:6px;color:var(--emerald-deep);font-weight:600;text-decoration:none;">Full Syllabus →</a>`;
        idxHtml = idxHtml.slice(0, endBtn) + syllabusLink + idxHtml.slice(endBtn);
      }
    }
  });

  // Add profile links inside Ustadah cards
  teachers.forEach(t => {
    const tSlug = TEACHER_SLUG_MAP[t.id];
    const h3 = `<h3>${t.name}</h3>`;
    const pos = idxHtml.indexOf(h3);
    if (pos !== -1) {
      const cardClose = idxHtml.indexOf('</div>\n      </div>', pos);
      if (cardClose !== -1 && cardClose - pos < 1200) {
        const profLink = `\n        <a href="/ustadhas/${tSlug}/" class="p2-ustadha-link" style="display:inline-block;margin-top:12px;font-size:0.82rem;font-weight:700;color:var(--emerald);text-decoration:underline;">View Ustadha Profile →</a>`;
        idxHtml = idxHtml.slice(0, cardClose + 6) + profLink + idxHtml.slice(cardClose + 6);
      }
    }
  });

  // Build prominent homepage Hub Directory section directly linking all URLs in <body>
  const courseLinks = [
    `<a href="/courses/">All 12 Courses Directory</a>`,
    `<a href="/courses/aalimah-darse-nizami-online/"><strong>Aalimah Program (Dars-e-Nizami Overview)</strong></a>`,
    ...courses.map(c => `<a href="/courses/${COURSE_SLUG_MAP[c.id]}/">${escapeHtml(c.name)}</a>`)
  ].join(' · ');

  const guideLinks = [
    `<a href="/hajj-umrah-guide.html">Women's Hajj &amp; Umrah Guide</a>`,
    `<a href="/womens-namaz-guide.html">Women's Namaz Guide (Hanafi)</a>`,
    `<a href="/womens-hijab-guide.html">Women's Hijab &amp; Mahram Guide</a>`,
    `<a href="/womens-taharah-guide.html">Women's Taharah &amp; Ghusl Guide</a>`,
    `<a href="/daily-duas.html">Daily Masnoon Duas &amp; Azkar</a>`,
    `<a href="/zakat-calculator.html">Gold &amp; Silver Zakat Calculator</a>`,
    `<a href="/islamic-quiz.html">Interactive Islamic Quiz</a>`,
    `<a href="/tosha-khatam-qadria.html">Tosha &amp; Khatam-e-Qadria Guide</a>`
  ].join(' · ');

  const seasonalLinks = [
    `<a href="/ramadan-2027-womens-guide/"><strong>Ramadan 2027 Women's Guide</strong></a>`,
    `<a href="/sadaqah-fitr-and-eid-guide/">Sadaqah-ul-Fitr &amp; Eid 2027 Guide</a>`,
    `<a href="/hajj-2027-womens-guide/">Hajj 2027 Women's Guide</a>`,
    `<a href="/islamic-new-year-1449-muharram-ashura/">Islamic New Year 1449 AH &amp; Ashura</a>`
  ].join(' · ');

  const infoLinks = [
    `<a href="/about/">About Madrasa</a>`,
    `<a href="/ustadhas/">Faculty Directory</a>`,
    ...teachers.map(t => `<a href="/ustadhas/${TEACHER_SLUG_MAP[t.id]}/">${escapeHtml(t.name)}</a>`),
    `<a href="/admissions/">Admissions 2027</a>`,
    `<a href="/fees-and-timings/">Fees &amp; Timings</a>`,
    `<a href="/faq/">Full FAQ</a>`,
    `<a href="/mobile-app/">Android APK App</a>`,
    `<a href="/donate/">Support / Donate</a>`,
    `<a href="/vision-2030/">Vision 2030 Roadmap</a>`,
    `<a href="/contact/">Contact Desk</a>`,
    `<a href="/trust.html">Trust &amp; Governance</a>`,
    `<a href="/privacy-policy/">Privacy Policy</a>`,
    `<a href="/terms/">Terms of Service</a>`,
    `<a href="/donation-policy/">Donation Policy</a>`
  ].join(' · ');

  const hubDirectoryHtml = `
<!-- Phase 2 Hub Links Directory -->
<section id="guides-directory" class="section" aria-labelledby="hub-dir-heading" style="background:var(--cream);border-top:1px solid var(--border-gold-soft);padding:48px 0;">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Explore Complete Madrasa Portal</p>
      <h2 id="hub-dir-heading">Islamic Guides, Programs &amp; 2027 Resources</h2>
      <p>Direct access to every detailed course syllabus, Hanafi women's guide, calculator, and institutional policy page.</p>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;font-size:0.9rem;line-height:1.8;">
      <div style="background:var(--white);padding:20px;border-radius:10px;border:1px solid var(--border-gold-soft);">
        <h3 style="color:var(--emerald-deep);font-size:1.05rem;margin-bottom:8px;">📚 Dedicated Course Pages</h3>
        <p>${courseLinks}</p>
      </div>
      <div style="background:var(--white);padding:20px;border-radius:10px;border:1px solid var(--border-gold-soft);">
        <h3 style="color:var(--emerald-deep);font-size:1.05rem;margin-bottom:8px;">🕌 Women's Fiqh Guides &amp; Tools</h3>
        <p>${guideLinks}</p>
      </div>
      <div style="background:var(--white);padding:20px;border-radius:10px;border:1px solid var(--border-gold-soft);">
        <h3 style="color:var(--emerald-deep);font-size:1.05rem;margin-bottom:8px;">🌙 2027 Seasonal Guides</h3>
        <p>${seasonalLinks}</p>
      </div>
      <div style="background:var(--white);padding:20px;border-radius:10px;border:1px solid var(--border-gold-soft);">
        <h3 style="color:var(--emerald-deep);font-size:1.05rem;margin-bottom:8px;">🏛️ Institution, Faculty &amp; Policies</h3>
        <p>${infoLinks}</p>
      </div>
    </div>
  </div>
</section>
<!-- /Phase 2 Hub Links Directory -->
`;

  idxHtml = idxHtml.replace('<section id="legal"', hubDirectoryHtml + '\n<section id="legal"');
  fs.writeFileSync(indexPath, idxHtml, 'utf8');
  const homeWords = countWords(idxHtml);

  // 4. Generate sitemap.xml covering EVERY indexable URL
  const indexableUrls = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    ...Object.keys(EXISTING_GUIDE_UPDATES).map(f => ({ loc: '/' + f, priority: '0.9', changefreq: 'monthly' })),
    { loc: '/trust.html', priority: '0.7', changefreq: 'monthly' },
    ...newPages.map(p => ({
      loc: p.path,
      priority: p.path === '/courses/aalimah-darse-nizami-online/' || p.path === '/courses/' ? '0.95' : (p.path.includes('/courses/') || p.path.includes('2027') || p.path.includes('muharram') ? '0.85' : '0.75'),
      changefreq: p.path.includes('2027') || p.path.includes('admissions') ? 'weekly' : 'monthly'
    }))
  ];

  const sitemapEntries = indexableUrls.map(u => `  <url>
    <loc>${site.baseUrl}${u.loc}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${sitemapEntries}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

  // 5. Build clean public dist/ folder EXCLUDING scripts/, data/, src/, tests/, node_modules/, *.md
  if (fs.existsSync(DIST)) {
    fs.rmSync(DIST, { recursive: true, force: true });
  }
  ensureDir(DIST);

  const rootPublicFiles = [
    'index.html', '404.html', 'trust.html', 'verify.html', 'google7ebfe9198d39d999.html',
    'hajj-umrah-guide.html', 'womens-namaz-guide.html', 'womens-hijab-guide.html',
    'womens-taharah-guide.html', 'daily-duas.html', 'zakat-calculator.html',
    'islamic-quiz.html', 'tosha-khatam-qadria.html',
    'robots.txt', 'sitemap.xml', 'manifest.json', 'sw.js', 'CNAME'
  ];
  rootPublicFiles.forEach(f => {
    const srcF = path.join(ROOT, f);
    if (fs.existsSync(srcF)) fs.copyFileSync(srcF, path.join(DIST, f));
  });

  const publicDirs = [
    'assets', 'courses', 'ustadhas', 'about', 'admissions', 'fees-and-timings',
    'faq', 'contact', 'mobile-app', 'donate', 'vision-2030', 'privacy-policy',
    'terms', 'donation-policy', 'ramadan-2027-womens-guide', 'sadaqah-fitr-and-eid-guide',
    'hajj-2027-womens-guide', 'islamic-new-year-1449-muharram-ashura'
  ];
  publicDirs.forEach(d => {
    const srcD = path.join(ROOT, d);
    if (fs.existsSync(srcD)) copyDir(srcD, path.join(DIST, d));
  });

  // Report word counts and validate zero thin pages
  console.log('\n=== PHASE 2 WORD COUNT AUDIT ===');
  console.log(`Homepage (/): ${homeWords} words`);
  const belowMin = reportRows.filter(r => !r.ok);
  console.table(reportRows);
  console.log(`Total sitemap URLs: ${indexableUrls.length}`);
  console.log(`Clean dist/ built! Contains scripts/? ${fs.existsSync(path.join(DIST, 'scripts'))} | Contains data/? ${fs.existsSync(path.join(DIST, 'data'))}`);
  if (belowMin.length) {
    console.warn(`⚠️ Pages below word-count target: ${belowMin.map(x => `${x.url} (${x.words}/${x.minReq})`).join(', ')}`);
    process.exitCode = 2;
  } else {
    console.log('✅ ALL new & refreshed pages meet strict minimum word counts!');
  }
}

run();
