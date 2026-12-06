// @ts-check
const fs = require('fs');

console.log('🚀 Applying Phase 1 (2027 Update, Centralized Config Sync, Fixes & CWV Lazy-Loading)...');

const site = JSON.parse(fs.readFileSync('data/site.json', 'utf8'));
const courses = JSON.parse(fs.readFileSync('data/courses.json', 'utf8'));
const eventsData = JSON.parse(fs.readFileSync('data/events.json', 'utf8'));
const zakatRates = JSON.parse(fs.readFileSync('data/zakat-rates.json', 'utf8'));

// Compute today's baseline fallback strings deterministically
const now = new Date();
const yearNow = Math.max(2027, now.getFullYear());

let html = fs.readFileSync('index.html', 'utf8');
const nl = html.includes('\r\n') ? '\r\n' : '\n';
html = html.replace(/\r\n/g, '\n');

// -------------------------------------------------------------
// 1. PERFORMANCE: Remove eager Three.js in <head> + add fast hero visibility
// -------------------------------------------------------------
console.log('1. Removing eager Three.js script & unblocking hero LCP...');

html = html.replace(
  '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>\n',
  ''
);

// Make hero .reveal immediately visible & #loader non-blocking on initial paint
html = html.replace(
  '.reveal{\n  opacity:0;transform:translateY(22px);',
  '#home .reveal{opacity:1;transform:none;}\n.reveal{\n  opacity:0;transform:translateY(22px);'
);

// Hide splash loader immediately (do not wait for window.load + 300ms)
html = html.replace(
  `<div id="loader" role="status" aria-label="Loading website">`,
  `<div id="loader" class="is-hidden" role="status" aria-hidden="true" style="display:none;">`
);

// -------------------------------------------------------------
// 2. 2027 UPDATES IN HEAD, TOPBAR, HERO, ADMISSIONS, PROSPECTUS & TRANSLATIONS
// -------------------------------------------------------------
console.log('2. Updating academic year strings to 2027...');

// Meta / OG / Twitter descriptions referencing Admissions / 2027
html = html.replace(
  '<meta property="og:description" content="A sanctuary of sacred Islamic learning exclusively for girls and women. Live and recorded global classes under Maslak Aala Hazrat. 500+ students across the globe.">',
  '<meta property="og:description" content="Admissions Open 2027: A sanctuary of sacred Islamic learning exclusively for girls and women. Live and recorded global classes under Maslak Aala Hazrat. 500+ students worldwide.">'
);
html = html.replace(
  '<meta name="twitter:description" content="Online Islamic Girls Madrasa. Darse Nizami, Muballigha, Qirat &amp; Tajweed for girls and women worldwide under Maslak Aala Hazrat.">',
  '<meta name="twitter:description" content="Admissions Open 2027 — Online Islamic Girls Madrasa. Darse Nizami, Muballigha, Qirat &amp; Tajweed for girls and women worldwide under Maslak Aala Hazrat.">'
);

// Topbar & Hero & Admissions
html = html.replace(/Admissions Open 2026–27/g, 'Admissions Open 2027');
html = html.replace(/Admissions Open — 2026–27/g, 'Admissions Open — 2027');
html = html.replace(/Academic Year 2026–2027/g, 'Academic Year 2027');
html = html.replace(/داخلہ کھلا ہے 2026–27/g, 'داخلہ کھلا ہے 2027');
html = html.replace(/داخلہ کھلا ہے — 2026–27/g, 'داخلہ کھلا ہے — 2027');
html = html.replace(/प्रवेश खुला है 2026–27/g, 'प्रवेश खुला है 2027');
html = html.replace(/प्रवेश खुला है — 2026–27/g, 'प्रवेश खुला है — 2027');
html = html.replace(/القبول مفتوح 2026–27/g, 'القبول مفتوح 2027');
html = html.replace(/القبول مفتوح — 2026–27/g, 'القبول مفتوح — 2027');
html = html.replace(/ಪ್ರವೇಶ ತೆರೆದಿದೆ 2026–27/g, 'ಪ್ರವೇಶ ತೆರೆದಿದೆ 2027');
html = html.replace(/ಪ್ರವೇಶ ತೆರೆದಿದೆ — 2026–27/g, 'ಪ್ರವೇಶ ತೆರೆದಿದೆ — 2027');

// Hero batch banner 2027
html = html.replace(
  '<span>📢 New Admissions Open — Limited Seats Available for Upcoming Batch!</span>',
  '<span>📢 Admissions Open 2027 — Limited Seats for Upcoming Batch (Start Date: <!-- TODO-CONFIRM -->TBA)!</span>'
);

// Footer copyright (static fallback 2027 + dynamic js-year span)
html = html.replace(
  '<span data-i18n="footer_copyright">© 2026 Madarsa Tus Salikat Lil Banat. All rights reserved.</span>',
  '<span data-i18n="footer_copyright">© <span class="js-year">2027</span> Madarsa Tus Salikat Lil Banat. All rights reserved.</span>'
);
html = html.replace(
  /© 2026 Madarsa Tus Salikat Lil Banat/g,
  '© 2027 Madarsa Tus Salikat Lil Banat'
);
html = html.replace(/© 2026 مدرسۃ السالکات/g, '© 2027 مدرسۃ السالکات');
html = html.replace(/© 2026 मदरसा तुस सालिकात/g, '© 2027 मदरसा तुस सालिकात');
html = html.replace(/© 2026 مدرسة السالكات/g, '© 2027 مدرسة السالكات');
html = html.replace(/© 2026 ಮದರಸಾ ತುಸ್ ಸಾಲಿಕಾತ್/g, '© 2027 ಮದರಸಾ ತುಸ್ ಸಾಲಿಕಾತ್');

// -------------------------------------------------------------
// 3. RESTORE .app-store-row & .phone-wrap IN #app (CLEANED OF FAKE PLAY LINK)
// -------------------------------------------------------------
console.log('3. Restoring .app-store-row and .phone-wrap inside #app cleanly...');

const appSectionEndRegex = /<div class="app-social-proof">[\s\S]*?<\/section>/;
const appReplacement = `<div class="app-social-proof" data-app-meta>
          <!-- TODO-CONFIRM: Play Store URL, rating & downloads count -->
          <span style="display:inline-flex;align-items:center;gap:6px;color:var(--gold-light);font-weight:600;font-size:0.9rem;">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1 14.5l-3.5-3.5 1.41-1.41L11 13.67l5.09-5.09L17.5 10 11 16.5z"/></svg>
            Official Android APK (<span data-app-version>v${site.policies.app.version}</span> • Build <span data-app-build>${site.policies.app.build}</span>) • Ad-Free
          </span>
        </div>
        <div class="app-store-row">
          <a href="${site.policies.app.downloadUrl}" download data-app-download class="store-badge" style="background:linear-gradient(135deg,#C9A24B,#8B6914);color:#082B20;border-color:#C9A24B;box-shadow:0 4px 15px rgba(201,162,75,0.35);" title="Download Android APK v${site.policies.app.version} (Build ${site.policies.app.build})">
            <svg viewBox="0 0 24 24" fill="none" stroke="#082B20" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="color:#082B20;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span class="store-label"><small style="color:#082B20;font-weight:700;">Android APK (Direct Install)</small><strong style="color:#082B20;">Download v${site.policies.app.version}</strong></span>
          </a>
          <span class="store-badge disabled" aria-disabled="true" role="img" aria-label="Coming soon on the App Store" tabindex="-1">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.05 12.5c-.03-2.1 1.7-3.1 1.78-3.16-1-1.45-2.5-1.65-3.05-1.68-1.4-.13-2.65.8-3.35.8-.7 0-1.78-.78-2.9-.76-1.5.02-2.88.87-3.65 2.22-1.55 2.7-.4 6.9 1.1 9.15.75 1.1 1.65 2.32 2.8 2.27 1.12-.04 1.55-.73 2.9-.73 1.35 0 1.73.73 2.92.71 1.2-.02 1.97-1.1 2.7-2.2.85-1.27 1.2-2.5 1.22-2.57-.03-.01-2.34-.9-2.37-3.55zM14.65 5.8c.6-.73 1-1.74.9-2.8-.86.04-1.93.6-2.55 1.3-.55.62-1.04 1.65-.9 2.65 1-.08 1.93-.6 2.55-1.15z"/></svg>
            <span class="store-label"><small data-i18n="app_comingsoon">Coming soon on</small><strong>App Store (iOS)</strong></span>
          </span>
        </div>
        <p style="margin-top:12px;font-size:0.78rem;color:rgba(248,244,236,0.75);">
          Android APK ${site.policies.app.size} · SHA-256: <code>${site.policies.app.sha256}</code> · Play Store link: <em>TODO-CONFIRM</em>
        </p>
      </div>

      <div class="phone-wrap reveal reveal-delay-2">
        <div class="phone-mock">
          <p class="pm-head" lang="ar" dir="rtl">السالكات</p>
          <div class="pm-card">
            <strong>Today's Live Class</strong>
            Qirat — Ustadha Afnaz Razviya · 8:00 AM IST
          </div>
          <div class="pm-card">
            <strong>Course Progress</strong>
            Darse Nizami — Level 2 (Ula)
            <div class="pm-progress"><span></span></div>
          </div>
          <div class="pm-card">
            <strong>Prayer Times (Approx.)</strong>
            <span id="pmPrayerTimes">Karachi Method · Hubli</span>
          </div>
          <div class="pm-card">
            <strong>Certificate Preview</strong>
            Madani Qaida — Demo Ready
          </div>
          <div class="pm-tabs"><span></span><span></span><span></span><span></span></div>
        </div>
      </div>
    </div>
  </div>
</section>`;

if (!appSectionEndRegex.test(html)) {
  throw new Error('Could not locate #app section tail for restoration');
}
html = html.replace(appSectionEndRegex, appReplacement);

// -------------------------------------------------------------
// 4. SYNC ALL CENTRALIZED DATA FROM data/*.json TO HTML & JSON-LD
// -------------------------------------------------------------
console.log('4. Regenerating courses grid, timetable, dropdowns, Khamsa labels, & JSON-LD...');

// Khamsa label updates across whole index.html
html = html.replace(/Khamsa \(Alimah Senior Year \(Final Year 5 of 5 — Sanad\)\)/g, 'Khamsa — Level 5 of 5 (Sanad)');
html = html.replace(/Khamsa \(Alimah Final Year — Sanad\)/g, 'Khamsa — Level 5 of 5 (Sanad)');
html = html.replace(/Khamsa \(Alimah Year 4 - Sanad\)/g, 'Khamsa — Level 5 of 5 (Sanad)');
html = html.replace(/Khamsa \(Alimah Year 4\)/g, 'Khamsa — Level 5 of 5 (Sanad)');
html = html.replace(/Khamsa \(Alimah Yr 4\)/g, 'Khamsa — Level 5 of 5 (Sanad)');
html = html.replace(/Khamsa \(Alimah Year 5 — Sanad\)/g, 'Khamsa — Level 5 of 5 (Sanad)');
html = html.replace(
  '<span class="badge">Graduation / Sanad</span>\n        <div class="course-top">\n          <h3>Khamsa</h3>\n          <span class="duration">Alimah Senior Year (Final Year 5 of 5 — Sanad)</span>',
  '<span class="badge">Level 5 of 5 (Sanad)</span>\n        <div class="course-top">\n          <h3>Khamsa</h3>\n          <span class="duration">Level 5 of 5 (Sanad)</span>'
);
html = html.replace(
  '<option value="Khamsa (Alimah Senior Year (Final Year 5 of 5 — Sanad))">Khamsa (Alimah Senior Year (Final Year 5 of 5 — Sanad)) — ₹500/mo</option>',
  '<option value="Khamsa — Level 5 of 5 (Sanad)">Khamsa — Level 5 of 5 (Sanad) — ₹500/mo</option>'
);
html = html.replace(
  '<span style="font-size:0.75rem;padding:2px 8px;border-radius:12px;background:var(--ivory);color:var(--emerald-deep);border:1px solid var(--border-gold-soft);font-weight:500;">Salisa (Alimah Yr 3)</span>\n          <span style="font-size:0.75rem;padding:2px 8px;border-radius:12px;background:var(--ivory);color:var(--emerald-deep);border:1px solid var(--border-gold-soft);font-weight:500;">Khamsa — Level 5 of 5 (Sanad)</span>',
  '<span style="font-size:0.75rem;padding:2px 8px;border-radius:12px;background:var(--ivory);color:var(--emerald-deep);border:1px solid var(--border-gold-soft);font-weight:500;">Salisa (Level 4 of 5)</span>\n          <span style="font-size:0.75rem;padding:2px 8px;border-radius:12px;background:var(--ivory);color:var(--emerald-deep);border:1px solid var(--border-gold-soft);font-weight:500;">Khamsa — Level 5 of 5 (Sanad)</span>'
);

// Kids / Adult Deeniyat consistency with 12-course catalog (tagged TODO-CONFIRM)
html = html.replace(
  'from Kids Deeniyat through Darse Nizami. This is a core part of our institutional identity and the safe environment we promise every family.',
  'from foundational Madani Qaida &amp; Short Courses through Darse Nizami (5-Level Aalimah curriculum). This is a core part of our institutional identity and the safe environment we promise every family.<!-- TODO-CONFIRM: Kids/Adult Deeniyat as separate course or part of Short Courses -->'
);
html = html.replace(
  "faq_a1:{en:'Yes. Our madrasa is exclusively for girls and women, at every level of instruction, from Kids Deeniyat through Darse Nizami. This is a core part of our institutional identity.',",
  "faq_a1:{en:'Yes. Our madrasa is exclusively for girls and women, at every level of instruction, from foundational Madani Qaida & Short Courses through Darse Nizami. This is a core part of our institutional identity.',"
);
html = html.replace(
  '<h4>Kids &amp; Adult Deeniyat</h4>\n          <p style="font-size:0.8rem;color:var(--charcoal-soft);">Fundamental Islamic studies for young girls and adult women covering Namaz, Kalimas, Daily Masnoon Duas, Basic Fiqh, and Islamic Etiquettes.</p>',
  '<h4>Foundational Deeniyat &amp; Short Courses</h4>\n          <p style="font-size:0.8rem;color:var(--charcoal-soft);">Essential Islamic studies integrated into Madani Qaida &amp; Free Short Courses, covering Namaz, Kalimas, Daily Masnoon Duas, Basic Fiqh, and Islamic Etiquettes.</p>'
);

// Update Prospectus page 2 Aalimah wording so 5 levels is crystal clear
html = html.replace(
  '<h4>Aalimah Course (Darse Nizami) — 5 Years</h4>',
  '<h4>Aalimah Course (Darse Nizami) — 5 Levels (Rabiya through Khamsa — Level 5 of 5 (Sanad))</h4>'
);

// Update JSON-LD Khamsa course + batch/registration notes + no fake AggregateRating
const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (jsonLdMatch) {
  const graphDoc = JSON.parse(jsonLdMatch[1]);
  graphDoc["@graph"] = graphDoc["@graph"].map(item => {
    if (item["@type"] === "Course" && item["@id"].endsWith("#course-khamsa")) {
      item.name = "Khamsa — Level 5 of 5 (Sanad)";
      item.educationalCredentialAwarded = "Level 5 of 5 (Sanad)";
    }
    return item;
  });
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${JSON.stringify(graphDoc, null, 2)}\n</script>`
  );
}

// -------------------------------------------------------------
// 5. COUNTERS: Progressive Enhancement without starting at 0
// -------------------------------------------------------------
console.log('5. Updating counter animation to avoid resetting to 0...');

html = html.replace(
  `  /* ---------- Counter animation ---------- */
  var counters = document.querySelectorAll('.num[data-count]');
  function animateCounter(el){
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1600;
    var start = null;
    function step(ts){
      if(!start) start = ts;
      var progressRatio = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progressRatio, 3);
      var value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if(progressRatio < 1){ requestAnimationFrame(step); }
      else { el.textContent = target + suffix; }
    }
    requestAnimationFrame(step);
  }`,
  `  /* ---------- Counter animation (progressive enhancement, never flashes 0) ---------- */
  var counters = document.querySelectorAll('.num[data-count]');
  function animateCounter(el){
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = target + suffix;
      return;
    }
    var floorStart = Math.max(1, Math.floor(target * 0.75));
    var duration = 900;
    var start = null;
    function step(ts){
      if(!start) start = ts;
      var progressRatio = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progressRatio, 3);
      var value = Math.floor(floorStart + eased * (target - floorStart));
      el.textContent = value + suffix;
      if(progressRatio < 1){ requestAnimationFrame(step); }
      else { el.textContent = target + suffix; }
    }
    requestAnimationFrame(step);
  }`
);

// -------------------------------------------------------------
// 6. VISION 2030 MILESTONE STATUS BADGES + TODO-CONFIRM
// -------------------------------------------------------------
console.log('6. Adding status badges to Vision 2030 milestones & testimonial markers...');

const milestoneStatusMap = {
  'vision_campus': 'In Progress · TODO-CONFIRM',
  'vision_hostel': 'Planned · TODO-CONFIRM',
  'vision_library': 'Planned · TODO-CONFIRM',
  'vision_schol': 'In Progress · TODO-CONFIRM',
  'vision_tech': 'Planned · TODO-CONFIRM',
  'vision_comm': 'Planned · TODO-CONFIRM'
};

Object.entries(milestoneStatusMap).forEach(([key, badgeText]) => {
  const re = new RegExp(`(<h3 data-i18n="${key}">[^<]+</h3>)`);
  if (!html.includes(`data-milestone-status="${key}"`)) {
    html = html.replace(
      re,
      `$1\n          <span data-milestone-status="${key}" style="display:inline-block;margin:4px 0 8px;padding:2px 10px;border-radius:12px;font-size:0.72rem;font-weight:700;background:rgba(201,162,75,0.16);color:var(--emerald-deep);border:1px solid var(--border-gold);">${badgeText}</span>`
    );
  }
});

// Add explicit TODO-CONFIRM comment marker on Testimonials & Registration Notice
html = html.replace(
  '<div class="testi-track" id="testiTrack">',
  '<!-- TODO-CONFIRM: Verify written student/parent consent for names & cities -->\n      <div class="testi-track" id="testiTrack">'
);
html = html.replace(
  '<!-- TODO: Replace with real registration/trust number once provided, e.g. "Registered Trust / Wakf No. XXXXX" -->',
  '<!-- TODO-CONFIRM: Real Trust / Wakf Registration No. (currently pending) -->'
);

// -------------------------------------------------------------
// 7. ISLAMIC DASHBOARD: FIX HIJRI, PRAYER TIMES (INCLUDE ZUHR + KARACHI + GEOLOCATION), AND EVENTS CARD TARGET
// -------------------------------------------------------------
console.log('7. Fixing Dashboard Hijri date, Karachi Prayer Times (with Zuhr), and Events card...');

// Replace Dashboard HTML block cleanly
const dashOldRegex = /<div class="dash-grid reveal">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>\s*\n<!-- ============================================================\n     GALLERY/;
const eventsHtmlItems = eventsData.academicEvents.map(ev => {
  const label = ev.date === 'TODO-CONFIRM' ? `${ev.month} (TODO-CONFIRM)` : ev.date;
  return `          <li data-event-iso="${ev.isoStart}"><span>${ev.title}</span><span style="font-weight:600;color:var(--gold);">${label}</span></li>`;
}).join('\n');

const dashReplacement = `<div class="dash-grid reveal">
      <div class="dash-card">
        <span class="dash-label" data-i18n="dash_hijri">Hijri Date</span>
        <p class="dash-main" id="hijriDate">26 Jumada II, 1448 AH</p>
        <p class="dash-sub" id="hijriSubNote">Islamic Calendar (Approx., India −1d offset)</p>
      </div>
      <div class="dash-card">
        <span class="dash-label" data-i18n="dash_prayer">Prayer Times (Approx.)</span>
        <ul class="dash-list" id="dashPrayerList">
          <li><span>Fajr</span><span>5:26 AM</span></li>
          <li><span>Zuhr</span><span>12:22 PM</span></li>
          <li><span>Asr (Hanafi)</span><span>4:12 PM</span></li>
          <li><span>Maghrib</span><span>6:02 PM</span></li>
          <li><span>Isha</span><span>7:18 PM</span></li>
        </ul>
        <div style="margin-top:8px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <small id="prayerMethodNote" style="font-size:0.72rem;color:var(--charcoal-soft);">Karachi Method · Hanafi Asr · Hubli (approx. — follow local masjid)</small>
          <button type="button" id="useMyLocationBtn" style="font-size:0.72rem;padding:3px 9px;border-radius:10px;border:1px solid var(--border-gold);background:transparent;color:var(--emerald);font-weight:600;cursor:pointer;">📍 Use My Location</button>
        </div>
      </div>
      <div class="dash-card quote-card">
        <span class="dash-label" data-i18n="dash_quote_label">Islamic Quote</span>
        <p class="dash-main">"Seeking knowledge is an obligation upon every Muslim."</p>
        <p class="dash-sub" style="color:rgba(248,244,236,0.6);margin-top:10px;">— Sunan Ibn Majah</p>
      </div>
      <div class="dash-card">
        <span class="dash-label" data-i18n="dash_events">Upcoming Events (2027)</span>
        <ul class="dash-list" id="dashEventsList">
${eventsHtmlItems}
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- ============================================================
     GALLERY`;

if (!dashOldRegex.test(html)) {
  throw new Error('Could not locate dash-grid block in index.html');
}
html = html.replace(dashOldRegex, dashReplacement);

// Replace both competing Hijri / initIslamicTimes JS blocks with ONE clean, verified engine
const islamicJsRegex = /\/\* ---------- Hijri date \(approximate, client-side\) ---------- \*\/[\s\S]*?\/\* ---------- Initial scroll state/;
const newIslamicJs = `/* ---------- Centralized App / Events / Hijri / Prayer Times Engine (Phase 1) ---------- */
  window.SITE_DATA = {
    academicYear: ${JSON.stringify(site.academicYear)},
    batchStartDate: ${JSON.stringify(site.batchStartDate)},
    registrationNo: ${JSON.stringify(site.registrationNo)},
    app: ${JSON.stringify(site.policies.app)},
    events2027: ${JSON.stringify(eventsData.academicEvents)}
  };

  // Sync dynamic copyright year cleanly (minimum 2027 fallback for crawlers)
  (function syncDynamicYear(){
    var y = String(Math.max(2027, new Date().getFullYear()));
    document.querySelectorAll('.js-year').forEach(function(el){ el.textContent = y; });
    if (window.TRANSLATIONS && window.TRANSLATIONS.footer_copyright) {
      Object.keys(window.TRANSLATIONS.footer_copyright).forEach(function(k){
        window.TRANSLATIONS.footer_copyright[k] = window.TRANSLATIONS.footer_copyright[k].replace(/202\\d/g, y);
      });
    }
  })();

  // Localized Hijri Date using Intl islamic-umalqura + configurable local offset (-1 day for India)
  window.updateLocalizedHijri = function(lang) {
    var hijriEl = document.getElementById('hijriDate');
    if (!hijriEl) return;
    var activeLang = lang || document.documentElement.getAttribute('lang') || 'en';
    var localeMap = {
      en: 'en-u-ca-islamic-umalqura',
      ur: 'ur-u-ca-islamic-umalqura',
      hi: 'hi-u-ca-islamic-umalqura',
      ar: 'ar-SA-u-ca-islamic-umalqura',
      kn: 'kn-IN-u-ca-islamic-umalqura'
    };
    var locale = localeMap[activeLang] || localeMap.en;
    try {
      var offsetDays = window.HIJRI_OFFSET !== undefined ? window.HIJRI_OFFSET : -1;
      var d = new Date();
      d.setDate(d.getDate() + offsetDays);
      var formatted = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
      if (activeLang === 'en' && !/AH/i.test(formatted)) formatted += ' AH';
      hijriEl.textContent = formatted;
    } catch (e) {}
  };

  // Solar Prayer Time Calculator — University of Islamic Sciences, Karachi (Fajr 18°, Isha 18°, Hanafi Asr 2x shadow)
  function renderPrayerTimes(lat, lng, labelName) {
    try {
      var d = new Date();
      var tz = -d.getTimezoneOffset() / 60;
      if (labelName === 'Hubli, KA') tz = 5.5;
      var dayOfYear = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
      var B = (2 * Math.PI * (dayOfYear - 81)) / 365;
      var eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
      var decl = 23.45 * Math.sin((2 * Math.PI * (284 + dayOfYear)) / 365);
      var rad = Math.PI / 180;
      var noon = 12 + (tz * 15 - lng) / 15 - eot / 60;

      function hourAngle(alt, declDeg, latDeg) {
        var cosHA = (Math.sin(alt * rad) - Math.sin(latDeg * rad) * Math.sin(declDeg * rad)) / (Math.cos(latDeg * rad) * Math.cos(declDeg * rad));
        if (cosHA > 1 || cosHA < -1) return null;
        return Math.acos(cosHA) / rad / 15;
      }

      var haFajr = hourAngle(-18, decl, lat);     // Karachi 18°
      var haSunset = hourAngle(-0.833, decl, lat);
      var asrAlt = Math.atan(1 / (2 + Math.tan(Math.abs(lat - decl) * rad))) / rad; // Hanafi 2x shadow
      var haAsr = hourAngle(asrAlt, decl, lat);
      var haIsha = hourAngle(-18, decl, lat);     // Karachi 18°

      function fmt(h) {
        if (h === null || isNaN(h)) return '—';
        var totalMin = Math.round(((h % 24) + 24) % 24 * 60);
        var hr = Math.floor(totalMin / 60) % 24;
        var min = totalMin % 60;
        var ampm = hr >= 12 ? 'PM' : 'AM';
        hr = hr % 12 || 12;
        return hr + ':' + (min < 10 ? '0' : '') + min + ' ' + ampm;
      }

      var times = {
        fajr: fmt(noon - haFajr),
        zuhr: fmt(noon + 2 / 60), // Zawal precaution (+2m)
        asr: fmt(noon + haAsr),
        maghrib: fmt(noon + haSunset + 2 / 60),
        isha: fmt(noon + haIsha)
      };

      var list = document.getElementById('dashPrayerList');
      if (list) {
        list.innerHTML =
          '<li><span>Fajr</span><span>' + times.fajr + '</span></li>' +
          '<li><span>Zuhr</span><span>' + times.zuhr + '</span></li>' +
          '<li><span>Asr (Hanafi)</span><span>' + times.asr + '</span></li>' +
          '<li><span>Maghrib</span><span>' + times.maghrib + '</span></li>' +
          '<li><span>Isha</span><span>' + times.isha + '</span></li>';
      }
      var noteEl = document.getElementById('prayerMethodNote');
      if (noteEl) {
        noteEl.textContent = 'Karachi Method · Hanafi Asr · ' + labelName + ' (approx. — follow local masjid)';
      }
      var pmEl = document.getElementById('pmPrayerTimes');
      if (pmEl) {
        pmEl.textContent = 'Zuhr ' + times.zuhr + ' · Asr ' + times.asr + ' · Maghrib ' + times.maghrib;
      }
    } catch (e) {}
  }

  // Render upcoming 2027 events into #dashEventsList (NEVER the quote card) & hide past dated items
  function renderUpcomingEvents() {
    var evList = document.getElementById('dashEventsList');
    if (!evList || !window.SITE_DATA || !window.SITE_DATA.events2027) return;
    var todayStr = new Date().toISOString().slice(0, 10);
    var upcoming = window.SITE_DATA.events2027.filter(function(ev) {
      return !ev.isoEnd || ev.isoEnd >= todayStr;
    });
    if (!upcoming.length) return;
    evList.innerHTML = upcoming.map(function(ev) {
      var dateLabel = ev.date === 'TODO-CONFIRM' ? ev.month + ' (TODO-CONFIRM)' : ev.date;
      return '<li><span>' + ev.title + '</span><span style="font-weight:600;color:var(--gold);">' + dateLabel + '</span></li>';
    }).join('');
  }

  window.updateLocalizedHijri();
  renderPrayerTimes(15.3647, 75.1240, 'Hubli, KA');
  renderUpcomingEvents();

  var locBtn = document.getElementById('useMyLocationBtn');
  if (locBtn && navigator.geolocation) {
    locBtn.addEventListener('click', function() {
      locBtn.textContent = 'Locating…';
      navigator.geolocation.getCurrentPosition(function(pos) {
        renderPrayerTimes(pos.coords.latitude, pos.coords.longitude, 'Your Location');
        locBtn.textContent = '📍 Local Active';
      }, function() {
        locBtn.textContent = '📍 Hubli Default';
      }, { timeout: 6000 });
    });
  } else if (locBtn && !navigator.geolocation) {
    locBtn.style.display = 'none';
  }

  /* ---------- Initial scroll state`;

if (!islamicJsRegex.test(html)) {
  throw new Error('Could not match Islamic JS block in index.html');
}
html = html.replace(islamicJsRegex, newIslamicJs);

// Hook updateLocalizedHijri inside applyLang(lang)
if (!html.includes('window.updateLocalizedHijri(lang)')) {
  html = html.replace(
    'try { localStorage.setItem(\'madrasa_lang\', lang); } catch(e) {}',
    'if (typeof window.updateLocalizedHijri === "function") window.updateLocalizedHijri(lang);\n    try { localStorage.setItem(\'madrasa_lang\', lang); } catch(e) {}'
  );
}

// Also ensure origTimings in tzSelect script uses reconciled batches from data/site.json!
html = html.replace(
  `  var origTimings = [
    { label: '7:00 AM – 9:00 AM', start: 7, end: 9 },
    { label: '2:00 PM – 4:00 PM', start: 14, end: 16 },
    { label: '6:00 PM – 8:00 PM', start: 18, end: 20 }
  ];`,
  `  var origTimings = [
    { label: '7:30 AM – 11:45 AM', start: 7.5, end: 11.75 },
    { label: '12:00 PM – 3:00 PM', start: 12, end: 15 },
    { label: '3:30 PM – 6:00 PM', start: 15.5, end: 18 }
  ];`
);
html = html.replace(
  `var fmtS = (s % 12 || 12) + ':00 ' + (s >= 12 ? 'PM' : 'AM');\n          var fmtE = (e % 12 || 12) + ':00 ' + (e >= 12 ? 'PM' : 'AM');`,
  `function fmtDec(dec){ var hh = Math.floor(dec); var mm = Math.round((dec - hh)*60); return (hh % 12 || 12) + ':' + (mm<10?'0':'') + mm + ' ' + (hh >= 12 ? 'PM' : 'AM'); }\n          var fmtS = fmtDec(s);\n          var fmtE = fmtDec(e);`
);

// Label Fee Currency Estimator clearly
html = html.replace(
  "disp.innerHTML = currData[c] + ' <small style=\"font-weight:400;color:var(--charcoal-soft);\">(Varies by course level & batch)</small>';",
  "disp.innerHTML = currData[c] + ' <small style=\"font-weight:400;color:var(--charcoal-soft);\">(Approx. conversion as of Dec 2026 — TODO-CONFIRM exact FX at enrollment)</small>';"
);

// -------------------------------------------------------------
// 8. LAZY-LOAD THREE.JS ON INTERACTION / VIEWPORT & DEFER FIREBASE ON FORM FOCUS/SUBMIT
// -------------------------------------------------------------
console.log('8. Implementing lazy Three.js loader & deferred on-demand Firebase...');

// Remove synchronous Firebase script tags & defer/on-demand load
html = html.replace(
  `<!-- Firebase App & Firestore SDKs (v10 compat) for real-time app & database sync -->\n<script src="https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"></script>\n<script src="https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore-compat.js"></script>`,
  `<!-- Firebase App & Firestore SDKs loaded dynamically on form interaction for Core Web Vitals -->`
);

const firebaseBlockRegex = /var firestoreDb = null;[\s\S]*?console\.warn\('\[MSLB Firebase Init Warning\]', fbErr\);\n  \}/;
const lazyFirebaseReplacement = `var firestoreDb = null;
  var __fbPromise = null;
  function ensureFirebase() {
    if (firestoreDb) return Promise.resolve(firestoreDb);
    if (__fbPromise) return __fbPromise;
    __fbPromise = new Promise(function(resolve) {
      function initFb() {
        try {
          if (typeof firebase !== 'undefined') {
            if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(firebaseConfig);
            firestoreDb = firebase.firestore();
          }
        } catch (err) {}
        resolve(firestoreDb);
      }
      if (typeof firebase !== 'undefined') return initFb();
      var s1 = document.createElement('script');
      s1.src = 'https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js';
      s1.defer = true;
      s1.onload = function() {
        var s2 = document.createElement('script');
        s2.src = 'https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore-compat.js';
        s2.defer = true;
        s2.onload = initFb;
        s2.onerror = function() { resolve(null); };
        document.body.appendChild(s2);
      };
      s1.onerror = function() { resolve(null); };
      document.body.appendChild(s1);
    });
    return __fbPromise;
  }
  ['admissionForm', 'contactForm'].forEach(function(fid) {
    var fEl = document.getElementById(fid);
    if (fEl) fEl.addEventListener('focusin', function() { ensureFirebase(); }, { once: true });
  });`;

html = html.replace(firebaseBlockRegex, lazyFirebaseReplacement);

// Make Three.js lazy loader and pause Globe rAF when offscreen / initialize on viewport or click
const globeStartIdx = html.indexOf('/* ============================================================\n   FEATURE #2: INTERACTIVE 3D EMERALD & GOLD GLOBE');
const tiltStartIdx = html.indexOf('/* ============================================================\n   FEATURE #3: 3D CARD PARALLAX TILT', globeStartIdx);
if (globeStartIdx !== -1 && tiltStartIdx !== -1) {
  const newLazyGlobeBlock = `/* ============================================================
   LAZY THREE.JS LOADER (Zero Initial Main-Thread Blocking)
   ============================================================ */
window.__ensureThreeJS = function(callback) {
  if (typeof window.THREE !== 'undefined') { callback(); return; }
  window.__threeCallbacks = window.__threeCallbacks || [];
  window.__threeCallbacks.push(callback);
  if (window.__threeLoading) return;
  window.__threeLoading = true;
  var script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  script.async = true;
  script.onload = function() {
    window.__threeLoading = false;
    var cbs = window.__threeCallbacks.splice(0);
    cbs.forEach(function(cb) { try { cb(); } catch (e) {} });
  };
  document.head.appendChild(script);
};

/* ============================================================
   FEATURE #2: INTERACTIVE 3D EMERALD & GOLD GLOBE (Lazy Viewport + Interaction)
   ============================================================ */
(function() {
  var gContainer = document.getElementById('globe-3d-wrap');
  if (!gContainer) return;

  // Lightweight fallback preview shown immediately with zero CPU cost
  gContainer.innerHTML = '<div class="globe-lazy-placeholder" style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:10px;color:var(--gold-on-dark);"><svg viewBox="0 0 100 100" width="96" height="96" fill="none" aria-hidden="true"><circle cx="50" cy="50" r="42" stroke="#C9A24B" stroke-width="1.5" stroke-dasharray="4 3"/><ellipse cx="50" cy="50" rx="22" ry="42" stroke="#C9A24B" stroke-width="1" opacity="0.65"/><line x1="8" y1="50" x2="92" y2="50" stroke="#C9A24B" stroke-width="1" opacity="0.65"/><circle cx="62" cy="44" r="3" fill="#FFD700"/><circle cx="38" cy="36" r="3" fill="#FFD700"/><circle cx="54" cy="56" r="3" fill="#FFD700"/></svg><button type="button" id="activate3dGlobeBtn" class="btn btn--gold btn--sm" style="font-size:0.8rem;">🌍 Load Interactive 3D Globe</button></div>';

  var initialized = false;
  var isInView = false;
  var animFrameId = null;

  function bootGlobe() {
    if (initialized) return;
    initialized = true;
    window.__ensureThreeJS(function() {
      if (typeof THREE === 'undefined') return;
      gContainer.innerHTML = '';

      var scene = new THREE.Scene();
      var w0 = gContainer.clientWidth || 320;
      var h0 = gContainer.clientHeight || 280;
      var camera = new THREE.PerspectiveCamera(45, w0 / h0, 0.1, 1000);
      camera.position.z = 4.8;

      var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(w0, h0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      gContainer.appendChild(renderer.domElement);

      var globeGroup = new THREE.Group();
      var globeMesh = new THREE.Mesh(
        new THREE.SphereGeometry(1.8, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0x072A1F, roughness: 0.6, metalness: 0.4 })
      );
      globeGroup.add(globeMesh);

      var gridMesh = new THREE.Mesh(
        new THREE.SphereGeometry(1.81, 18, 18),
        new THREE.MeshBasicMaterial({ color: 0xC9A24B, wireframe: true, transparent: true, opacity: 0.18 })
      );
      globeGroup.add(gridMesh);

      function latLonToVector3(lat, lon, radius) {
        var phi = (90 - lat) * (Math.PI / 180);
        var theta = (lon + 180) * (Math.PI / 180);
        return new THREE.Vector3(
          -(radius * Math.sin(phi) * Math.cos(theta)),
          radius * Math.cos(phi),
          radius * Math.sin(phi) * Math.sin(theta)
        );
      }

      var studentLocations = [
        { name: 'Karnataka & India', lat: 15.3647, lon: 75.1240 },
        { name: 'Hyderabad', lat: 17.3850, lon: 78.4867 },
        { name: 'Maharashtra', lat: 19.0760, lon: 72.8777 },
        { name: 'Saudi Arabia', lat: 24.7136, lon: 46.6753 },
        { name: 'UAE & Qatar', lat: 25.2048, lon: 55.2708 },
        { name: 'United Kingdom', lat: 51.5074, lon: -0.1278 },
        { name: 'United States', lat: 40.7128, lon: -74.0060 }
      ];

      var markerGeo = new THREE.SphereGeometry(0.045, 12, 12);
      var markerMat = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
      var pulseRings = [];

      studentLocations.forEach(function(loc) {
        var pos = latLonToVector3(loc.lat, loc.lon, 1.815);
        var marker = new THREE.Mesh(markerGeo, markerMat);
        marker.position.copy(pos);
        globeGroup.add(marker);

        var ringMesh = new THREE.Mesh(
          new THREE.RingGeometry(0.03, 0.08, 18),
          new THREE.MeshBasicMaterial({ color: 0xE2C77F, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
        );
        ringMesh.position.copy(pos);
        ringMesh.lookAt(new THREE.Vector3(0, 0, 0));
        globeGroup.add(ringMesh);
        pulseRings.push(ringMesh);
      });

      scene.add(globeGroup);
      scene.add(new THREE.AmbientLight(0xFFF8EE, 1.2));
      var dirLight = new THREE.DirectionalLight(0xC9A24B, 2.5);
      dirLight.position.set(5, 5, 7);
      scene.add(dirLight);
      var backLight = new THREE.DirectionalLight(0x145C44, 1.0);
      backLight.position.set(-5, -5, -5);
      scene.add(backLight);

      var isDragging = false;
      var previousMousePosition = { x: 0, y: 0 };
      gContainer.addEventListener('mousedown', function(e) { isDragging = true; previousMousePosition = { x: e.clientX, y: e.clientY }; });
      gContainer.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        globeGroup.rotation.y += (e.clientX - previousMousePosition.x) * 0.008;
        globeGroup.rotation.x += (e.clientY - previousMousePosition.y) * 0.008;
        previousMousePosition = { x: e.clientX, y: e.clientY };
      });
      document.addEventListener('mouseup', function() { isDragging = false; });
      gContainer.addEventListener('mouseleave', function() { isDragging = false; });
      gContainer.addEventListener('touchstart', function(e) {
        if (e.touches.length === 1) { isDragging = true; previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }
      }, { passive: true });
      gContainer.addEventListener('touchmove', function(e) {
        if (!isDragging || e.touches.length !== 1) return;
        globeGroup.rotation.y += (e.touches[0].clientX - previousMousePosition.x) * 0.008;
        globeGroup.rotation.x += (e.touches[0].clientY - previousMousePosition.y) * 0.008;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }, { passive: true });
      gContainer.addEventListener('touchend', function() { isDragging = false; });

      window.addEventListener('resize', function() {
        var w = gContainer.clientWidth;
        var h = gContainer.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });

      var clock = new THREE.Clock();
      function animateGlobe() {
        if (!isInView || document.hidden) { animFrameId = null; return; }
        animFrameId = requestAnimationFrame(animateGlobe);
        var elapsed = clock.getElapsedTime();
        if (!isDragging) globeGroup.rotation.y += 0.003;
        pulseRings.forEach(function(ring, idx) {
          var s = 1 + Math.sin(elapsed * 3 + idx) * 0.3;
          ring.scale.set(s, s, s);
        });
        renderer.render(scene, camera);
      }

      if ('IntersectionObserver' in window) {
        var pauseIo = new IntersectionObserver(function(entries) {
          isInView = entries[0].isIntersecting;
          if (isInView && !animFrameId) animateGlobe();
        }, { threshold: 0.05 });
        pauseIo.observe(gContainer);
      } else {
        isInView = true;
        animateGlobe();
      }
    });
  }

  var activateBtn = document.getElementById('activate3dGlobeBtn');
  if (activateBtn) activateBtn.addEventListener('click', function() { isInView = true; bootGlobe(); });
  gContainer.addEventListener('pointerdown', function() { isInView = true; bootGlobe(); }, { once: true, passive: true });

  // Also load smoothly when user scrolls globe well into viewport after page interaction
  var hasUserInteracted = false;
  ['scroll', 'pointerdown', 'keydown'].forEach(function(evName) {
    window.addEventListener(evName, function() { hasUserInteracted = true; }, { once: true, passive: true });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries) {
      if (entries[0].isIntersecting) {
        isInView = true;
        if (hasUserInteracted) {
          bootGlobe();
          io.disconnect();
        }
      }
    }, { threshold: 0.35 });
    io.observe(gContainer);
  }
})();

`;
  html = html.slice(0, globeStartIdx) + newLazyGlobeBlock + html.slice(tiltStartIdx);
}

// Make Sanad 3D Certificate ensure Three.js on click of generateSanadBtn / openSanadBtn
html = html.replace(
  'if (openBtn) openBtn.addEventListener(\'click\', function() {',
  'if (openBtn) openBtn.addEventListener(\'click\', function() {\n    if (window.__ensureThreeJS) window.__ensureThreeJS(function(){});'
);
html = html.replace(
  '    canvasWrap.style.display = \'block\';\n    buildSanad(name, course);',
  '    canvasWrap.style.display = \'block\';\n    if (window.__ensureThreeJS) { window.__ensureThreeJS(function() { buildSanad(name, course); }); } else { buildSanad(name, course); }'
);

fs.writeFileSync('index.html', html.replace(/\n/g, nl), 'utf8');
console.log('✅ index.html updated for Phase 1');

// -------------------------------------------------------------
// 9. UPDATE zakat-calculator.html
// -------------------------------------------------------------
console.log('9. Updating zakat-calculator.html (editable rates, visible as-of date, 2027 footer)...');

let zakat = fs.readFileSync('zakat-calculator.html', 'utf8');
zakat = zakat.replace(
  `<span class="card-badge">Editable Live Rates</span>`,
  `<span class="card-badge" id="rateAsOfBadge">Reference rates as of ${zakatRates.asOfDate} (TODO-CONFIRM)</span>`
);
zakat = zakat.replace(
  `Set the current market price per unit in your local city. Nisab is automatically adjusted in real time.`,
  `Editable gold &amp; silver rates: pre-filled with reference INR defaults as of <strong>${zakatRates.asOfDate}</strong> (<mark style="background:rgba(201,162,75,0.2);padding:0 4px;border-radius:3px;">TODO-CONFIRM</mark> / enter your local jeweller's live rate per <span class="unit-label">per gram</span> before finalizing).`
);
zakat = zakat.replace(
  `let currentUnit = 'grams';`,
  `const ZAKAT_RATE_CONFIG = ${JSON.stringify(zakatRates)};\nlet currentUnit = ZAKAT_RATE_CONFIG.unit || 'grams';`
);
zakat = zakat.replace(
  `inp.value = currentUnit === 'grams' ? 7200 : 84000;`,
  `inp.value = currentUnit === 'grams' ? ZAKAT_RATE_CONFIG.gold24PerGram : Math.round(ZAKAT_RATE_CONFIG.gold24PerGram * TOLA_TO_GRAMS);`
);
zakat = zakat.replace(
  `inp.value = currentUnit === 'grams' ? 90 : 1050;`,
  `inp.value = currentUnit === 'grams' ? ZAKAT_RATE_CONFIG.silverPerGram : Math.round(ZAKAT_RATE_CONFIG.silverPerGram * TOLA_TO_GRAMS);`
);
zakat = zakat.replace(
  `recalc();\n});`,
  `document.getElementById('gold24Rate').value = ZAKAT_RATE_CONFIG.gold24PerGram;\n  document.getElementById('silverRate').value = ZAKAT_RATE_CONFIG.silverPerGram;\n  recalc();\n});`
);
fs.writeFileSync('zakat-calculator.html', zakat, 'utf8');

// -------------------------------------------------------------
// 10. UPDATE verify.html (noindex + neutral placeholder)
// -------------------------------------------------------------
console.log('10. Updating verify.html (noindex + neutral placeholder)...');

let verifyHtml = fs.readFileSync('verify.html', 'utf8');
if (!verifyHtml.includes('noindex')) {
  verifyHtml = verifyHtml.replace(
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<meta name="robots" content="noindex, nofollow">'
  );
}
verifyHtml = verifyHtml.replace('MTSLB-2026-XXXX', 'MTSLB-CERT-SAMPLE');
fs.writeFileSync('verify.html', verifyHtml, 'utf8');

// -------------------------------------------------------------
// 11. UPDATE ALL OTHER STANDALONE HTML FILES (Copyright 2027 + JS Year + Kids Deeniyat wording)
// -------------------------------------------------------------
console.log('11. Updating copyright year & consistent wording across remaining HTML pages...');

const allSubpages = [
  'hajj-umrah-guide.html', 'womens-namaz-guide.html', 'womens-hijab-guide.html',
  'womens-taharah-guide.html', 'daily-duas.html', 'zakat-calculator.html',
  'islamic-quiz.html', 'tosha-khatam-qadria.html', 'trust.html', 'verify.html', '404.html'
];

allSubpages.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');

  content = content.replace(
    /&copy; 2026 Madarsa Tus Salikat Lil Banat/g,
    '&copy; <span class="js-year">2027</span> Madarsa Tus Salikat Lil Banat'
  );
  content = content.replace(
    /© 2026 Madarsa Tus Salikat Lil Banat/g,
    '© <span class="js-year">2027</span> Madarsa Tus Salikat Lil Banat'
  );

  // Consistent 12-course wording on subpages
  content = content.replace(/Kids Deeniyat/g, 'Foundational Deeniyat &amp; Madani Qaida');

  // Inject dynamic year updater before </body> if .js-year is present and updater absent
  if (content.includes('class="js-year"') && !content.includes('Math.max(2027')) {
    content = content.replace(
      '</body>',
      '<script>document.querySelectorAll(".js-year").forEach(function(e){e.textContent=String(Math.max(2027,new Date().getFullYear()));});</script>\n</body>'
    );
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log('  ✅ Updated', file);
});

console.log('✨ Phase 1 automation completed!');
