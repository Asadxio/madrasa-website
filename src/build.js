// @ts-check
const fs = require('fs');
const path = require('path');

const { loadSiteData, renderPage, escapeHtml, stripPublicMarkers } = require('./templates/layout');
const { COURSE_SLUG_MAP, TEACHER_SLUG_MAP, buildAllCoursePages } = require('./content/course-guides');
const { buildInfoPages } = require('./content/info-pages');
const { buildSeasonal2027Pages } = require('./content/seasonal-2027');
const { buildLocalizedPages } = require('./content/localized-pages');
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
      // Ignore unrelated JSON-LD blocks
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

// Removes all internal TODO strings/comments/badges from public dist/ HTML when PREVIEW !== '1'
function sanitizePublicHtmlForDist(rawHtml) {
  if (PREVIEW) return rawHtml;
  let out = stripPublicMarkers(rawHtml);
  out = out
    .replace(/"batchStartDate":\s*"[^"]*"/g, 'batchStartDate: "To be announced"')
    .replace(/batchStartDate:\s*"[^"]*"/g, 'batchStartDate: "To be announced"')
    .replace(/registrationNo:\s*"[^"]*"/g, 'registrationNo: "Pending"')
    .replace(/"playStoreUrl":"[^"]*"/g, '"playStoreUrl":""')
    .replace(/"rating":"[^"]*"/g, '"rating":""')
    .replace(/"downloads":"[^"]*"/g, '"downloads":""')
    .replace(/"sha256":"[^"]*"/g, '"sha256":""')
    .replace(/"date":"[^"]*"/g, '"date":""')
    .replace(/"statusLabel":"[^"]*"/g, '"statusLabel":""')
    .replace(/ev\.date === 'TODO-CONFIRM'/g, '!ev.date')
    .replace(/SHA-256:\s*<code>:\s*SHA-256 APK Checksum<\/code>\s*·\s*Play Store link:\s*<em><\/em>/gi, 'Direct official Android APK download via GitHub Releases.')
    .replace(/"asOfDate":"[^"]*",?/g, '')
    .replace(/Reference defaults as of [^"]+/g, 'Sample default rates pre-filled. Please edit with your local jeweller rates before finalizing.');
  return out;
}

function updateIndexCoursesAndTimings(idxHtml, data) {
  const { courses, teachers, site } = data;
  let out = idxHtml;

  // 1. Update hreflang links strictly to existing EN/UR/HI pages
  out = out.replace(
    /<link rel="alternate" hreflang="x-default"[\s\S]*?hreflang="kn"[^>]*>/,
    `<link rel="alternate" hreflang="x-default" href="https://mslb.nooreharam.com/">\n<link rel="alternate" hreflang="en" href="https://mslb.nooreharam.com/">\n<link rel="alternate" hreflang="ur" href="https://mslb.nooreharam.com/ur/">\n<link rel="alternate" hreflang="hi" href="https://mslb.nooreharam.com/hi/">`
  );

  // 2. Enforce "Level N of 5" and restored original descriptions on Course JSON-LD safely via JSON parse
  const jsonLdMatch = out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (jsonLdMatch) {
    try {
      const ld = JSON.parse(jsonLdMatch[1]);
      if (Array.isArray(ld['@graph'])) {
        const byCode = new Map(courses.map(c => [`MSLB-${c.id === 'short' ? 'SHORT-COURSES' : c.id.toUpperCase()}`, c]));
        for (const node of ld['@graph']) {
          if (node['@type'] === 'Course' && node.courseCode && byCode.has(node.courseCode)) {
            const c = byCode.get(node.courseCode);
            node.name = c.fullName;
            node.description = c.description.en;
            node.educationalCredentialAwarded = c.badge;
          }
        }
        out = out.replace(jsonLdMatch[0], `<script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n</script>`);
      }
    } catch {
      // ignore if JSON parse fails
    }
  }

  // 3. Rebuild #coursesGrid cleanly from data/courses.json (original topics/descriptions + Level N of 5)
  const rebuiltCards = courses.map((c, idx) => {
    const slug = COURSE_SLUG_MAP[c.id];
    const feeStr = c.monthlyFee === 0 ? '100% FREE' : `₹${c.monthlyFee} / month`;
    const admStr = c.monthlyFee === 0 ? '(No Tuition)' : `(Admission: ₹${c.admissionFee})`;
    const topicsHtml = c.keyTopics.map(k => `          <li>${escapeHtml(k)}</li>`).join('\n');
    return `
      <!-- Course ${idx + 1}: ${c.name} -->
      <div class="course-card reveal" data-category="${c.category}">
        <span class="badge">${escapeHtml(c.badge)}</span>
        <div class="course-top">
          <h3>${escapeHtml(c.name)}</h3>
          <span class="duration">${escapeHtml(c.duration)}</span>
        </div>
        <p class="desc">${escapeHtml(c.description.en)}</p>
        <div class="meta-row">
          <div><span class="meta-label">Instructor</span><p><strong>${escapeHtml(c.instructorName)}</strong></p></div>
          <div><span class="meta-label">Schedule &amp; Timing</span><p>${escapeHtml(c.schedule)}</p></div>
        </div>
        <div class="meta-row" style="margin-top:10px;">
          <div><span class="meta-label">Monthly Tuition</span><p><strong style="color:var(--emerald);">${feeStr}</strong> <small>${admStr}</small></p></div>
          <div><span class="meta-label">Eligibility</span><p>${escapeHtml(c.eligibility)}</p></div>
        </div>
        <ul class="benefits" style="margin-top:16px;">
${topicsHtml}
        </ul>
        <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;">
          <a href="${site.contact.whatsappUrl}?text=${encodeURIComponent(c.whatsappText)}" target="_blank" rel="noopener" class="btn btn--gold" style="flex:1;min-width:140px;justify-content:center;font-size:0.85rem;padding:9px 16px;">
            <span>Enrol on WhatsApp</span>
          </a>
          <a href="#admissions" class="btn btn--secondary" style="font-size:0.85rem;padding:9px 16px;">
            <span>Apply Online</span>
          </a>
          <a href="/courses/${slug}/" class="p2-syllabus-link" style="font-size:0.85rem;padding:9px 14px;border:1px solid var(--border-gold);border-radius:6px;color:var(--emerald-deep);font-weight:600;text-decoration:none;">Full Syllabus →</a>
        </div>
      </div>`;
  }).join('\n');

  out = out.replace(
    /<div class="courses-grid" id="coursesGrid">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>\s*\n*<!-- ============================================================\s*\n\s*BATCH TIMINGS/,
    `<div class="courses-grid" id="coursesGrid">\n${rebuiltCards}\n\n    </div>\n  </div>\n</section>\n\n<!-- ============================================================\n     BATCH TIMINGS`
  );

  // 4. Keep per-course IST timetable ONLY (remove general batch cards) & make tzSelect convert timetable cells
  out = out.replace(/\s*<div class="timings-grid reveal">[\s\S]*?<\/div>\s*<p class="timings-note">[\s\S]*?<\/p>/g, '');

  const timetableRowsHtml = courses.map((c, idx) => {
    const bg = idx % 2 === 1 ? 'background:rgba(201,162,75,0.04);' : '';
    const m = c.schedule.match(/^(.*?)\s*—\s*(.+?)\s*IST$/i);
    const days = m ? m[1] : c.schedule;
    const istTime = m ? `${m[2]} IST` : c.schedule;
    const feeStr = c.monthlyFee === 0 ? '100% FREE' : `₹${c.monthlyFee}/mo`;
    return `            <tr style="border-bottom:1px solid var(--border-gold-soft);${bg}">
              <td style="padding:12px 14px;font-weight:600;color:var(--emerald-deep);">${escapeHtml(c.fullName)} <br><small style="font-weight:400;color:var(--charcoal-soft);">${escapeHtml(c.duration)}</small></td>
              <td style="padding:12px 14px;">${escapeHtml(c.instructorName)}</td>
              <td style="padding:12px 14px;">${escapeHtml(days)}</td>
              <td class="tt-schedule" data-ist="${escapeHtml(istTime)}" style="padding:12px 14px;font-weight:600;color:var(--emerald);">${escapeHtml(istTime)}</td>
              <td style="padding:12px 14px;font-weight:600;">${feeStr}</td>
              <td style="padding:12px 14px;">
                <a href="${site.contact.whatsappUrl}?text=${encodeURIComponent(c.whatsappText)}" target="_blank" rel="noopener" class="btn btn--secondary" style="font-size:0.75rem;padding:5px 12px;border-radius:12px;white-space:nowrap;">
                  Demo Class
                </a>
              </td>
            </tr>`;
  }).join('\n');

  out = out.replace(
    /(<!-- Authoritative Class Timings Table -->[\s\S]*?<tbody>)[\s\S]*?(<\/tbody>)/,
    `$1\n${timetableRowsHtml}\n          $2`
  );

  out = out.replace(
    /var tzSelect = document\.getElementById\('tzSelect'\);[\s\S]*?var currData = \{/,
    `var tzSelect = document.getElementById('tzSelect');
if (tzSelect) {
  function fmtTzSlot(hour, min, offsetHours) {
    var total = ((hour * 60 + min + Math.round(offsetHours * 60)) % 1440 + 1440) % 1440;
    var hh = Math.floor(total / 60);
    var mm = total % 60;
    var ampm = hh >= 12 ? 'PM' : 'AM';
    var h12 = hh % 12 || 12;
    return h12 + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ampm;
  }
  tzSelect.addEventListener('change', function() {
    var offset = parseFloat(this.value);
    document.querySelectorAll('.tt-schedule').forEach(function(cell) {
      var orig = cell.getAttribute('data-ist') || cell.textContent;
      cell.setAttribute('data-ist', orig);
      if (offset === 0) {
        cell.textContent = orig;
        return;
      }
      var m = orig.match(/(\\d{1,2}):(\\d{2})\\s*(AM|PM)/i);
      if (!m) {
        cell.textContent = orig + ' (Local offset pending)';
        return;
      }
      var h = parseInt(m[1], 10);
      var min = parseInt(m[2], 10);
      var mer = m[3].toUpperCase();
      if (mer === 'PM' && h !== 12) h += 12;
      if (mer === 'AM' && h === 12) h = 0;
      cell.textContent = orig.replace(m[0], fmtTzSlot(h, min, offset)).replace(/IST/i, 'Local Time');
    });
  });
}

var currData = {`
  );

  // 5. Update schedule table Level N of 5 labels in #timings-fees
  out = out
    .replace(/Rabiya \(Alimah Foundation\)/g, 'Rabiya — Level 1 of 5')
    .replace(/Ula \(Alimah Year 1\)/g, 'Ula — Level 2 of 5')
    .replace(/Aidadiya \(Alimah Year 2\)/g, 'Aidadiya — Level 3 of 5')
    .replace(/Salisa \(Alimah Year 3\)/g, 'Salisa — Level 4 of 5')
    .replace(/Khamsa \(Alimah Final Year — Sanad\)/g, 'Khamsa — Level 5 of 5 (Sanad)')
    .replace(/Alimah Year 5 \(Sanad\)/g, 'Level 5 of 5 (Sanad)');

  // 6. Rebuild #courseSelect options using Level 1 of 5 .. Level 5 of 5 (Sanad)
  const optsHtml = [
    `<option value="" data-i18n="select_default">Select a course</option>`,
    ...courses.map(c => {
      const f = c.monthlyFee === 0 ? '100% FREE' : `₹${c.monthlyFee}/mo`;
      return `    <option value="${escapeHtml(c.fullName)}">${escapeHtml(c.fullName)} — ${f}</option>`;
    })
  ].join('\n');
  out = out.replace(
    /<select id="courseSelect" name="courseSelect" required aria-describedby="courseSelectErr">[\s\S]*?<\/select>/,
    `<select id="courseSelect" name="courseSelect" required aria-describedby="courseSelectErr">\n${optsHtml}\n              </select>`
  );

  // 7. Update prospectus modal (Level 1-5 & merged Deeniyat wording) + Ustadah card Khamsa label + currData display
  out = out
    .replace(/Aalimah Course \(Darse Nizami\) — 5 Years/g, 'Aalimah Course (Darse Nizami — Level 1 to Level 5 Sanad)')
    .replace(/>Kids &amp; Adult Deeniyat</g, '>Foundational Deeniyat &amp; Madani Qaida<')
    .replace(/\(Approx\. conversion as of Dec 2026 — TODO-CONFIRM exact FX at enrollment\)/g, '(Approx. conversion — exact fee confirmed at enrollment)');

  // 8. Language switcher: UR/HI navigate to /ur/ and /hi/; AR/KN keep on-page applyLang + read ?lang=ar|kn
  out = out.replace(
    /function applyLang\(lang\) \{[\s\S]*?var dir = RTL_LANGS\.indexOf\(lang\) !== -1 \? 'rtl' : 'ltr';/,
    `function applyLang(lang, isClick) {\n    if (isClick && (lang === 'ur' || lang === 'hi')) {\n      window.location.href = '/' + lang + '/';\n      return;\n    }\n    var T = window.TRANSLATIONS;\n    if (!T) return;\n    var dir = RTL_LANGS.indexOf(lang) !== -1 ? 'rtl' : 'ltr';`
  );
  out = out.replace(
    /btn\.addEventListener\('click', function\(\) \{ applyLang\(btn\.getAttribute\('data-lang'\)\); \}\);/g,
    `btn.addEventListener('click', function() { applyLang(btn.getAttribute('data-lang'), true); });`
  );
  out = out.replace(
    /if \(saved !== 'en' && window\.TRANSLATIONS\) applyLang\(saved\);/,
    `var qLang = ''; try { qLang = new URLSearchParams(window.location.search).get('lang') || ''; } catch(e) {}\n    if (qLang === 'ar' || qLang === 'kn') saved = qLang;\n    if ((saved === 'ar' || saved === 'kn') && window.TRANSLATIONS) applyLang(saved, false);`
  );

  return out;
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
    ...buildSeasonal2027Pages(data),
    ...buildLocalizedPages(data)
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

  // 1. Write all generated EN, UR & HI pages
  for (const page of generatedPages) {
    const hasUstadhaTodo = /TODO-REVIEW-BY-USTADHA/.test(
      [page.bodyHtml, page.scholarReviewNote || '', ...(page.faqs || []).map(f => f.q + ' ' + f.a)].join('\n')
    );
    const effectiveIndex = Boolean(page.index) && !hasUstadhaTodo;

    const rendered = renderPage({ site, ...page });
    const outFile = path.join(ROOT, page.file);
    ensureDir(path.dirname(outFile));
    fs.writeFileSync(outFile, rendered, 'utf8');

    reportRows.push({
      url: page.path,
      lang: page.lang || 'en',
      indexable: effectiveIndex,
      ustadhaTodo: hasUstadhaTodo,
      lastUpdated: page.lastUpdatedIso,
      words: countWords(rendered)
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

  // 2. Refresh 8 existing standalone guides (preserving URLs, original text & matching FAQPage JSON-LD)
  for (const [fileName, cfg] of Object.entries(EXISTING_GUIDE_UPDATES)) {
    const urlPath = '/' + fileName;
    const m = getMeta(urlPath);
    const filePath = path.join(ROOT, fileName);
    if (!fs.existsSync(filePath)) continue;
    let raw = fs.readFileSync(filePath, 'utf8');

    raw = raw.replace(/\s*<!-- Phase 2 Guide Expansion -->[\s\S]*?<!-- \/Phase 2 Guide Expansion -->/g, '');
    raw = raw.replace(/"dateModified":\s*"[^"]+"/g, `"dateModified": "${m.lastUpdated}"`);

    if (fileName === 'zakat-calculator.html') {
      raw = raw.replace(
        /<span class="card-badge" id="rateAsOfBadge">[^<]+<\/span>/,
        '<span class="card-badge" id="rateAsOfBadge">Sample Defaults</span>'
      );
      raw = raw.replace(
        /Sample default rates pre-filled[\s\S]*?<\/p>/,
        'Sample default rates pre-filled — please enter your local jeweller\'s current rate per <span class="unit-label">per gram</span> before finalizing.</p>'
      );
      raw = raw.replace(
        /const ZAKAT_RATE_CONFIG = \{[\s\S]*?\};/,
        'const ZAKAT_RATE_CONFIG = {"status":"Sample Defaults","currency":"INR","unit":"grams","gold24PerGram":7200,"silverPerGram":90,"nisabGrams":{"gold":87.48,"silver":612.36},"note":"Sample default rates pre-filled. Please edit with your local jeweller rates."};'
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

    const cleanIntro = cfg.introText.replace(/\s*\(<strong>TODO-CONFIRM<\/strong>\)/g, '');
    const expansionBlock = `\n    <!-- Phase 2 Guide Expansion -->\n    <${wrapperTag} class="${wrapperClass}"${cardStyle}>\n      <h2>Related Courses &amp; Madrasa Resources</h2>\n      <p>${cleanIntro}</p>\n      <p><em>Last updated: <time datetime="${m.lastUpdated}">${escapeHtml(m.lastUpdatedLabel)}</time></em></p>\n      <p>${cfg.courseLinksHtml}</p>${visibleFaqHtml}\n    </${wrapperTag}>\n    <!-- /Phase 2 Guide Expansion -->\n`;

    if (raw.includes('<!-- Call to Action Banner -->')) {
      raw = raw.replace('<!-- Call to Action Banner -->', expansionBlock + '\n    <!-- Call to Action Banner -->');
    } else if (raw.includes('<!-- Support Students Call to Action -->')) {
      raw = raw.replace('<!-- Support Students Call to Action -->', expansionBlock + '\n    <!-- Support Students Call to Action -->');
    } else if (raw.includes('<!-- Admission Referral Banner -->')) {
      raw = raw.replace('<!-- Admission Referral Banner -->', expansionBlock + '\n      <!-- Admission Referral Banner -->');
    } else if (raw.includes('<!-- Call to Action -->')) {
      raw = raw.replace('<!-- Call to Action -->', expansionBlock + '\n    <!-- Call to Action -->');
    }

    if (!raw.includes('/assets/native-animations.css')) {
      raw = raw.replace(
        '<link rel="manifest" href="/manifest.json">',
        '<link rel="manifest" href="/manifest.json">\n<link rel="stylesheet" href="/assets/native-animations.css" media="print" onload="this.media=\'all\'">\n<noscript><link rel="stylesheet" href="/assets/native-animations.css"></noscript>'
      );
    }
    if (!raw.includes('/assets/unique-features.css')) {
      raw = raw.replace(
        '<link rel="stylesheet" href="/assets/native-animations.css" media="print" onload="this.media=\'all\'">',
        '<link rel="stylesheet" href="/assets/native-animations.css" media="print" onload="this.media=\'all\'">\n<link rel="stylesheet" href="/assets/unique-features.css" media="print" onload="this.media=\'all\'">'
      );
    }
    if (!raw.includes('/assets/native-animations.js')) {
      raw = raw.replace(
        '<script src="/assets/pwa-install.js" defer></script>',
        '<script src="/assets/native-animations.js" defer></script>\n<script src="/assets/pwa-install.js" defer></script>'
      );
    }
    if (!raw.includes('/assets/unique-features.js')) {
      raw = raw.replace(
        '<script src="/assets/pwa-install.js" defer></script>',
        '<script src="/assets/unique-features.js" defer></script>\n<script src="/assets/pwa-install.js" defer></script>'
      );
    }

    fs.writeFileSync(filePath, raw, 'utf8');
    reportRows.push({ url: urlPath, lang: 'en', indexable: effectiveIndex, ustadhaTodo: hasUstadhaTodo, lastUpdated: m.lastUpdated, words: countWords(raw) });

    if (effectiveIndex) {
      indexableEntries.push({ loc: urlPath, lastmod: m.lastUpdated, changefreq: 'monthly', priority: '0.9' });
    }
  }

  // 3. Enforce robots + dateModified on trust.html & verify.html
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
    reportRows.push({ url: '/' + utilFile, lang: 'en', indexable: effectiveIndex, ustadhaTodo: hasUstadhaTodo, lastUpdated: m.lastUpdated, words: countWords(raw) });
  }

  // 4. Update index.html: courses, Level 1-5 numbering, original batch windows/tzSelect, FAQPage parity, hreflang, language toggle, hub directory
  const homeMeta = getMeta('/');
  const indexPath = path.join(ROOT, 'index.html');
  let idxHtml = fs.readFileSync(indexPath, 'utf8');
  idxHtml = updateIndexCoursesAndTimings(idxHtml, data);

  idxHtml = idxHtml.replace(
    /"name":\s*"Do you provide Islamic guidance for Umrah and Hajj for women\?",\s*"acceptedAnswer":\s*\{\s*"@type":\s*"Answer",\s*"text":\s*"[^"]+"\s*\}/,
    `"name": "Is the mobile app available for iPhone?",\n          "acceptedAnswer": {\n            "@type": "Answer",\n            "text": "Our official Android app (v1.0.13) is available for direct secure install (APK download) from our website with full auto-updates, with Google Play release in progress. iOS students can access all courses via the web platform."\n          }`
  );
  idxHtml = idxHtml.replace(
    /"text":\s*"Yes\. Our madrasa is exclusively for girls and women, at every level of instruction,[^"]+"/,
    `"text": "Yes. Our madrasa is exclusively for girls and women, at every level of instruction, from foundational Madani Qaida & Free Short Courses through Darse Nizami (Level 1 to Level 5 Sanad)."`
  );

  idxHtml = idxHtml.replace(/\s*<!-- Phase 2 Hub Links Directory -->[\s\S]*?<!-- \/Phase 2 Hub Links Directory -->/g, '');
  idxHtml = idxHtml.replace(/\s*<a href="\/ustadhas\/[^"]+" class="p2-ustadha-link"[^>]*>[^<]+<\/a>/g, '');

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
    `<a href="/ur/">اردو صفحہ</a>`,
    `<a href="/hi/">हिन्दी पृष्ठ</a>`,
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
        <h3 style="color:var(--emerald-deep);font-size:1.05rem;margin-bottom:8px;">Institution, Languages &amp; Policies</h3>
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

  // 5. Generate sitemap.xml strictly from indexable (index: true & zero TODO-REVIEW-BY-USTADHA) URLs
  const sitemapUrls = [
    { loc: '/', lastmod: homeMeta.lastUpdated, changefreq: 'weekly', priority: '1.0' },
    ...indexableEntries
  ];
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

  // 6. Build clean public dist/ EXCLUDING scripts/, data/, src/, tests/, node_modules/, *.md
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
    if (!fs.existsSync(srcF)) return;
    if (f.endsWith('.html')) {
      const content = fs.readFileSync(srcF, 'utf8');
      fs.writeFileSync(path.join(DIST, f), sanitizePublicHtmlForDist(content), 'utf8');
    } else {
      fs.copyFileSync(srcF, path.join(DIST, f));
    }
  });

  const publicDirs = [
    'assets', 'courses', 'ustadhas', 'about', 'admissions', 'fees-and-timings',
    'faq', 'contact', 'mobile-app', 'donate', 'vision-2030', 'privacy-policy',
    'terms', 'donation-policy', 'ramadan-2027-womens-guide', 'sadaqah-fitr-and-eid-guide',
    'hajj-2027-womens-guide', 'islamic-new-year-1449-muharram-ashura', 'ur', 'hi'
  ];
  publicDirs.forEach(d => {
    const srcD = path.join(ROOT, d);
    if (fs.existsSync(srcD)) copyDir(srcD, path.join(DIST, d));
  });

  console.log(`\n=== PHASE 2 CLEANUP + PHASE 3 BUILD (PREVIEW=${PREVIEW ? '1' : '0'}) ===`);
  console.log(`Homepage (/): ${homeWords} words | indexable=${homeMeta.index} | lastUpdated=${homeMeta.lastUpdated}`);
  console.table(reportRows);
  const indexableCount = sitemapUrls.length;
  const noindexCount = reportRows.filter(r => !r.indexable).length;
  console.log(`Total sitemap.xml URLs (indexable): ${indexableCount} | Non-indexable (noindex): ${noindexCount}`);
  console.log(`Clean dist/ built! Contains scripts/? ${fs.existsSync(path.join(DIST, 'scripts'))} | Contains data/? ${fs.existsSync(path.join(DIST, 'data'))}`);
}

run();
