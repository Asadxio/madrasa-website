const { escapeHtml } = require('../templates/layout');
const { COURSE_SLUG_MAP, TEACHER_SLUG_MAP } = require('./course-guides');

function buildInfoPages(data) {
  const { site, courses, teachers, events, pagesMeta } = data;
  const waUrl = site.contact.whatsappUrl;
  const officialEmail = site.contact.email;
  const preview = process.env.PREVIEW === '1';
  const pages = [];

  const metaFor = p => {
    const found = pagesMeta.pages.find(x => x.path === p);
    if (!found) throw new Error(`Missing pagesMeta entry for ${p}`);
    return found;
  };

  const batchStartText = (site.batchStartDate && !/TODO/i.test(site.batchStartDate))
    ? escapeHtml(site.batchStartDate)
    : 'Announced upon admission consultation';

  // 1. /about/ (index: true — cleaned of all unverified claims; ZERO TODO in public build)
  const aboutMeta = metaFor('/about/');
  pages.push({
    path: '/about/',
    file: 'about/index.html',
    index: aboutMeta.index,
    lastUpdated: aboutMeta.lastUpdatedLabel,
    lastUpdatedIso: aboutMeta.lastUpdated,
    preview,
    title: 'About Madarsa Tus Salikat Lil Banat | Girls Madrasa',
    description: 'Learn about Madarsa Tus Salikat Lil Banat — girls-only online madrasa under Maslak Aala Hazrat & Hanafi Fiqh, 5+ years experience, 500+ students.',
    h1: 'About Madarsa Tus Salikat Lil Banat (مدرسة السالكات للبنات)',
    eyebrow: 'Institutional Identity • Online Girls Madrasa',
    heroSubtitle: site.tagline,
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'About', url: '/about/' }],
    bodyHtml: `
      <section class="content-card">
        <svg class="mslb-qalam-crest" viewBox="0 0 190 36" width="190" height="36" aria-hidden="true">
          <path class="mslb-qalam-path" d="M12,24 C42,6 68,30 95,16 C122,4 148,28 176,14"/>
          <polygon class="mslb-qalam-nib" points="175,14 184,9 181,19"/>
        </svg>
        <h2>Who We Are</h2>
        <p><strong>${escapeHtml(site.name)}</strong> (${escapeHtml(site.nameArabic)}) is an online Islamic educational institution exclusively for girls and women, headquartered at Bannarbas Road, Hubli, Karnataka, India. With <strong>5+ years of continuous online experience</strong> and a community of <strong>500+ students</strong> across India and abroad, classes run strictly in a private girls-only digital environment.</p>
        <p>Our curriculum adheres faithfully to <strong>${escapeHtml(site.affiliation)}</strong> across ${site.stats.coursesCount} courses taught by ${site.stats.facultyCount} female Ustadahs.</p>
        <div class="info-grid">
          <div class="info-box"><small>Doctrinal Identity</small><strong>${escapeHtml(site.affiliation)}</strong></div>
          <div class="info-box"><small>Experience &amp; Community</small><strong>5+ Years Online • 500+ Students</strong></div>
          <div class="info-box"><small>Administration Office</small><strong>Bannarbas Road, Hubli, Karnataka, India</strong></div>
          <div class="info-box"><small>Fee Policy</small><strong>${escapeHtml(site.policies.fees.nominalRange)} (Short Courses: ${escapeHtml(site.policies.fees.shortCourses)})</strong></div>
        </div>
      </section>

      <section class="content-card">
        <h2>Board of Management &amp; Leadership</h2>
        <div class="info-grid">
          <div class="info-box">
            <small>${escapeHtml(site.leadership.principal.role)}</small>
            <strong>${escapeHtml(site.leadership.principal.name)}</strong>
            <p style="font-size:0.88rem;margin:8px 0 0;">${escapeHtml(site.leadership.principal.bio)}</p>
          </div>
          <div class="info-box">
            <small>${escapeHtml(site.leadership.director.role)}</small>
            <strong>${escapeHtml(site.leadership.director.name)}</strong>
            <p style="font-size:0.88rem;margin:8px 0 0;">${escapeHtml(site.leadership.director.bio)}</p>
          </div>
        </div>
        <div class="related-links">
          <a href="/courses/">Explore All 12 Courses</a>
          <a href="/fees-and-timings/">Fees &amp; Timings</a>
          <a href="/admissions/">Admissions 2027</a>
          <a href="/contact/">Contact Administration</a>
        </div>
      </section>

      <section class="content-card" data-preview-only>
        <h2>Pending Administrative Verification (TODO-CONFIRM)</h2>
        <ul>
          <li><strong>Trust Registration ID:</strong> ${escapeHtml(site.registrationNo)} — official registration certificate awaiting publication.</li>
          <li><strong>Written Safeguarding &amp; Recording Policy:</strong> TODO-CONFIRM.</li>
        </ul>
      </section>`,
    faqs: [
      { q: 'Is Madarsa Tus Salikat Lil Banat exclusively for girls and women?', a: 'Yes. All classes and courses are designed exclusively for girls and women.' },
      { q: 'Which school of thought does the madrasa follow?', a: 'We follow Ahlus Sunnah wal Jama\'ah, Maslak Aala Hazrat, and Hanafi Fiqh.' },
      { q: 'Where is the madrasa administered from?', a: 'Administrative coordination operates from Bannarbas Road, Hubli, Karnataka, India (Mon–Sat, 10:00 AM–7:00 PM IST).' }
    ]
  });

  // 2. /ustadhas/ (index: false — noindex until owner supplies real bios)
  const teacherCards = teachers.map(t => {
    const slug = TEACHER_SLUG_MAP[t.id];
    const courseLinks = t.assignedCourses.map(cid => {
      const c = courses.find(x => x.id === cid);
      return c ? `<a href="/courses/${COURSE_SLUG_MAP[c.id]}/" style="display:inline-block;margin:2px 4px;padding:3px 10px;border-radius:12px;border:1px solid var(--border-gold);font-size:0.78rem;text-decoration:none;color:var(--emerald-deep);">${escapeHtml(c.fullName)}</a>` : '';
    }).join('');
    return `
      <article class="content-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
          <div>
            <small style="color:var(--gold-accessible);font-weight:700;">${escapeHtml(t.role)}</small>
            <h2 style="border:none;padding:0;margin:4px 0;"><a href="/ustadhas/${slug}/" style="color:var(--emerald-deep);text-decoration:none;">${escapeHtml(t.name)}</a></h2>
          </div>
          <a href="/ustadhas/${slug}/" class="btn-outline-dark" style="padding:6px 14px;font-size:0.82rem;">View Courses Taught &rarr;</a>
        </div>
        <p style="font-size:0.9rem;"><strong>Subjects:</strong> ${t.specializations.map(escapeHtml).join(' • ')}</p>
        <p data-preview-only style="font-size:0.86rem;color:var(--charcoal-soft);"><strong>Biography &amp; Qualifications:</strong> TODO-CONFIRM (pending owner-supplied profile).</p>
        <div style="margin-top:8px;">${courseLinks}</div>
      </article>`;
  }).join('');

  const uHubMeta = metaFor('/ustadhas/');
  pages.push({
    path: '/ustadhas/',
    file: 'ustadhas/index.html',
    index: uHubMeta.index,
    lastUpdated: uHubMeta.lastUpdatedLabel,
    lastUpdatedIso: uHubMeta.lastUpdated,
    preview,
    title: 'Faculty Directory (Ustadahs) | Madarsa Tus Salikat Lil Banat',
    description: 'Listed female Ustadahs and assigned courses at Madarsa Tus Salikat Lil Banat.',
    h1: 'Faculty Directory (Assigned Ustadahs)',
    eyebrow: 'Teaching Assignments',
    heroSubtitle: 'Listed faculty names, subjects, and assigned 2027 courses.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Ustadahs', url: '/ustadhas/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Course Assignments</h2>
        <p>The four female Ustadahs listed below teach our 12 official courses.</p>
        <p data-preview-only><em>Detailed biographies and verified certificates: TODO-CONFIRM (page remains noindex until real bios are supplied).</em></p>
      </section>
      ${teacherCards}`,
    faqs: [
      { q: 'Which female Ustadahs teach the listed courses?', a: 'Ustadha Salika Sumra Fatma, Ustadha Salika Firdous Banu, Ustadha Afnaz Razviya, and Ustadha Anjum Razviya.' }
    ]
  });

  // 2b. Individual Ustadha Profile Pages (4 pages — name, subjects, courses taught ONLY + noindex)
  teachers.forEach(t => {
    const slug = TEACHER_SLUG_MAP[t.id];
    const uPath = `/ustadhas/${slug}/`;
    const uMeta = metaFor(uPath);
    const assigned = courses.filter(c => t.assignedCourses.includes(c.id));
    const assignedRows = assigned.map(c => `<tr>
      <td><a href="/courses/${COURSE_SLUG_MAP[c.id]}/" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.fullName)}</a></td>
      <td>${escapeHtml(c.schedule)}</td>
      <td>${c.monthlyFee === 0 ? '100% Free' : `₹${c.monthlyFee}/mo`}</td>
    </tr>`).join('');

    const tBody = `
      <section class="content-card">
        <h2>Faculty Profile</h2>
        <div class="info-grid">
          <div class="info-box"><small>Name</small><strong>${escapeHtml(t.name)}</strong></div>
          <div class="info-box"><small>Role</small><strong>${escapeHtml(t.role)}</strong></div>
          <div class="info-box"><small>Subjects Taught</small><strong>${t.specializations.map(escapeHtml).join(', ')}</strong></div>
          <div class="info-box" data-preview-only><small>Bio &amp; Credentials</small><strong>TODO-CONFIRM (Pending real bio)</strong></div>
        </div>
      </section>

      <section class="content-card">
        <h2>Courses Taught by ${escapeHtml(t.name)}</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Course</th><th>Weekly Schedule (IST)</th><th>Monthly Fee</th></tr></thead>
            <tbody>${assignedRows}</tbody>
          </table>
        </div>
        <div class="related-links">
          <a href="/ustadhas/">All Ustadahs</a>
          <a href="/courses/">All 12 Courses</a>
          <a href="/admissions/">Admissions Inquiry</a>
        </div>
      </section>
    `;

    pages.push({
      path: uPath,
      file: `ustadhas/${slug}/index.html`,
      index: uMeta.index,
      lastUpdated: uMeta.lastUpdatedLabel,
      lastUpdatedIso: uMeta.lastUpdated,
      preview,
      title: `${t.name} | Assigned Courses & Subjects | MSLB`,
      description: `Courses and subjects taught by ${t.name} (${t.role}) at Madarsa Tus Salikat Lil Banat.`,
      h1: t.name,
      eyebrow: t.role,
      heroSubtitle: `Subjects: ${t.specializations.join(' • ')}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Ustadahs', url: '/ustadhas/' },
        { name: t.name, url: uPath }
      ],
      bodyHtml: tBody,
      faqs: [
        { q: `Which courses does ${t.name} teach?`, a: assigned.map(c => c.fullName).join('; ') + '.' }
      ],
      schemaExtras: [{
        '@type': 'Person',
        name: t.name,
        jobTitle: t.role,
        worksFor: { '@id': `${site.baseUrl}/#organization` }
      }]
    });
  });

  // 3. /admissions/ (index: true)
  const courseOpts = courses.map(c => {
    const fee = c.monthlyFee === 0 ? '100% FREE' : `₹${c.monthlyFee}/mo`;
    return `<option value="${escapeHtml(c.fullName)}">${escapeHtml(c.fullName)} — ${fee}</option>`;
  }).join('\n');

  const admMeta = metaFor('/admissions/');
  pages.push({
    path: '/admissions/',
    file: 'admissions/index.html',
    index: admMeta.index,
    lastUpdated: admMeta.lastUpdatedLabel,
    lastUpdatedIso: admMeta.lastUpdated,
    preview,
    title: 'Admissions 2027 | Girls Online Madrasa | MSLB',
    description: 'Admissions Open 2027 at Madarsa Tus Salikat Lil Banat. Apply online for Darse Nizami, Muballigha, Qirat, Madani Qaida or Free Short Courses via form.',
    h1: 'Admissions Open 2027 — Girls-Only Islamic Studies',
    eyebrow: 'Online Enrolment • 2027 Cycle',
    heroSubtitle: 'Simple online inquiry, trial classes before confirmation, and transparent fees.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Admissions', url: '/admissions/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Admission Steps (2027 Cycle)</h2>
        <p><strong>2027 Upcoming Batch:</strong> ${batchStartText} <span data-preview-only>(batchStartDate: TODO-CONFIRM)</span></p>
        <p><strong>Trial Policy:</strong> ${escapeHtml(site.policies.trial.description)}</p>
        <ol>
          <li><strong>Submit Inquiry Form or WhatsApp Message:</strong> Provide student name, age, WhatsApp number, and preferred course.</li>
          <li><strong>Administration Consultation:</strong> Our desk responds during office hours (Mon–Sat, 10:00 AM–7:00 PM IST) to discuss course placement, nominal fees (${escapeHtml(site.policies.fees.nominalRange)} or Free Short Courses), and scholarship fee waiver eligibility.</li>
          <li><strong>Placement Assessment &amp; Trial Class:</strong> Complete placement check where applicable and attend trial classes before finalizing enrollment.</li>
          <li><strong>Enrolment Confirmation:</strong> Confirmed students receive class access details directly from administration.</li>
        </ol>
      </section>

      <section class="content-card">
        <h2>Student vs Parent / Wali View &amp; Live Parda Simulator</h2>
        <div class="mslb-perspective-box">
          <div class="mslb-perspective-tabs" role="tablist" aria-label="Switch perspective">
            <button type="button" class="mslb-perspective-btn is-active" data-pane="parent" role="tab" aria-selected="true">Parent / Wali View</button>
            <button type="button" class="mslb-perspective-btn" data-pane="student" role="tab" aria-selected="false">Student View</button>
          </div>
          <div class="mslb-perspective-pane is-active" data-pane="parent">
            <strong>For Parents &amp; Guardians: Complete Parda &amp; Peace of Mind</strong>
            <ul class="mslb-perspective-list">
              <li>100% female Ustadahs and girls-only batches from day one.</li>
              <li>Student camera stays off — learning takes place through audio &amp; live Kitaab screen.</li>
              <li>Transparent nominal tuition (₹100–₹500/month) with confidential 100% deserving student fee waivers.</li>
            </ul>
          </div>
          <div class="mslb-perspective-pane" data-pane="student">
            <strong>For Students: Structured Learning Alongside School &amp; Home</strong>
            <ul class="mslb-perspective-list">
              <li>Clear progression from Rabiya (Level 1 of 5) up to Khamsa (Level 5 Sanad).</li>
              <li>Separate live IST timings for each course, friendly Urdu/Hindi/English explanation, and app support.</li>
              <li>Free demo trial class so you can experience teaching style before enrolling.</li>
            </ul>
          </div>
        </div>
        <div class="mslb-parda-sim is-shielded">
          <div class="mslb-parda-top">
            <div>
              <strong>Live "Parda Shield" Classroom Preview</strong><br>
              <small class="mslb-parda-status">Student Camera: Hardware-Off • Mic + Live Kitaab Screen Only</small>
            </div>
            <button type="button" class="mslb-parda-toggle" aria-pressed="true">🔒 Camera Locked (Parda Active)</button>
          </div>
          <div class="mslb-parda-stage">
            <div class="mslb-parda-kitaab">
              <strong>Live Ustadha Kitaab Screen</strong>
              <div style="opacity:0.86;margin-top:4px;">Audio Lesson + Shared Arabic/Urdu Text</div>
              <div class="mslb-parda-wave" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
            </div>
            <div class="mslb-parda-camtile">
              <small>Student Tile</small>
              <span style="font-size:0.74rem;opacity:0.75;">Video Inactive</span>
              <div class="mslb-parda-shutter">
                <strong>🔒 PARDA LOCK</strong>
                <small style="color:#E2C77F;font-size:0.72rem;">Camera Off • Audio Only</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="content-card" id="apply-form">
        <h2>2027 Online Admission Inquiry Form</h2>
        <p>Submit the form below or message <a href="${waUrl}" target="_blank" rel="noopener">WhatsApp ${escapeHtml(site.contact.phoneDisplay)}</a>.</p>
        <form name="admission-inquiry-page" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/admissions/?submitted=true" style="display:grid;gap:14px;">
          <input type="hidden" name="form-name" value="admission-inquiry-page">
          <p style="display:none"><label>Don't fill this out: <input name="bot-field"></label></p>
          <div class="info-grid" style="margin:0;">
            <div>
              <label for="admName" style="display:block;font-weight:600;margin-bottom:4px;">Student's Full Name *</label>
              <input id="admName" name="studentName" type="text" required style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;">
            </div>
            <div>
              <label for="admAge" style="display:block;font-weight:600;margin-bottom:4px;">Student's Age *</label>
              <input id="admAge" name="studentAge" type="number" min="4" max="80" required style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;">
            </div>
          </div>
          <div class="info-grid" style="margin:0;">
            <div>
              <label for="admWa" style="display:block;font-weight:600;margin-bottom:4px;">WhatsApp Number (with Country Code) *</label>
              <input id="admWa" name="whatsappNum" type="tel" required placeholder="+91 ..." style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;">
            </div>
            <div>
              <label for="admCourse" style="display:block;font-weight:600;margin-bottom:4px;">Preferred Course *</label>
              <select id="admCourse" name="courseSelect" required style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;">
                <option value="">Select a course</option>
                ${courseOpts}
              </select>
            </div>
          </div>
          <div>
            <label for="admCountry" style="display:block;font-weight:600;margin-bottom:4px;">City, Country &amp; Preferred Timing</label>
            <input id="admCountry" name="locationAndTiming" type="text" placeholder="City, Country &amp; Morning / Afternoon / Evening slot" style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;">
          </div>
          <div>
            <label for="admNotes" style="display:block;font-weight:600;margin-bottom:4px;">Questions or Previous Study (Optional)</label>
            <textarea id="admNotes" name="message" rows="3" style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;"></textarea>
          </div>
          <p style="font-size:0.82rem;color:var(--charcoal-soft);">We collect only the information needed to process admissions and respond to inquiries: name, age, contact number, and course preference.</p>
          <div><button type="submit" class="btn-gold" style="padding:12px 26px;font-size:0.95rem;">Submit 2027 Admission Inquiry</button></div>
        </form>
      </section>`,
    faqs: [
      { q: 'Are there age restrictions across courses?', a: 'Eligibility depends on the course selected — from beginner kids & adults in Madani Qaida to Level 1 of 5 (Rabiya) through Level 5 of 5 (Khamsa — Sanad).' },
      { q: 'Can students attend trial classes before finalizing enrollment?', a: 'Yes — attend trial classes before finalizing enrollment.' },
      { q: 'How do I contact admissions directly?', a: `Message WhatsApp ${site.contact.phoneDisplay} or email ${officialEmail}.` }
    ]
  });

  // 4. /fees-and-timings/ (index: true — per-course IST timetable ONLY + tzSelect converter)
  const timingRows = courses.map(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    const tSlug = TEACHER_SLUG_MAP[c.instructorId];
    const fee = c.monthlyFee === 0 ? '100% Free (₹0)' : `₹${c.monthlyFee}/mo (Adm: ₹${c.admissionFee})`;
    return `<tr>
      <td><a href="/courses/${slug}/" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.fullName)}</a></td>
      <td><a href="/ustadhas/${tSlug}/">${escapeHtml(c.instructorName)}</a></td>
      <td class="tt-schedule" data-schedule="${escapeHtml(c.schedule)}" data-ist="${escapeHtml(c.timeIST)}">${escapeHtml(c.schedule)}</td>
      <td>${fee}</td>
    </tr>`;
  }).join('');

  const feeMeta = metaFor('/fees-and-timings/');
  pages.push({
    path: '/fees-and-timings/',
    file: 'fees-and-timings/index.html',
    index: feeMeta.index,
    lastUpdated: feeMeta.lastUpdatedLabel,
    lastUpdatedIso: feeMeta.lastUpdated,
    preview,
    title: 'Course Fees & IST Class Timings (2027) | MSLB',
    description: 'View transparent monthly fees (₹100 to ₹500/month, Short Courses 100% Free) and live weekly IST class timings for all 12 girls-only Islamic courses.',
    h1: 'Fee Structure & Per-Course Class Timings (2027)',
    eyebrow: 'Official Per-Course Timetable & Tuition',
    heroSubtitle: 'Non-profit pricing (₹100–₹500/month), ₹100 one-time admission fee on paid courses, and 100% Free Short Courses.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Fees & Timings', url: '/fees-and-timings/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Tuition &amp; Fee Policy</h2>
        <p>${escapeHtml(site.policies.fees.feeStatement)}</p>
        <p><strong>Paid Courses Range:</strong> ${escapeHtml(site.policies.fees.nominalRange)} • <strong>One-Time Admission Fee:</strong> ${escapeHtml(site.policies.fees.admissionFee)} • <strong>Short Courses:</strong> ${escapeHtml(site.policies.fees.shortCourses)}</p>
      </section>

      <section class="content-card">
        <h2>Complete 2027 Per-Course Timetable &amp; Fee Table</h2>
        <div style="margin:12px 0 18px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <label for="tzSelect" style="font-weight:600;color:var(--emerald-deep);">View Timings in Your Timezone:</label>
          <select id="tzSelect" style="padding:8px 14px;border-radius:18px;border:1px solid var(--border-gold);background:var(--ivory);color:var(--emerald-deep);font-weight:600;">
            <option value="0" selected>India (IST — UTC+5:30)</option>
            <option value="-2.5">Saudi Arabia (AST — UTC+3:00)</option>
            <option value="-1.5">UAE (GST — UTC+4:00)</option>
            <option value="-5.5">United Kingdom (GMT — UTC+0:00)</option>
            <option value="-10.5">USA East Coast (EST — UTC-5:00)</option>
          </select>
        </div>
        <div class="mslb-astrolabe-card" aria-live="polite">
          <div class="mslb-astrolabe-dial" aria-hidden="true">
            <div class="mslb-astrolabe-hand"><div class="mslb-astrolabe-orb"></div></div>
            <span>DIAL</span>
          </div>
          <div style="flex:1;min-width:210px;">
            <strong style="display:block;font-size:0.88rem;margin-bottom:4px;">Islamic Timezone Astrolabe Sync</strong>
            <p class="mslb-astrolabe-text" style="margin:0;font-size:0.83rem;"></p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Course</th><th>Assigned Ustadha</th><th>Weekly Timing</th><th>Fee</th></tr></thead>
            <tbody>${timingRows}</tbody>
          </table>
        </div>
        <div class="related-links">
          <a href="/admissions/">Apply for Admission</a>
          <a href="/courses/">All 12 Courses</a>
          <a href="/faq/">Read FAQ</a>
        </div>
      </section>`,
    extraScript: `<script>
(function(){
  var sel = document.getElementById('tzSelect');
  if (!sel) return;
  function parseIst(str){
    var m = str.match(/(\\d{1,2}):(\\d{2})\\s*(AM|PM)/i);
    if (!m) return null;
    var h = parseInt(m[1], 10) % 12;
    if (m[3].toUpperCase() === 'PM') h += 12;
    return h + parseInt(m[2], 10) / 60;
  }
  function fmtDec(dec){
    var total = ((Math.round(dec * 60) % 1440) + 1440) % 1440;
    var hh = Math.floor(total / 60);
    var mm = total % 60;
    return String(hh % 12 || 12).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ' ' + (hh >= 12 ? 'PM' : 'AM');
  }
  sel.addEventListener('change', function(){
    var offset = parseFloat(this.value);
    var label = offset === 0 ? 'IST' : this.options[this.selectedIndex].text.split('(')[1].split('—')[0].trim();
    document.querySelectorAll('.tt-schedule').forEach(function(cell){
      var orig = cell.getAttribute('data-schedule');
      if (offset === 0) { cell.textContent = orig; return; }
      var ist = cell.getAttribute('data-ist');
      var dec = parseIst(ist);
      if (dec === null) return;
      var parts = orig.split('•');
      cell.textContent = parts[0].trim() + ' • ' + fmtDec(dec + offset) + ' ' + label;
    });
  });
})();
</script>`,
    faqs: [
      { q: 'What are the monthly course fees?', a: 'Urdu is ₹100/mo; Madani Qaida is ₹200/mo; Nazara & Muballigha are ₹300/mo; Arabic Grammar is ₹400/mo; Rabiya (Level 1), Ula (Level 2), Aidadiya (Level 3), Salisa (Level 4), Khamsa (Level 5 — Sanad) & Qirat Course are ₹500/mo; Short Courses are ₹0 (100% Free).' },
      { q: 'Is the ₹100 admission fee one-time?', a: 'Yes — ₹100 one-time admission fee applies to paid courses only; Short Courses have ₹0 admission fee.' },
      { q: 'Are scholarships or fee waivers offered?', a: 'Yes — 100% fee waivers for deserving students are available through our Sponsorship Fund and confirmed during consultation.' }
    ]
  });

  // 5. /faq/ (index: true — cleaned, merged Deeniyat decision applied, no TODO in public)
  const allFaqs = [
    { q: 'Is Madarsa Tus Salikat Lil Banat exclusively for girls and women?', a: 'Yes. Every class and course is exclusively for girls and women, from foundational Madani Qaida and Free Short Courses through Dars-e-Nizami (Level 1 to Level 5 Sanad).' },
    { q: 'Which school of thought does the madrasa follow?', a: 'We follow Ahlus Sunnah wal Jama\'ah, Maslak Aala Hazrat (Hanafi Fiqh).' },
    { q: 'How many levels make up the Dars-e-Nizami (Aalimah) curriculum?', a: 'Five levels: Rabiya — Level 1 of 5, Ula — Level 2 of 5, Aidadiya — Level 3 of 5, Salisa — Level 4 of 5, and Khamsa — Level 5 of 5 (Sanad).' },
    { q: 'What is the duration of the Muballigha Course?', a: '1 Year + 3 Months.' },
    { q: 'Where are Kids & Adult Deeniyat topics taught?', a: 'Foundational Kids & Adult Deeniyat topics are merged into our Madani Qaida and 100% Free Short Courses tracks.' },
    { q: 'What are the monthly fees and admission charge?', a: 'Monthly tuition ranges from ₹100 to ₹500 per month (plus ₹100 one-time admission fee for paid courses). Short Courses are 100% Free, and sponsorships are confirmed during consultation.' },
    { q: 'Can I attend trial classes before admission?', a: 'Yes — attend trial classes before finalizing enrollment.' },
    { q: 'Where is the Android app available?', a: `Our official Android app is available on the Google Play Store (${site.policies.app.playStoreUrl}), and direct Android APK v${site.policies.app.version} (Build ${site.policies.app.build}, ${site.policies.app.size}) is also available from our GitHub Releases page; iOS students can access classes through the web platform.` },
    { q: 'Is the Quiz certificate an official Aalimah Sanad?', a: 'No — the quiz certificate on /islamic-quiz.html is a watermarked demo preview only, not an official Sanad.' },
    { q: 'How do I contact the madrasa?', a: `Message WhatsApp ${site.contact.phoneDisplay} or email ${officialEmail} during office hours (Mon–Sat, 10:00 AM–7:00 PM IST).` }
  ];

  const faqMeta = metaFor('/faq/');
  pages.push({
    path: '/faq/',
    file: 'faq/index.html',
    index: faqMeta.index,
    lastUpdated: faqMeta.lastUpdatedLabel,
    lastUpdatedIso: faqMeta.lastUpdated,
    preview,
    title: 'Frequently Asked Questions (FAQ) | MSLB Madrasa',
    description: 'Get clear answers on girls-only online classes, Maslak Aala Hazrat curriculum, Level 1 to Level 5 Aalimah structure, ₹100-₹500 fees & Android APK app.',
    h1: 'Frequently Asked Questions — Admissions & Courses',
    eyebrow: 'Help Center • Factual Summary',
    heroSubtitle: 'Answers from our course catalog and institutional configuration.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'FAQ', url: '/faq/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Questions &amp; Answers</h2>
        <p>Below are verified answers from our course catalog. For any question not listed here, contact <a href="/contact/">admissions on WhatsApp (${escapeHtml(site.contact.phoneDisplay)})</a>.</p>
        <div class="related-links">
          <a href="/courses/">All 12 Courses</a>
          <a href="/fees-and-timings/">Fees &amp; Timings</a>
          <a href="/admissions/">Admissions Form</a>
        </div>
      </section>`,
    faqs: allFaqs
  });

  // 6. /contact/ (index: true — official email madrastussalikatlilbanat@gmail.com everywhere)
  const contactMeta = metaFor('/contact/');
  pages.push({
    path: '/contact/',
    file: 'contact/index.html',
    index: contactMeta.index,
    lastUpdated: contactMeta.lastUpdatedLabel,
    lastUpdatedIso: contactMeta.lastUpdated,
    preview,
    title: 'Contact Us | Madarsa Tus Salikat Lil Banat Hubli',
    description: `Contact Madarsa Tus Salikat Lil Banat Hubli office on WhatsApp +91 63669 19122 or ${officialEmail} (Mon–Sat, 10 AM–7 PM IST hours).`,
    h1: 'Contact Us — Hubli Administration & Official Channels',
    eyebrow: 'Mon–Sat, 10:00 AM – 7:00 PM IST',
    heroSubtitle: 'Official WhatsApp desk, email, Hubli address, and social channels.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Official Contact Details</h2>
        <div class="info-grid">
          <div class="info-box"><small>WhatsApp Admissions</small><strong><a href="${waUrl}" target="_blank" rel="noopener">${escapeHtml(site.contact.phoneDisplay)}</a></strong></div>
          <div class="info-box"><small>Official Email</small><strong><a href="mailto:${escapeHtml(officialEmail)}">${escapeHtml(officialEmail)}</a></strong></div>
          <div class="info-box"><small>Location</small><strong>Bannarbas Road, Hubli, Karnataka, India</strong></div>
          <div class="info-box"><small>Office Hours</small><strong>Mon – Sat, 10:00 AM – 7:00 PM IST</strong></div>
        </div>
        <h3>Official Channels</h3>
        <ul>
          <li><strong>YouTube:</strong> <a href="${site.contact.social.youtube}" target="_blank" rel="noopener">${escapeHtml(site.contact.social.youtubeHandle)}</a></li>
          <li><strong>Telegram:</strong> <a href="${site.contact.social.telegram}" target="_blank" rel="noopener">${escapeHtml(site.contact.social.telegramHandle)}</a></li>
          <li><strong>Instagram:</strong> <a href="${site.contact.social.instagram}" target="_blank" rel="noopener">${escapeHtml(site.contact.social.instagramHandle)}</a></li>
          <li><strong>WhatsApp Channel:</strong> <a href="${site.contact.social.whatsappChannel}" target="_blank" rel="noopener">Official Broadcast Channel</a></li>
        </ul>
      </section>

      <section class="content-card">
        <h2>Send a Direct Message</h2>
        <form name="contact-message-page" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/contact/?sent=true" style="display:grid;gap:12px;">
          <input type="hidden" name="form-name" value="contact-message-page">
          <p style="display:none"><label>Don't fill this out: <input name="bot-field"></label></p>
          <div class="info-grid" style="margin:0;">
            <div>
              <label for="cFullName" style="display:block;font-weight:600;margin-bottom:4px;">Your Name *</label>
              <input id="cFullName" name="name" type="text" required style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;">
            </div>
            <div>
              <label for="cEmailAddr" style="display:block;font-weight:600;margin-bottom:4px;">Email Address *</label>
              <input id="cEmailAddr" name="email" type="email" required style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;">
            </div>
          </div>
          <div>
            <label for="cSubj" style="display:block;font-weight:600;margin-bottom:4px;">Subject</label>
            <input id="cSubj" name="subject" type="text" style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;">
          </div>
          <div>
            <label for="cMsgTxt" style="display:block;font-weight:600;margin-bottom:4px;">Message *</label>
            <textarea id="cMsgTxt" name="message" rows="4" required style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;"></textarea>
          </div>
          <div><button type="submit" class="btn-gold" style="padding:12px 24px;">Send Message</button></div>
        </form>
      </section>`,
    faqs: [
      { q: 'What are the administration office hours?', a: 'Monday to Saturday, 10:00 AM – 7:00 PM IST.' },
      { q: 'Where can inquiries be sent?', a: `Messages may be sent on WhatsApp ${site.contact.phoneDisplay}, emailed to ${officialEmail}, or submitted via the contact form above.` }
    ]
  });

  // 7. /mobile-app/ (index: false -> noindex)
  const appMeta = metaFor('/mobile-app/');
  pages.push({
    path: '/mobile-app/',
    file: 'mobile-app/index.html',
    index: appMeta.index,
    lastUpdated: appMeta.lastUpdatedLabel,
    lastUpdatedIso: appMeta.lastUpdated,
    preview,
    title: 'Madarsa Mobile App (Google Play & Android APK) | MSLB',
    description: 'Download the official Madarsa Tus Salikat Lil Banat Android app on Google Play Store or via direct Android APK v1.0.13 (Build 50).',
    h1: 'Mobile App — Google Play & Android APK',
    eyebrow: `Google Play Live • Version ${site.policies.app.version} (Build ${site.policies.app.build})`,
    heroSubtitle: 'Official Android app available on Google Play Store, plus direct Android APK.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Mobile App', url: '/mobile-app/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Android Release Details</h2>
        <div class="info-grid">
          <div class="info-box"><small>Google Play</small><strong>Official Play Store Listing Live</strong></div>
          <div class="info-box"><small>Version</small><strong>v${site.policies.app.version} (Build ${site.policies.app.build})</strong></div>
          <div class="info-box"><small>APK File Size</small><strong>${site.policies.app.size}</strong></div>
          <div class="info-box"><small>Distribution</small><strong>${escapeHtml(site.policies.app.status)}</strong></div>
        </div>
        <p data-preview-only><strong>Google Play / SHA-256 / Ratings:</strong> Play Store: <a href="${escapeHtml(site.policies.app.playStoreUrl)}" target="_blank" rel="noopener">${escapeHtml(site.policies.app.playStoreUrl)}</a> | SHA-256: <code>${escapeHtml(site.policies.app.sha256)}</code></p>
        <div class="cta-actions" style="justify-content:flex-start;margin:16px 0;">
          <a href="${escapeHtml(site.policies.app.playStoreUrl)}" target="_blank" rel="noopener" class="btn-gold">Get it on Google Play</a>
          <a href="${site.policies.app.downloadUrl}" download class="btn-outline-dark">Direct APK (v${site.policies.app.version})</a>
          <a href="/admissions/" class="btn-outline-dark">Admissions Form</a>
        </div>
        <h3>Direct APK Install Note (Optional Fallback)</h3>
        <p>Most Android users can install directly from Google Play above. If using the direct GitHub Releases APK fallback, enable installation from unknown sources on Android and verify the official release path.</p>
      </section>`,
    faqs: [
      { q: 'How can I download the Android app?', a: 'Install directly from the official Google Play Store button above, or use the direct Android APK v1.0.13 download as a fallback.' }
    ]
  });

  // 8. /donate/ (index: false -> noindex)
  const donMeta = metaFor('/donate/');
  pages.push({
    path: '/donate/',
    file: 'donate/index.html',
    index: donMeta.index,
    lastUpdated: donMeta.lastUpdatedLabel,
    lastUpdatedIso: donMeta.lastUpdated,
    preview,
    title: 'Support Education & Sponsor a Student | Donate | MSLB',
    description: 'Coordinate donations or student sponsorships directly with Madarsa Tus Salikat Lil Banat administration.',
    h1: 'Support Education & Student Sponsorship',
    eyebrow: 'Donations • Administrative Coordination',
    heroSubtitle: 'Direct bank/administrative coordination — no automated card payments on this website.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Donate', url: '/donate/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Contribution Coordination</h2>
        <p>Donations are accepted via bank transfer or in coordination with our administration team and are directed toward the purpose specified at the time of giving (education support, student sponsorship, or general fund) wherever possible. Receipts are issued on request.</p>
        <p data-preview-only><strong>UPI VPA, Bank Account &amp; 80G / Registration Details:</strong> ${escapeHtml(site.registrationNo)} — TODO-CONFIRM.</p>
        <div class="cta-actions" style="justify-content:flex-start;margin:14px 0;">
          <a href="${waUrl}?text=${encodeURIComponent('Assalamu Alaikum, I would like to coordinate a donation or student sponsorship.')}" target="_blank" rel="noopener" class="btn-gold">Coordinate on WhatsApp</a>
          <a href="/donation-policy/" class="btn-outline-dark">Donation Policy</a>
        </div>
      </section>`,
    faqs: [
      { q: 'How are donations processed?', a: 'Donations are coordinated directly with our administration team via WhatsApp (+91 63669 19122); receipts are issued on request.' }
    ]
  });

  // 9. /vision-2030/ (index: false -> noindex)
  const milestoneCards = events.visionMilestones.map(m => `
    <div class="info-box">
      <small>${escapeHtml(m.phase)} · ${escapeHtml(m.period)} (${escapeHtml(m.status)})</small>
      <strong>${escapeHtml(m.title)}</strong>
      <p style="font-size:0.88rem;margin:8px 0 0;">${escapeHtml(m.description)}</p>
    </div>`).join('');

  const visMeta = metaFor('/vision-2030/');
  pages.push({
    path: '/vision-2030/',
    file: 'vision-2030/index.html',
    index: visMeta.index,
    lastUpdated: visMeta.lastUpdatedLabel,
    lastUpdatedIso: visMeta.lastUpdated,
    preview,
    title: 'Vision 2030 Planned Milestones | MSLB',
    description: 'Planned institutional milestones from our Vision 2030 roadmap.',
    h1: 'Vision 2030 — Planned Roadmap',
    eyebrow: 'Planned Milestones',
    heroSubtitle: 'Planned development stages for future campus, library, and scholarship goals.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Vision 2030', url: '/vision-2030/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Roadmap Milestones</h2>
        <p data-preview-only><em>Status indicators require owner confirmation (TODO-CONFIRM).</em></p>
        <div class="info-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));">${milestoneCards}</div>
      </section>`,
    faqs: [
      { q: 'Are Vision 2030 physical facilities currently operational?', a: 'No — current classes remain 100% online while physical facilities remain planned milestones.' }
    ]
  });

  // 10. /privacy-policy/ (index: false, close to index.html#privacy-policy, legal/owner review marked only in PREVIEW=1)
  const privMeta = metaFor('/privacy-policy/');
  pages.push({
    path: '/privacy-policy/',
    file: 'privacy-policy/index.html',
    index: privMeta.index,
    lastUpdated: privMeta.lastUpdatedLabel,
    lastUpdatedIso: privMeta.lastUpdated,
    preview,
    title: 'Privacy Policy | Madarsa Tus Salikat Lil Banat',
    description: 'Privacy policy matching the homepage Privacy Policy statement.',
    h1: 'Privacy Policy',
    eyebrow: 'Institutional Policies',
    heroSubtitle: 'Admissions & inquiry data privacy notice.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy-policy/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Privacy Statement</h2>
        <p>We collect only the information needed to process admissions and respond to inquiries: name, age, contact number, and course preference. This information is used solely by our administration team and is never sold or shared with third parties. WhatsApp messages are subject to WhatsApp's own privacy terms. You may request deletion of your data at any time by contacting us directly.</p>
        <p><strong>Contact:</strong> WhatsApp <a href="${waUrl}" target="_blank" rel="noopener">${escapeHtml(site.contact.phoneDisplay)}</a> • Email: <a href="mailto:${escapeHtml(officialEmail)}">${escapeHtml(officialEmail)}</a>.</p>
        <p data-preview-only><strong>Review Notice:</strong> TODO-CONFIRM — Legal and owner review pending before publishing as indexable.</p>
      </section>`,
    faqs: []
  });

  // 11. /terms/ (index: false, close to index.html#terms-of-service)
  const termsMeta = metaFor('/terms/');
  pages.push({
    path: '/terms/',
    file: 'terms/index.html',
    index: termsMeta.index,
    lastUpdated: termsMeta.lastUpdatedLabel,
    lastUpdatedIso: termsMeta.lastUpdated,
    preview,
    title: 'Terms of Service | Madarsa Tus Salikat Lil Banat',
    description: 'Terms of service matching the homepage Terms of Service statement.',
    h1: 'Terms of Service',
    eyebrow: 'Institutional Policies',
    heroSubtitle: 'Enrolment, schedule updates, and certificate terms.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Terms of Service', url: '/terms/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Terms of Service</h2>
        <p>Enrolment in any course is subject to administrative confirmation and successful completion of our placement assessment where applicable. Course schedules, Ustadahs, and fees may be updated between academic terms; students will always be notified in advance. Certificates are issued only upon satisfactory completion of course requirements as determined by the Board of Management.</p>
        <p data-preview-only><strong>Review Notice:</strong> TODO-CONFIRM — Legal and owner review pending before publishing as indexable.</p>
      </section>`,
    faqs: []
  });

  // 12. /donation-policy/ (index: false, close to index.html#donation-policy)
  const dpMeta = metaFor('/donation-policy/');
  pages.push({
    path: '/donation-policy/',
    file: 'donation-policy/index.html',
    index: dpMeta.index,
    lastUpdated: dpMeta.lastUpdatedLabel,
    lastUpdatedIso: dpMeta.lastUpdated,
    preview,
    title: 'Donation Policy | Madarsa Tus Salikat Lil Banat',
    description: 'Donation policy matching the homepage Donation Policy statement.',
    h1: 'Donation Policy',
    eyebrow: 'Institutional Policies',
    heroSubtitle: 'Direct donation coordination and receipt notice.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Donation Policy', url: '/donation-policy/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Donation Policy</h2>
        <p>Donations are accepted via bank transfer or in coordination with our administration team and are directed toward the purpose specified at the time of giving (education support, student sponsorship, or general fund) wherever possible. Receipts are issued on request. For recurring giving or large contributions, please contact us directly to arrange the most convenient method.</p>
        <p data-preview-only><strong>Review Notice:</strong> TODO-CONFIRM — Legal, 80G &amp; charity registration review pending.</p>
      </section>`,
    faqs: []
  });

  return pages;
}

module.exports = { buildInfoPages };
