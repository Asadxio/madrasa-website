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
const PREVIEW = process.env.PREVIEW === '1';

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

function extractVisibleFaqHtml(rawHtml) {
  const blocks = [...rawHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  const faqs = [];
  for (const m of blocks) {
    try {
      const json = JSON.parse(m[1]);
      const graph = json['@graph'] || [json];
      for (const node of graph) {
        if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
          for (const q of node.mainEntity) {
            if (q && q.name && q.acceptedAnswer && q.acceptedAnswer.text) {
              faqs.push({ q: q.name, a: q.acceptedAnswer.text });
            }
          }
        }
      }
    } catch {
      // Ignore malformed unrelated blocks
    }
  }
  if (!faqs.length) return '';
  const items = faqs.map(f => `
      <div style="margin-bottom:12px;">
        <p style="margin-bottom:4px;"><strong>Q: ${escapeHtml(f.q)}</strong></p>
        <p style="margin-bottom:0;color:var(--charcoal-soft);">${escapeHtml(f.a)}</p>
      </div>`).join('\n');
  return `
      <div class="guide-faq-block" style="margin-top:16px;border-top:1px solid rgba(201,162,75,0.35);padding-top:14px;">
        <h3>Frequently Asked Questions</h3>
        ${items}
      </div>`;
}

function setRobotsMeta(rawHtml, effectiveIndex) {
  const robotsVal = effectiveIndex
    ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    : 'noindex';
  if (/<meta name="robots" content="[^"]*">/i.test(rawHtml)) {
    return rawHtml.replace(/<meta name="robots" content="[^"]*">/i, `<meta name="robots" content="${robotsVal}">`);
  }
  return rawHtml.replace('</head>', `<meta name="robots" content="${robotsVal}">\n</head>`);
}

function run() {
  console.log(`🏗️ Building Madarsa Tus Salikat Lil Banat (PREVIEW=${PREVIEW ? '1' : '0'})...`);
  const data = loadSiteData(ROOT);
  const { site, courses, teachers, pagesMeta } = data;

  const metaMap = new Map(pagesMeta.pages.map(p => [p.path, p]));
  const getMeta = p => {
    const m = metaMap.get(p);
    if (!m) throw new Error(`Missing page metadata in data/pages.json for ${p}`);
    return m;
  };

  const generatedPages = [
    ...buildAllCoursePages(ROOT, data),
    ...buildInfoPages(data),
    ...buildSeasonal2027Pages(data)
  ].map(p => {
    const m = getMeta(p.path);
    return {
      ...p,
      index: m.index,
      lastUpdated: m.lastUpdatedLabel,
      lastUpdatedIso: m.lastUpdated,
      preview: PREVIEW
    };
  });

  const indexableEntries = [];
  const reportRows = [];

  // 1. Render all 34 generated clean-URL pages into ROOT
  for (const page of generatedPages) {
    const hasUstadhaTodo = /TODO-REVIEW-BY-USTADHA/.test(
      [page.bodyHtml, page.scholarReviewNote || '', ...(page.faqs || []).map(f => f.q + ' ' + f.a)].join('\n')
    );
    const effectiveIndex = Boolean(page.index) && !hasUstadhaTodo;

    const rendered = renderPage({ site, ...page });
    const outFile = path.join(ROOT, page.file);
    ensureDir(path.dirname(outFile));
    fs.writeFileSync(outFile, rendered, 'utf8');

    const words = countWords(rendered);
    reportRows.push({
      url: page.path,
      indexable: effectiveIndex,
      ustadhaTodo: hasUstadhaTodo,
      lastUpdated: page.lastUpdatedIso,
      words
    });

    if (effectiveIndex) {
      indexableEntries.push({
        loc: page.path,
        lastmod: page.lastUpdatedIso,
        changefreq: page.path.includes('admissions') ? 'weekly' : 'monthly',
        priority: page.path === '/courses/aalimah-darse-nizami-online/' || page.path === '/courses/' ? '0.95' : '0.85'
      });
    }
  }

  // 2. Refresh the 8 existing standalone guides (preserving URLs, original content & exact FAQPage match)
  for (const [fileName, cfg] of Object.entries(EXISTING_GUIDE_UPDATES)) {
    const urlPath = '/' + fileName;
    const m = getMeta(urlPath);
    const filePath = path.join(ROOT, fileName);
    if (!fs.existsSync(filePath)) continue;
    let raw = fs.readFileSync(filePath, 'utf8');

    // Remove previous expansion for idempotency
    raw = raw.replace(/\s*<!-- Phase 2 Guide Expansion -->[\s\S]*?<!-- \/Phase 2 Guide Expansion -->/g, '');

    // Update dateModified from data/pages.json
    raw = raw.replace(/"dateModified":\s*"[^"]+"/g, `"dateModified": "${m.lastUpdated}"`);

    // Relabel Zakat sample defaults cleanly without unverified as-of date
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

    if (fileName === 'tosha-khatam-qadria.html') {
      raw = raw.replace(
        /<h1>[\s\S]*?Tosha ki Fatiha ka Tarika aur Khatam Gyarween Sharif[\s\S]*?<\/h1>/,
        '<h1>Tosha ki Fatiha &amp; Khatam-e-Qadria Guide (توشہ کی فاتحہ و ختمِ قادریہ)</h1>'
      );
    }

    const hasUstadhaTodo = /TODO-REVIEW-BY-USTADHA/.test(raw);
    const effectiveIndex = Boolean(m.index) && !hasUstadhaTodo;
    raw = setRobotsMeta(raw, effectiveIndex);

    const visibleFaqHtml = extractVisibleFaqHtml(raw);
    const wrapperTag = fileName === 'zakat-calculator.html' ? 'section' : 'article';
    const wrapperClass = fileName === 'zakat-calculator.html' ? 'calc-card guide-editorial' : (fileName === 'islamic-quiz.html' ? 'quiz-card guide-editorial' : 'guide-card guide-editorial');
    const cardStyle = fileName === 'tosha-khatam-qadria.html'
      ? ' style="margin-top:24px;padding:24px;background:#FFFFFF;border:1px solid rgba(201,162,75,0.4);border-radius:12px;"'
      : ' style="margin-top:24px;"';

    const expansionBlock = `\n    <!-- Phase 2 Guide Expansion -->\n    <${wrapperTag} class="${wrapperClass}"${cardStyle}>\n      <h2>Related Courses &amp; Madrasa Resources</h2>\n      <p>${cfg.introText}</p>\n      <p><em>Last updated: <time datetime="${m.lastUpdated}">${escapeHtml(m.lastUpdatedLabel)}</time></em></p>\n      <p>${cfg.courseLinksHtml}</p>${visibleFaqHtml}\n    </${wrapperTag}>\n    <!-- /Phase 2 Guide Expansion -->\n`;

    if (raw.includes('<!-- Call to Action Banner -->')) {
      raw = raw.replace('<!-- Call to Action Banner -->', expansionBlock + '\n    <!-- Call to Action Banner -->');
    } else if (raw.includes('<!-- Support Students Call to Action -->')) {
      raw = raw.replace('<!-- Support Students Call to Action -->', expansionBlock + '\n    <!-- Support Students Call to Action -->');
    } else if (raw.includes('<!-- Admission Referral Banner -->')) {
      raw = raw.replace('<!-- Admission Referral Banner -->', expansionBlock + '\n      <!-- Admission Referral Banner -->');
    } else if (raw.includes('<!-- Call to Action -->')) {
      raw = raw.replace('<!-- Call to Action -->', expansionBlock + '\n    <!-- Call to Action -->');
    }

    fs.writeFileSync(filePath, raw, 'utf8');
    const words = countWords(raw);
    reportRows.push({ url: urlPath, indexable: effectiveIndex, ustadhaTodo: hasUstadhaTodo, lastUpdated: m.lastUpdated, words });

    if (effectiveIndex) {
      indexableEntries.push({
        loc: urlPath,
        lastmod: m.lastUpdated,
        changefreq: 'monthly',
        priority: '0.9'
      });
    }
  }

  // 3. Enforce robots + lastUpdated on trust.html & verify.html from data/pages.json
  for (const utilFile of ['trust.html', 'verify.html']) {
    const utilPath = path.join(ROOT, utilFile);
    if (!fs.existsSync(utilPath)) continue;
    const m = getMeta('/' + utilFile);
    let raw = fs.readFileSync(utilPath, 'utf8');
    const hasUstadhaTodo = /TODO-REVIEW-BY-USTADHA/.test(raw);
    const effectiveIndex = Boolean(m.index) && !hasUstadhaTodo;
    raw = setRobotsMeta(raw, effectiveIndex);
    raw = raw.replace(/"dateModified":\s*"[^"]+"/g, `"dateModified": "${m.lastUpdated}"`);
    fs.writeFileSync(utilPath, raw, 'utf8');
    reportRows.push({ url: '/' + utilFile, indexable: effectiveIndex, ustadhaTodo: hasUstadhaTodo, lastUpdated: m.lastUpdated, words: countWords(raw) });
    if (effectiveIndex) {
      indexableEntries.push({ loc: '/' + utilFile, lastmod: m.lastUpdated, changefreq: 'monthly', priority: '0.6' });
    }
  }

  // 4. Update index.html: align FAQPage #8 with visible #faq-btn-8, update robots & hub links directory
  const homeMeta = getMeta('/');
  const indexPath = path.join(ROOT, 'index.html');
  let idxHtml = fs.readFileSync(indexPath, 'utf8');

  // Fix FAQPage JSON-LD mismatch (#8) so JSON-LD strictly mirrors visible #faq (CRLF-safe)
  idxHtml = idxHtml.replace(
    /"name":\s*"Do you provide Islamic guidance for Umrah and Hajj for women\?",\s*"acceptedAnswer":\s*\{\s*"@type":\s*"Answer",\s*"text":\s*"[^"]+"\s*\}/,
    `"name": "Is the mobile app available for iPhone?",\n          "acceptedAnswer": {\n            "@type": "Answer",\n            "text": "Our official Android app (v1.0.13) is available for direct secure install (APK download) from our website with full auto-updates, with Google Play release in progress. iOS students can access all courses via the web platform."\n          }`
  );
  idxHtml = idxHtml.replace(
    /"text":\s*"Yes\. Our madrasa is exclusively for girls and women, at every level of instruction, from foundational Quranic studies and Deeniyat through the 5-year Darse Nizami \(Aalimah Course\)\."/,
    `"text": "Yes. Our madrasa is exclusively for girls and women, at every level of instruction, from foundational Madani Qaida & Short Courses through Darse Nizami (5-Level Aalimah curriculum)."`
  );

  // Clean & rebuild homepage hub links cleanly inside <main>
  idxHtml = idxHtml.replace(/\s*<!-- Phase 2 Hub Links Directory -->[\s\S]*?<!-- \/Phase 2 Hub Links Directory -->/g, '');
  idxHtml = idxHtml.replace(/\s*<a href="\/courses\/[^"]+" class="p2-syllabus-link"[^>]*>[^<]+<\/a>/g, '');
  idxHtml = idxHtml.replace(/\s*<a href="\/ustadhas\/[^"]+" class="p2-ustadha-link"[^>]*>[^<]+<\/a>/g, '');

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

  teachers.forEach(t => {
    const tSlug = TEACHER_SLUG_MAP[t.id];
    const h3 = `<h3>${t.name}</h3>`;
    const pos = idxHtml.indexOf(h3);
    if (pos !== -1) {
      const cardClose = idxHtml.indexOf('</div>\n      </div>', pos);
      if (cardClose !== -1 && cardClose - pos < 1200) {
        const profLink = `\n        <a href="/ustadhas/${tSlug}/" class="p2-ustadha-link" style="display:inline-block;margin-top:12px;font-size:0.82rem;font-weight:700;color:var(--emerald);text-decoration:underline;">View Teacher Record →</a>`;
        idxHtml = idxHtml.slice(0, cardClose + 6) + profLink + idxHtml.slice(cardClose + 6);
      }
    }
  });

  const courseLinks = [
    `<a href="/courses/">All 12 Courses Directory</a>`,
    `<a href="/courses/aalimah-darse-nizami-online/"><strong>Online Aalimah (Dars-e-Nizami)</strong></a>`,
    `<a href="/courses/qirat-tajweed-online-for-girls/"><strong>Qirat &amp; Tajweed Course</strong></a>`,
    `<a href="/courses/muballigha-course/"><strong>Muballigha Course</strong></a>`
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

  const infoLinks = [
    `<a href="/about/">About Madrasa</a>`,
    `<a href="/admissions/">Admissions 2027</a>`,
    `<a href="/fees-and-timings/">Fees &amp; Timings</a>`,
    `<a href="/faq/">Full FAQ</a>`,
    `<a href="/contact/">Contact Desk</a>`,
    `<a href="/ustadhas/">Faculty Directory</a>`,
    `<a href="/mobile-app/">Android APK App</a>`,
    `<a href="/donate/">Support / Donate</a>`,
    `<a href="/vision-2030/">Vision 2030</a>`,
    `<a href="/trust.html">Trust Overview</a>`,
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
      <h2 id="hub-dir-heading">Courses, Guides &amp; 2027 Pages</h2>
      <p>Direct navigation to our key programs, institutional information, and women's worship guides.</p>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;font-size:0.9rem;line-height:1.8;">
      <div style="background:var(--white);padding:20px;border-radius:10px;border:1px solid var(--border-gold-soft);">
        <h3 style="color:var(--emerald-deep);font-size:1.05rem;margin-bottom:8px;">Core Course Pages</h3>
        <p>${courseLinks}</p>
      </div>
      <div style="background:var(--white);padding:20px;border-radius:10px;border:1px solid var(--border-gold-soft);">
        <h3 style="color:var(--emerald-deep);font-size:1.05rem;margin-bottom:8px;">Women's Guides &amp; Tools</h3>
        <p>${guideLinks}</p>
      </div>
      <div style="background:var(--white);padding:20px;border-radius:10px;border:1px solid var(--border-gold-soft);">
        <h3 style="color:var(--emerald-deep);font-size:1.05rem;margin-bottom:8px;">Institution &amp; Policies</h3>
        <p>${infoLinks}</p>
      </div>
    </div>
  </div>
</section>
<!-- /Phase 2 Hub Links Directory -->
`;

  idxHtml = idxHtml.replace('<section id="legal"', hubDirectoryHtml + '\n<section id="legal"');
  idxHtml = setRobotsMeta(idxHtml, Boolean(homeMeta.index));
  fs.writeFileSync(indexPath, idxHtml, 'utf8');
  const homeWords = countWords(idxHtml);

  // Add homepage first to sitemap list
  const sitemapUrls = [
    { loc: '/', lastmod: homeMeta.lastUpdated, changefreq: 'weekly', priority: '1.0' },
    ...indexableEntries
  ];

  // Ensure deterministic ordering matching data/pages.json
  const orderMap = new Map(pagesMeta.pages.map((p, idx) => [p.path, idx]));
  sitemapUrls.sort((a, b) => (orderMap.get(a.loc) ?? 999) - (orderMap.get(b.loc) ?? 999));

  const sitemapEntriesXml = sitemapUrls.map(u => `  <url>
    <loc>${site.baseUrl}${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${sitemapEntriesXml}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

  // 5. Build clean public dist/ EXCLUDING scripts/, data/, src/, tests/, node_modules/, *.md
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

  console.log(`\n=== PHASE 2 CLEANUP AUDIT (PREVIEW=${PREVIEW ? '1' : '0'}) ===`);
  console.log(`Homepage (/): ${homeWords} words | indexable=${homeMeta.index} | lastUpdated=${homeMeta.lastUpdated}`);
  console.table(reportRows);
  const indexableCount = sitemapUrls.length;
  const noindexCount = reportRows.filter(r => !r.indexable).length;
  console.log(`Total sitemap.xml URLs (indexable): ${indexableCount} | Non-indexable (noindex): ${noindexCount}`);
  console.log(`Clean dist/ built! Contains scripts/? ${fs.existsSync(path.join(DIST, 'scripts'))} | Contains data/? ${fs.existsSync(path.join(DIST, 'data'))}`);
}

run();
