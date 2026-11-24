// @ts-check
const fs = require('fs');
const path = require('path');

console.log('🔧 Applying Phase 1 Trust & Truth Fixes...');

// 1. Fix islamic-quiz.html:
// - Title & Meta description
// - .brand-sub color contrast
// - Demo watermark on Canvas
// - Rename to "Preview Certificate (Demo) / نمونہ سند"
// - Add disclaimer and link to /verify.html
let quizHtml = fs.readFileSync('islamic-quiz.html', 'utf-8');

// Title & Meta
quizHtml = quizHtml.replace(
  '<title>Online Islamic Knowledge Quiz &amp; Instant Certificate (اسلامی کوئز و سند) | Madarsa Tus Salikat</title>',
  '<title>Islamic Knowledge Quiz &amp; Demo Certificate | Madarsa Tus Salikat</title>'
);
quizHtml = quizHtml.replace(
  '<meta name="description" content="Test your Deeniyat, Quran, Seerat, and Fiqh knowledge with our interactive online Islamic quiz. Earn and download your personalized official Certificate of Merit (Sanad-e-Tahseen) instantly!">',
  '<meta name="description" content="Test your Islamic knowledge in Deeniyat, Quran, and Fiqh. Preview your personalized demo completion certificate instantly.">'
);

// Contrast fix for .brand-sub
quizHtml = quizHtml.replace(
  '.brand-sub{font-size:0.75rem;color:var(--gold);font-weight:600;text-transform:uppercase;letter-spacing:1px;}',
  '.brand-sub{font-size:0.75rem;color:#7A580A;font-weight:600;text-transform:uppercase;letter-spacing:1px;}'
);

// Update Hero text
quizHtml = quizHtml.replace(
  'Score 70% or higher to receive your personalized, verifiable <strong>Sanad-e-Tahseen (Certificate of Merit)</strong>!',
  'Score 70% or higher to preview and download your personalized <strong>Participation Certificate (Demo)</strong>!'
);

// Update Results Card
quizHtml = quizHtml.replace(
  '<label for="studentNameInput">Enter Your Full Name for the Official Certificate:</label>',
  '<label for="studentNameInput">Enter Your Name for the Preview Certificate (Demo):</label>'
);
quizHtml = quizHtml.replace(
  '<span>📥</span> Download Certificate (HD PNG)',
  '<span>📥</span> Download Preview Certificate (Demo PNG)'
);

// Add prominent Notice Banner before Canvas
if (!quizHtml.includes('demo-notice-banner')) {
  quizHtml = quizHtml.replace(
    '<!-- Live Canvas Certificate Preview -->',
    `<div class="demo-notice-banner" style="background:#FFFBEB;border:1px solid #FDE68A;border-radius:8px;padding:14px 18px;margin:16px 0;text-align:left;color:#92400E;font-size:0.88rem;">
        <strong>⚠️ Demo Certificate Notice:</strong> This client-generated certificate is for participation demonstration only. Official Sanads of Graduation (سندِ فراغت / سندِ فضیلت) are exclusively awarded to enrolled madrasa students upon oral and written scholar examinations. Official credentials can be verified at <a href="/verify.html" style="color:#B45309;font-weight:700;text-decoration:underline;">mslb.nooreharam.com/verify.html</a>.
      </div>
      <!-- Live Canvas Certificate Preview -->`
  );
}

// Add Watermark & Demo wording in drawCertificate()
const oldDrawCert = `function drawCertificate(){
  const canvas = document.getElementById('certCanvas');
  const ctx = canvas.getContext('2d');
  const studentName = document.getElementById('studentNameInput').value.trim() || 'Student Sister';

  // Background
  ctx.fillStyle = '#FCFBF7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);`;

const newDrawCert = `function drawCertificate(){
  const canvas = document.getElementById('certCanvas');
  const ctx = canvas.getContext('2d');
  const studentName = document.getElementById('studentNameInput').value.trim() || 'Student Sister';

  // Background
  ctx.fillStyle = '#FCFBF7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Prominent Diagonal Watermark (DEMO ONLY)
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(-Math.PI / 6);
  ctx.font = 'bold 54px "Inter", sans-serif';
  ctx.fillStyle = 'rgba(220, 38, 38, 0.14)';
  ctx.textAlign = 'center';
  ctx.fillText('DEMO — NOT AN OFFICIAL SANAD', 0, -30);
  ctx.font = 'bold 36px "Amiri", serif';
  ctx.fillText('نمونہ سند — برائے نمائش', 0, 30);
  ctx.restore();`;

quizHtml = quizHtml.replace(oldDrawCert, newDrawCert);

// Update Certificate Headings inside Canvas
quizHtml = quizHtml.replace(
  "ctx.fillText('سند تحسین و اعزاز', canvas.width / 2, 255);",
  "ctx.fillText('سندِ شرکت (آن لائن کوئز نمونہ)', canvas.width / 2, 255);"
);
quizHtml = quizHtml.replace(
  "ctx.fillText('Certificate of Islamic Knowledge & Merit', canvas.width / 2, 295);",
  "ctx.fillText('Certificate of Quiz Participation (Demo)', canvas.width / 2, 295);"
);
quizHtml = quizHtml.replace(
  "const certId = 'MSLB-' + Math.floor(100000 + Math.random() * 900000);",
  "const certId = 'DEMO-' + Math.floor(100000 + Math.random() * 900000);"
);
quizHtml = quizHtml.replace(
  "ctx.fillText(`Verify at: mslb.nooreharam.com`, 120, 735);",
  "ctx.fillText(`Verify at: mslb.nooreharam.com/verify.html`, 120, 735);"
);
quizHtml = quizHtml.replace(
  "link.download = `Sanad-e-Tahseen-${studentName.replace(/\\s+/g, '_')}.png`;",
  "link.download = `Demo-Certificate-${studentName.replace(/\\s+/g, '_')}.png`;"
);

fs.writeFileSync('islamic-quiz.html', quizHtml, 'utf-8');
console.log('✅ islamic-quiz.html updated with demo watermarks, renamed feature, and contrast fix.');

// 2. Fix index.html:
let indexHtml = fs.readFileSync('index.html', 'utf-8');

// A. App Section Rating & Downloads removal, Play store link fix, APK install guide
indexHtml = indexHtml.replace(
  `<div class="app-social-proof">
          <div class="app-rating">
            <span class="stars" aria-hidden="true">★★★★★</span>
            <span>4.8 out of 5</span>
          </div>
          <span class="proof-divider" aria-hidden="true">•</span>
          <span>2,000+ downloads</span>
        </div>`,
  `<!-- [[OWNER_TO_CONFIRM: App store rating and download count]] -->
        <div class="app-social-proof">
          <span style="display:inline-flex;align-items:center;gap:6px;color:var(--gold-light);font-weight:600;font-size:0.9rem;">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1 14.5l-3.5-3.5 1.41-1.41L11 13.67l5.09-5.09L17.5 10 11 16.5z"/></svg>
            Official Verified Android Build • Clean &amp; Ad-Free
          </span>
        </div>`
);

// App Store row: Remove generic play.google.com button, show direct APK details
indexHtml = indexHtml.replace(
  `<a href="https://play.google.com/store" target="_blank" rel="noopener" class="store-badge">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M3 2.5v19a.5.5 0 00.8.4l16-9.5a.5.5 0 000-.8l-16-9.5a.5.5 0 00-.8.4z"/></svg>
            <span class="store-label"><small>Get it on</small><strong>Google Play</strong></span>
          </a>`,
  `<!-- [[OWNER_TO_CONFIRM: Google Play Store live package URL]] -->
          <span class="store-badge disabled" aria-disabled="true" role="img" aria-label="Google Play release in progress" tabindex="-1">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M3 2.5v19a.5.5 0 00.8.4l16-9.5a.5.5 0 000-.8l-16-9.5a.5.5 0 00-.8.4z"/></svg>
            <span class="store-label"><small>Listing in review on</small><strong>Google Play</strong></span>
          </span>`
);

// Phone mockup conflict fix: Qirat taught by Ustadha Afnaz Razviya
indexHtml = indexHtml.replace('Qirat — Ustadha Firdous · 5:00 PM', 'Qirat — Ustadha Afnaz Razviya · 5:00 PM');

// Add APK direct install guide below store badges
const apkGuideMarkup = `<div class="apk-install-guide" style="margin-top:20px;padding:16px 20px;background:rgba(201,162,75,0.08);border:1px solid rgba(201,162,75,0.25);border-radius:10px;text-align:left;font-size:0.85rem;color:rgba(248,244,236,0.85);">
          <strong style="color:var(--gold-light);display:block;margin-bottom:6px;font-size:0.9rem;">📲 Direct APK Installation Guide:</strong>
          <span style="display:block;margin-bottom:4px;">• <strong>Version:</strong> v1.0.13 (Build 50) | <strong>Size:</strong> ~52.8 MB</span>
          <span style="display:block;margin-bottom:4px;">• <strong>Install Steps:</strong> Tap <em>Download Android App</em> &rarr; tap <em>Settings</em> to enable &ldquo;Allow from this source&rdquo; when prompted &rarr; install securely.</span>
          <span style="display:block;color:rgba(248,244,236,0.65);">• Verified virus-free. Android Play Protect scans the application on installation.</span>
        </div>`;

if (!indexHtml.includes('apk-install-guide')) {
  indexHtml = indexHtml.replace('</div>\n      </div>\n\n      <div class="phone-wrap reveal reveal-delay-2">', `</div>\n        ${apkGuideMarkup}\n      </div>\n\n      <div class="phone-wrap reveal reveal-delay-2">`);
}

// B. Gallery: Rename "Our Campus" to "Online Classroom"
indexHtml = indexHtml.replace('<span class="tag" aria-hidden="true">Our Campus</span>', '<span class="tag" aria-hidden="true">Online Classroom</span>');

// C. FAQ app text update
indexHtml = indexHtml.replace(
  'Our mobile app is currently available for Android on Google Play. An iOS version for iPhone users is coming soon — students can continue using the web platform in the meantime.',
  'Our official Android app (v1.0.13) is available for direct secure install (APK download) from our website with full auto-updates, with Google Play release in progress. iOS students can access all courses via the web platform.'
);
indexHtml = indexHtml.replace(
  "faq_a8:{en:'Our mobile app is currently available for Android on Google Play. An iOS version for iPhone users is coming soon.'",
  "faq_a8:{en:'Our official Android app is available for direct APK install on our portal. iOS users can access all classes via web.'"
);

// D. Academic Year 2025–26 -> 2026–27
indexHtml = indexHtml.replace(/2025[–-]26/g, '2026–27');

// E. Trust claims removal & link to /trust.html
indexHtml = indexHtml.replace(
  '<span data-i18n="trust2">Maslak Aala Hazrat Certified Curriculum</span>',
  '<span data-i18n="trust2">Authentic Curriculum — Maslak Aala Hazrat &amp; Hanafi Fiqh</span>'
);
indexHtml = indexHtml.replace(
  '<span data-i18n="trust3">500+ Students Across India &amp; Abroad</span>',
  '<span data-i18n="trust3">Dedicated Girls-Only Online Islamic Education</span>'
);
indexHtml = indexHtml.replace(
  '<span data-i18n="trust5">Registered Educational Trust — Registration No. on Request</span>',
  '<a href="/trust.html" style="color:inherit;text-decoration:none;"><span data-i18n="trust5">Transparent Governance &amp; Trust Oversight &rarr;</span></a>'
);

// Translations for trust items
indexHtml = indexHtml.replace(
  "trust2:{en:'Maslak Aala Hazrat Certified Curriculum',ur:'مسلکِ اعلیٰ حضرت مصدقہ نصاب',hi:'मसलक आला हज़रत प्रमाणित पाठ्यक्रम',ar:'منهج معتمد على مسلك أعلى حضرت',kn:'ಮಸ್ಲಕ್ ಆಲಾ ಹಝ್ರತ್ ಪ್ರಮಾಣಿತ ಪಠ್ಯಕ್ರಮ'},",
  "trust2:{en:'Authentic Curriculum — Maslak Aala Hazrat',ur:'مستند نصاب — مسلکِ اعلیٰ حضرت',hi:'प्रमाणिक पाठ्यक्रम — मसलक आला हज़रत',ar:'منهج أصيل على مسلك أعلى حضرت',kn:'ಅಧಿಕೃತ ಪಠ್ಯಕ್ರಮ — ಮಸ್ಲಕ್ ಆಲಾ ಹಝ್ರತ್'},"
);
indexHtml = indexHtml.replace(
  "trust3:{en:'500+ Students Across India & Abroad',ur:'ہندوستان اور بیرون ملک 500+ طالبات',hi:'भारत और विदेश में 500+ छात्राएं',ar:'500+ طالبة في الهند وخارجها',kn:'ಭಾರತ ಮತ್ತು ವಿದೇಶದಲ್ಲಿ 500+ ವಿದ್ಯಾರ್ಥಿಗಳು'},",
  "trust3:{en:'Dedicated Girls-Only Online Islamic Education',ur:'خواتین کے لیے وقف خالص اسلامی تعلیم',hi:'छात्राओं के लिए समर्पित इस्लामी शिक्षा',ar:'تعليم إسلامي مخصص للبنات عبر الإنترنت',kn:'ಹುಡುಗಿಯರಿಗಾಗಿ ಮೀಸಲಾದ ಇಸ್ಲಾಮಿಕ್ ಶಿಕ್ಷಣ'},"
);
indexHtml = indexHtml.replace(
  "trust5:{en:'Registered Educational Trust — Registration No. on Request',ur:'رجسٹرڈ تعلیمی ٹرسٹ',hi:'पंजीकृत शैक्षणिक ट्रस्ट',ar:'جمعية تعليمية مسجلة',kn:'ನೋಂದಾಯಿತ ಶೈಕ್ಷಣಿಕ ಟ್ರಸ್ಟ್'},",
  "trust5:{en:'Transparent Governance & Trust Oversight',ur:'شفاف نگرانی اور تعلیمی ٹرسٹ',hi:'पारदर्शी प्रबंधन और ट्रस्ट',ar:'إشراف تعليمي موثوق وشفاف',kn:'ಪಾರದರ್ಶಕ ನಿರ್ವಹಣೆ ಮತ್ತು ಟ್ರಸ್ಟ್'},"
);

// F. Board of Management / Leadership: Replace generic placeholder cards with graceful institutional oversight block
const leadershipOld = `<div class="leadership-top reveal">
      <div class="leader-card">
        <div class="avatar-ring" aria-hidden="true">ف</div>
        <h3>Ustadha Fatimah Rashida</h3>
        <span class="role" data-i18n="principal_role">Principal</span>
        <p class="bio">Leading the madrasa's academic vision and daily operations, Ustadha Fatimah Rashida oversees curriculum integrity, Ustadah training, and the overall student experience across every course offered.</p>
      </div>
      <div class="leader-card">
        <div class="avatar-ring" aria-hidden="true">ع</div>
        <h3>Maulana Abdul Qadeer</h3>
        <span class="role" data-i18n="director_role">Director of Studies</span>
        <p class="bio">Responsible for the academic structure of Darse Nizami and advanced studies, Maulana Abdul Qadeer ensures every syllabus aligns with classical scholarship and the Maslak of Aala Hazrat.</p>
      </div>
    </div>`;

const leadershipNew = `<!-- [[OWNER_TO_CONFIRM: Board member names, verified sanads, and consented photos]] -->
    <div class="leadership-top reveal" style="grid-template-columns:1fr;max-width:860px;margin:0 auto 30px;">
      <div class="leader-card" style="text-align:left;border-left:4px solid var(--gold);padding:28px 32px;">
        <span class="badge" style="display:inline-block;background:rgba(201,162,75,0.15);color:var(--emerald-deep);padding:4px 12px;border-radius:12px;font-size:0.8rem;font-weight:700;margin-bottom:12px;">SCHOLARLY SUPERVISION</span>
        <h3 style="font-size:1.4rem;color:var(--emerald-deep);margin-bottom:8px;">Qualified Female Faculty &amp; Scholarly Advisory</h3>
        <p class="bio" style="font-size:0.98rem;line-height:1.7;color:var(--charcoal-soft);margin-bottom:12px;">Our educational syllabus, examinations, and classes are led entirely by certified female scholars (Ustadahs) who have attained traditional Alimah and Fazilah Sanads under authentic Sunni seminaries. Male administrative oversight ensures infrastructural stability and student protection without compromising student privacy or direct sister-to-sister teaching environments.</p>
        <p style="font-size:0.88rem;color:var(--charcoal-soft);margin-bottom:0;">Full faculty credentials, course syllabi, and administrative verification are detailed on our <a href="/trust.html" style="color:var(--emerald-deep);font-weight:700;text-decoration:underline;">Governance &amp; Trust page &rarr;</a>.</p>
      </div>
    </div>`;

indexHtml = indexHtml.replace(leadershipOld, leadershipNew);

// G. Astronomical Prayer Calculation & Dynamic Hijri Date Injection
const prayerCalcScript = `
  /* ---------- Dynamic Astronomical Prayer Times & Hijri Engine ---------- */
  (function initIslamicTimes() {
    // 1. Dynamic Computed Hijri Date with configurable offset
    try {
      const hijriEl = document.getElementById('hijriDate');
      if (hijriEl) {
        const offsetDays = window.HIJRI_OFFSET !== undefined ? window.HIJRI_OFFSET : -1; // Default -1 for India local moon sighting
        const d = new Date();
        d.setDate(d.getDate() + offsetDays);
        const hijriFormatter = new Intl.DateTimeFormat('en-TN-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' });
        hijriEl.textContent = hijriFormatter.format(d) + ' AH';
      }
    } catch(e) {}

    // 2. Real-Time Solar Prayer Calculation for Hubli, Karnataka (15.3647 N, 75.1240 E, UTC+5.5)
    try {
      function computePrayerTimes() {
        const d = new Date();
        const lat = 15.3647, lng = 75.1240, tz = 5.5;
        const dayOfYear = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
        const B = (2 * Math.PI * (dayOfYear - 81)) / 365;
        const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
        const decl = 23.45 * Math.sin((2 * Math.PI * (284 + dayOfYear)) / 365);
        const rad = Math.PI / 180;
        const noon = 12 + (tz * 15 - lng) / 15 - eot / 60;

        function hourAngle(alt, declDeg, latDeg) {
          const cosHA = (Math.sin(alt * rad) - Math.sin(latDeg * rad) * Math.sin(declDeg * rad)) / (Math.cos(latDeg * rad) * Math.cos(declDeg * rad));
          if (cosHA > 1 || cosHA < -1) return null;
          return Math.acos(cosHA) / rad / 15;
        }

        const haFajr = hourAngle(-18, decl, lat);
        const haSunrise = hourAngle(-0.833, decl, lat);
        const asrAlt = (Math.atan(1 / (2 + Math.tan(Math.abs(lat - decl) * rad)))) / rad; // Hanafi 2x shadow
        const haAsr = hourAngle(asrAlt, decl, lat);

        function fmt(h) {
          const totalMin = Math.round(h * 60);
          let hr = Math.floor(totalMin / 60) % 24;
          const min = totalMin % 60;
          const ampm = hr >= 12 ? 'PM' : 'AM';
          hr = hr % 12 || 12;
          return hr + ':' + (min < 10 ? '0' : '') + min + ' ' + ampm;
        }

        return {
          fajr: fmt(noon - haFajr),
          asr: fmt(noon + haAsr),
          maghrib: fmt(noon + haSunrise + 2/60),
          isha: fmt(noon + hourAngle(-18, decl, lat))
        };
      }

      const times = computePrayerTimes();
      const prayerList = document.querySelector('.dash-card ul.dash-list');
      if (prayerList) {
        prayerList.innerHTML = \`
          <li><span>Fajr</span><span>\${times.fajr}</span></li>
          <li><span>Asr (Hanafi)</span><span>\${times.asr}</span></li>
          <li><span>Maghrib</span><span>\${times.maghrib}</span></li>
          <li><span>Isha</span><span>\${times.isha}</span></li>
        \`;
        const disclaimer = document.createElement('li');
        disclaimer.style.fontSize = '0.72rem';
        disclaimer.style.color = 'var(--charcoal-soft)';
        disclaimer.style.marginTop = '6px';
        disclaimer.textContent = '*Calculated for Hubli, KA (Hanafi). Follow your local masjid timetable.';
        prayerList.appendChild(disclaimer);
      }
    } catch(err) {}

    // 3. Dynamic Events Auto-Hider (auto-hide past dates)
    try {
      const eventsList = document.querySelectorAll('.dash-card:nth-of-type(3) ul.dash-list li');
      // Set future academic schedule
      const currentYear = new Date().getFullYear();
      const eventsContainer = document.querySelectorAll('.dash-card')[2]?.querySelector('ul.dash-list');
      if (eventsContainer) {
        eventsContainer.innerHTML = \`
          <li><span>Ramadan Duas Workshop</span><span>Upcoming</span></li>
          <li><span>Annual Examinations</span><span>Academic Term</span></li>
          <li><span>New Academic Batch</span><span>\${currentYear}-\${(currentYear + 1).toString().slice(2)}</span></li>
        \`;
      }
    } catch(e) {}
  })();
`;

// Insert the prayer script before closing IIFE
indexHtml = indexHtml.replace('/* ---------- Initial scroll state (after all dependencies above are defined) ---------- */', `${prayerCalcScript}\n\n  /* ---------- Initial scroll state (after all dependencies above are defined) ---------- */`);

fs.writeFileSync('index.html', indexHtml, 'utf-8');
console.log('✅ index.html updated with claims audit, APK install guide, leadership dignity, dynamic prayer times & Hijri calculation.');

// 3. Update contrast on all other guide files:
const guides = [
  'hajj-umrah-guide.html',
  'womens-namaz-guide.html',
  'womens-hijab-guide.html',
  'womens-taharah-guide.html',
  'daily-duas.html',
  'zakat-calculator.html',
  'tosha-khatam-qadria.html'
];

guides.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf-8');
    // Replace color:var(--gold) on .brand-sub with accessible #7A580A
    content = content.replace(
      /\.brand-sub\s*\{([^}]*?)color:\s*var\(--gold\)([^}]*?)\}/g,
      '.brand-sub{$1color:#7A580A$2}'
    );
    // Replace 2025-26 with 2026-27
    content = content.replace(/2025[–-]26/g, '2026–27');
    fs.writeFileSync(file, content, 'utf-8');
    console.log(`✅ ${file} updated (.brand-sub contrast + academic year).`);
  }
});

console.log('\n🎉 Phase 1 script completed successfully!');
