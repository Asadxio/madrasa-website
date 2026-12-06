const { escapeHtml } = require('../templates/layout');

const COURSE_SLUG_MAP = {
  'rabiya': 'rabiya-alimah-foundation',
  'ula': 'ula-alimah-year-1',
  'aidadiya': 'aidadiya-alimah-year-2',
  'salisa': 'salisa-alimah-year-3',
  'khamsa': 'khamsa-alimah-year-4-sanad',
  'mubaligha': 'muballigha-course',
  'madani-qaida': 'madani-qaida',
  'nazara': 'nazara-quran',
  'qirat': 'qirat-tajweed-online-for-girls',
  'arabic-grammar': 'arabic-grammar-sarf-nahw',
  'urdu': 'urdu-course',
  'short-courses': 'free-short-courses'
};

const TEACHER_SLUG_MAP = {
  'ustadha-sumra': 'sumra-fatma',
  'ustadha-firdous': 'firdous-banu',
  'ustadha-afnaz': 'afnaz-razviya',
  'ustadha-anjum': 'anjum-razviya'
};

const COURSE_SEQUENCE = {
  'rabiya': { prev: null, next: { id: 'ula', label: 'Ula — Level 2 of 5' }, relatedGuides: ['/womens-namaz-guide.html', '/womens-taharah-guide.html', '/daily-duas.html'] },
  'ula': { prev: { id: 'rabiya', label: 'Rabiya — Level 1 of 5' }, next: { id: 'aidadiya', label: 'Aidadiya — Level 3 of 5' }, relatedGuides: ['/womens-hijab-guide.html', '/zakat-calculator.html', '/islamic-quiz.html'] },
  'aidadiya': { prev: { id: 'ula', label: 'Ula — Level 2 of 5' }, next: { id: 'salisa', label: 'Salisa — Level 4 of 5' }, relatedGuides: ['/womens-taharah-guide.html', '/womens-hijab-guide.html', '/hajj-umrah-guide.html'] },
  'salisa': { prev: { id: 'aidadiya', label: 'Aidadiya — Level 3 of 5' }, next: { id: 'khamsa', label: 'Khamsa — Level 5 of 5 (Sanad)' }, relatedGuides: ['/hajj-umrah-guide.html', '/womens-taharah-guide.html', '/zakat-calculator.html'] },
  'khamsa': { prev: { id: 'salisa', label: 'Salisa — Level 4 of 5' }, next: null, relatedGuides: ['/womens-namaz-guide.html', '/womens-hijab-guide.html', '/tosha-khatam-qadria.html'] },
  'mubaligha': { prev: null, next: null, relatedGuides: ['/womens-hijab-guide.html', '/womens-namaz-guide.html', '/hajj-umrah-guide.html'] },
  'madani-qaida': { prev: null, next: { id: 'nazara', label: 'Nazara (Quran Tilawat)' }, relatedGuides: ['/daily-duas.html', '/islamic-quiz.html', '/womens-namaz-guide.html'] },
  'nazara': { prev: { id: 'madani-qaida', label: 'Madani Qaida (Quran Fundamentals)' }, next: { id: 'qirat', label: 'Qirat Course (Tajweed wa Qirat)' }, relatedGuides: ['/daily-duas.html', '/womens-namaz-guide.html', '/tosha-khatam-qadria.html'] },
  'qirat': { prev: { id: 'nazara', label: 'Nazara (Quran Tilawat)' }, next: null, relatedGuides: ['/daily-duas.html', '/womens-namaz-guide.html', '/islamic-quiz.html'] },
  'arabic-grammar': { prev: null, next: { id: 'rabiya', label: 'Rabiya — Level 1 of 5' }, relatedGuides: ['/daily-duas.html', '/islamic-quiz.html', '/hajj-umrah-guide.html'] },
  'urdu': { prev: null, next: null, relatedGuides: ['/tosha-khatam-qadria.html', '/womens-namaz-guide.html', '/womens-hijab-guide.html'] },
  'short-courses': { prev: null, next: null, relatedGuides: ['/womens-namaz-guide.html', '/hajj-umrah-guide.html', '/daily-duas.html'] }
};

const KITAB_SHELF_HTML = `
      <div class="mslb-kitab-shelf-wrap" aria-label="Interactive Darse Nizami Level 1 to 5 Kitaab Shelf">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <strong style="font-size:0.95rem;">📚 Interactive Darse Nizami Kitaab Shelf (Levels 1–5)</strong>
          <small style="opacity:0.8;">Tap any spine to pull out that year's syllabus &amp; schedule</small>
        </div>
        <div class="mslb-kitab-shelf">
          <button type="button" class="mslb-kitab-spine is-open" data-level="1" aria-pressed="true"><small>Level 1 of 5</small><strong>Rabiya</strong></button>
          <button type="button" class="mslb-kitab-spine" data-level="2" aria-pressed="false"><small>Level 2 of 5</small><strong>Ula</strong></button>
          <button type="button" class="mslb-kitab-spine" data-level="3" aria-pressed="false"><small>Level 3 of 5</small><strong>Aidadiya</strong></button>
          <button type="button" class="mslb-kitab-spine" data-level="4" aria-pressed="false"><small>Level 4 of 5</small><strong>Salisa</strong></button>
          <button type="button" class="mslb-kitab-spine" data-level="5" aria-pressed="false"><small>Level 5 Sanad</small><strong>Khamsa</strong></button>
        </div>
        <div class="mslb-kitab-drawer" aria-live="polite"></div>
      </div>`;

const MAKHRAJ_LAB_HTML = `
      <section class="content-card">
        <h2>Interactive Tajweed Makhraj Sound Lab</h2>
        <p>Tap similar-sounding Arabic letters below to inspect the exact vocal articulation zone (<em>Makhraj</em>) taught during live Ustadha sessions.</p>
        <div class="mslb-makhraj-lab">
          <div class="mslb-makhraj-letters" role="group" aria-label="Select Arabic letter pair">
            <button type="button" class="mslb-makhraj-btn is-active" data-mk="qaf" aria-pressed="true">ق vs ک</button>
            <button type="button" class="mslb-makhraj-btn" data-mk="ha" aria-pressed="false">ح vs ہ</button>
            <button type="button" class="mslb-makhraj-btn" data-mk="ayn" aria-pressed="false">ع vs أ</button>
            <button type="button" class="mslb-makhraj-btn" data-mk="sad" aria-pressed="false">ص vs س</button>
            <button type="button" class="mslb-makhraj-btn" data-mk="dad" aria-pressed="false">ض vs د</button>
            <button type="button" class="mslb-makhraj-btn" data-mk="ba" aria-pressed="false">ب / م / و / ف</button>
          </div>
          <div class="mslb-makhraj-stage">
            <svg viewBox="0 0 160 120" width="160" height="120" role="img" aria-label="Diagram highlighting Throat, Tongue, and Lips articulation zones">
              <rect x="4" y="4" width="152" height="112" rx="12" fill="#FAF7F1" stroke="rgba(201,162,75,0.45)"/>
              <g id="mkZoneThroat" class="mslb-makhraj-zone">
                <ellipse cx="48" cy="84" rx="22" ry="18" fill="#0B3D2E" opacity="0.88"/>
                <text x="48" y="88" text-anchor="middle" fill="#FAF7F1" font-size="9" font-weight="700">Halq (Throat)</text>
              </g>
              <g id="mkZoneTongue" class="mslb-makhraj-zone is-lit">
                <path d="M52,58 Q88,36 116,56 Q96,74 52,70 Z" fill="#C9A24B" stroke="#082B20" stroke-width="1.2"/>
                <text x="84" y="57" text-anchor="middle" fill="#082B20" font-size="9" font-weight="700">Lisaan</text>
              </g>
              <g id="mkZoneLips" class="mslb-makhraj-zone">
                <ellipse cx="128" cy="56" rx="16" ry="22" fill="#145C44"/>
                <text x="128" y="59" text-anchor="middle" fill="#FAF7F1" font-size="9" font-weight="700">Lips</text>
              </g>
            </svg>
            <div>
              <small class="mslb-mk-region" style="color:#7A580A;font-weight:800;display:block;margin-bottom:4px;"></small>
              <strong class="mslb-mk-pair" style="font-size:1.25rem;display:block;margin-bottom:6px;"></strong>
              <p class="mslb-mk-tip" style="margin:0;font-size:0.9rem;"></p>
            </div>
          </div>
        </div>
      </section>`;

function buildAllCoursePages(rootDir, data) {
  const { site, courses, teachers, pagesMeta } = data;
  const pages = [];
  const preview = process.env.PREVIEW === '1';

  const metaFor = p => {
    const found = pagesMeta.pages.find(x => x.path === p);
    if (!found) throw new Error(`Missing pagesMeta entry for ${p}`);
    return found;
  };

  const batchStartText = (site.batchStartDate && !/TODO/i.test(site.batchStartDate))
    ? escapeHtml(site.batchStartDate)
    : 'Announced upon admission consultation';

  // 1. /courses/ (Index Page — index: true)
  const indexRows = courses.map(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    const tSlug = TEACHER_SLUG_MAP[c.instructorId];
    const fee = c.monthlyFee === 0 ? '<strong>100% FREE</strong>' : `₹${c.monthlyFee}/mo`;
    return `<tr>
      <td><a href="/courses/${slug}/" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.fullName)}</a><br><small>${escapeHtml(c.badge)}</small></td>
      <td>${escapeHtml(c.duration)}</td>
      <td><a href="/ustadhas/${tSlug}/" style="color:var(--emerald);">${escapeHtml(c.instructorName)}</a></td>
      <td>${escapeHtml(c.schedule)}</td>
      <td>${fee}</td>
    </tr>`;
  }).join('');

  const cardsHtml = courses.map(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    const feeStr = c.monthlyFee === 0 ? '100% FREE' : `₹${c.monthlyFee}/month`;
    return `<article class="info-box" style="background:var(--white);">
      <small>${escapeHtml(c.categoryLabel)} • ${escapeHtml(c.badge)}</small>
      <h3 style="margin:6px 0;"><a href="/courses/${slug}/" style="color:var(--emerald-deep);text-decoration:none;">${escapeHtml(c.fullName)}</a></h3>
      <p style="font-size:0.9rem;margin-bottom:8px;">${escapeHtml(c.description.en)}</p>
      <p style="font-size:0.84rem;color:var(--charcoal-soft);margin-bottom:10px;"><strong>Ustadha:</strong> ${escapeHtml(c.instructorName)} • <strong>Timing:</strong> ${escapeHtml(c.schedule)} • <strong>Fee:</strong> ${feeStr}</p>
      <a href="/courses/${slug}/" class="btn-outline-dark" style="padding:6px 14px;font-size:0.82rem;">Course Details &rarr;</a>
    </article>`;
  }).join('');

  const coursesFaqs = [
    { q: 'How many courses are offered at Madarsa Tus Salikat Lil Banat?', a: '12 official courses across Dars-e-Nizami (5 levels) & Muballigha, Qur\'an & Tajweed (Madani Qaida, Nazara, Qirat Course), Language & Grammar (Arabic Grammar, Urdu Course), and Free Short Courses.' },
    { q: 'What are the monthly course fees?', a: 'Nominal monthly fees range from ₹100 to ₹500 per month (plus ₹100 one-time admission fee for paid courses). Short Courses are 100% Free, and 100% fee waivers are available through our Sponsorship Fund.' },
    { q: 'Where are foundational Deeniyat topics covered?', a: 'Foundational Deeniyat topics for kids and adults are integrated into Madani Qaida and our 100% Free Short Courses.' }
  ];

  const coursesMeta = metaFor('/courses/');
  pages.push({
    path: '/courses/',
    file: 'courses/index.html',
    index: coursesMeta.index,
    lastUpdated: coursesMeta.lastUpdatedLabel,
    lastUpdatedIso: coursesMeta.lastUpdated,
    preview,
    title: 'Online Islamic Courses for Girls | 12 Programs | MSLB',
    description: 'Explore 12 girls-only online Islamic courses for 2027: Darse Nizami (Level 1 to Level 5 Sanad), Muballigha, Qirat, Tajweed, Madani Qaida & Urdu.',
    h1: '12 Official Online Islamic Courses for Girls & Women',
    eyebrow: '2027 Academic Catalog • Ahlus Sunnah wal Jama\'ah',
    heroSubtitle: 'Girls-only online courses under Maslak Aala Hazrat & Hanafi Fiqh — ₹100–₹500/month and 100% Free Short Courses.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Courses', url: '/courses/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Program Structure &amp; 2027 Admissions</h2>
        <p>${escapeHtml(site.name)} offers 12 courses taught exclusively for girls and women under <strong>${escapeHtml(site.affiliation)}</strong>, using the official descriptions, topics, schedules, and nominal fees listed on our website.</p>
        <p><strong>2027 Upcoming Batch:</strong> ${batchStartText} • <strong>Trial Policy:</strong> ${escapeHtml(site.policies.trial.description)} <span data-preview-only>[TODO-CONFIRM: exact batch start date in data/site.json]</span></p>
        <div class="info-box" style="margin:14px 0;">
          <small>Primary Scholarship Pathway</small>
          <strong><a href="/courses/aalimah-darse-nizami-online/" style="color:var(--emerald-deep);">Online Aalimah (Darse Nizami — Level 1 to Level 5 Sanad) &rarr;</a></strong>
        </div>
      </section>
      <section class="content-card">
        <h2>All 12 Courses</h2>
        ${KITAB_SHELF_HTML}
        <div class="info-grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));">${cardsHtml}</div>
      </section>
      <section class="content-card">
        <h2>Course Schedule &amp; Fee Comparison</h2>
        <p>${escapeHtml(site.policies.fees.feeStatement)}</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Course</th><th>Level / Duration</th><th>Assigned Ustadha</th><th>Weekly Timing (IST)</th><th>Fee</th></tr></thead>
            <tbody>${indexRows}</tbody>
          </table>
        </div>
        <div class="related-links">
          <a href="/fees-and-timings/">Fees &amp; Timings</a>
          <a href="/admissions/">Admissions 2027</a>
          <a href="/faq/">Admissions FAQ</a>
          <a href="/about/">About Madrasa</a>
        </div>
      </section>`,
    faqs: coursesFaqs,
    schemaExtras: [{
      '@type': 'Course',
      '@id': `${site.baseUrl}/courses/#catalog`,
      name: '12 Online Islamic Courses for Girls & Women',
      description: 'Structured girls-only Islamic courses including Darse Nizami (5 levels), Muballigha, Qirat, Tajweed, Nazara, Madani Qaida, Arabic Grammar, Urdu, and Free Short Courses.',
      provider: { '@id': `${site.baseUrl}/#organization` }
    }]
  });

  // 2. /courses/aalimah-darse-nizami-online/ (Indexable — strict Level 1 of 5..Level 5 of 5 (Sanad) + original keyTopics)
  const aalimahLevels = courses.filter(c => ['rabiya', 'ula', 'aidadiya', 'salisa', 'khamsa'].includes(c.id));
  const levelRows = aalimahLevels.map(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    return `<tr>
      <td><a href="/courses/${slug}/" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.fullName)}</a></td>
      <td>${escapeHtml(c.instructorName)}</td>
      <td>${escapeHtml(c.schedule)}</td>
      <td>₹${c.monthlyFee}/mo (Adm: ₹${c.admissionFee})</td>
    </tr>`;
  }).join('');

  const levelSummaries = aalimahLevels.map(c => `
    <h3>${escapeHtml(c.fullName)}</h3>
    <p>${escapeHtml(c.description.en)} <strong>Topics covered:</strong> ${c.keyTopics.map(escapeHtml).join('; ')}. <strong>Eligibility:</strong> ${escapeHtml(c.eligibility)}.</p>
  `).join('');

  const aalimahFaqs = [
    { q: 'How many levels make up the Online Aalimah (Dars-e-Nizami) curriculum?', a: 'Five levels: Rabiya — Level 1 of 5, Ula — Level 2 of 5, Aidadiya — Level 3 of 5, Salisa — Level 4 of 5, and Khamsa — Level 5 of 5 (Sanad).' },
    { q: 'Who teaches the 5 levels of Dars-e-Nizami?', a: 'Ustadha Salika Sumra Fatma teaches Levels 1 to 3 (Rabiya, Ula, Aidadiya) and Ustadha Salika Firdous Banu teaches Levels 4 and 5 (Salisa, Khamsa).' },
    { q: 'What is the tuition fee for the Aalimah course?', a: '₹500 per month plus a ₹100 one-time admission fee across all 5 levels; 100% fee waivers for deserving students are confirmed during consultation.' }
  ];

  const aalimahMeta = metaFor('/courses/aalimah-darse-nizami-online/');
  pages.push({
    path: '/courses/aalimah-darse-nizami-online/',
    file: 'courses/aalimah-darse-nizami-online/index.html',
    index: aalimahMeta.index,
    lastUpdated: aalimahMeta.lastUpdatedLabel,
    lastUpdatedIso: aalimahMeta.lastUpdated,
    preview,
    title: 'Online Aalimah Course (Dars-e-Nizami) | Girls | MSLB',
    description: 'Enroll in the 5-level Online Aalimah Darse Nizami course for girls under Maslak Aala Hazrat: Level 1 (Rabiya) to Level 5 (Khamsa Sanad), ₹500/mo.',
    h1: 'Online Aalimah Course (Dars-e-Nizami for Girls & Women)',
    eyebrow: '5-Level Aalimah Pathway • Maslak Aala Hazrat',
    heroSubtitle: 'Sequential study from Level 1 of 5 (Rabiya) through Level 5 of 5 (Khamsa — Sanad) for girls and women.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Courses', url: '/courses/' },
      { name: 'Online Aalimah (Dars-e-Nizami)', url: '/courses/aalimah-darse-nizami-online/' }
    ],
    bodyHtml: `
      <section class="content-card">
        <h2>5-Level Curriculum Overview</h2>
        <p>The Online Aalimah (Dars-e-Nizami) program at ${escapeHtml(site.name)} follows <strong>${escapeHtml(site.affiliation)}</strong> across five sequential levels: <strong>Rabiya — Level 1 of 5</strong>, <strong>Ula — Level 2 of 5</strong>, <strong>Aidadiya — Level 3 of 5</strong>, <strong>Salisa — Level 4 of 5</strong>, and <strong>Khamsa — Level 5 of 5 (Sanad)</strong>.</p>
        <div class="info-grid">
          <div class="info-box"><small>Structure</small><strong>5 Levels (Level 1 to Level 5 Sanad)</strong></div>
          <div class="info-box"><small>Monthly Fee</small><strong>₹500 / month (+ ₹100 Admission)</strong></div>
          <div class="info-box"><small>Class Format</small><strong>Live Online Interactive Classes</strong></div>
          <div class="info-box"><small>2027 Batch Entry</small><strong>${batchStartText}</strong></div>
        </div>
        <p data-preview-only><em>[TODO-CONFIRM: Confirm exact 2027 Darse Nizami batch start date and prescribed book list.]</em></p>
      </section>
      <section class="content-card">
        <h2>Level-by-Level Schedule &amp; Instructors</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Level</th><th>Assigned Instructor</th><th>Weekly Timing (IST)</th><th>Fee</th></tr></thead>
            <tbody>${levelRows}</tbody>
          </table>
        </div>
        ${KITAB_SHELF_HTML}
        ${levelSummaries}
        <div class="related-links">
          <a href="/admissions/">Apply Online</a>
          <a href="/fees-and-timings/">Fees &amp; Timings</a>
          <a href="/courses/">All 12 Courses</a>
        </div>
      </section>`,
    faqs: aalimahFaqs,
    schemaExtras: [{
      '@type': 'Course',
      '@id': `${site.baseUrl}/courses/aalimah-darse-nizami-online/#course`,
      name: 'Online Aalimah Course (Dars-e-Nizami — Level 1 to Level 5 Sanad)',
      description: 'Five-level online Aalimah curriculum for girls & women under Maslak Aala Hazrat & Hanafi Fiqh (Rabiya through Khamsa Sanad).',
      provider: { '@id': `${site.baseUrl}/#organization` },
      courseCode: 'ALM-L5',
      educationalCredentialAwarded: 'Sanad-e-Aalimah (Level 5 of 5)',
      offers: { '@type': 'Offer', price: '500', priceCurrency: 'INR', category: 'Paid' },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online' }
    }]
  });

  // 3. Individual 12 Course Pages — Original topics & descriptions ONLY from data/courses.json (restored from git 9be908c)
  courses.forEach(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    const tSlug = TEACHER_SLUG_MAP[c.instructorId];
    const teacher = teachers.find(t => t.id === c.instructorId);
    const seq = COURSE_SEQUENCE[c.id];
    const courseUrl = `/courses/${slug}/`;
    const pMeta = metaFor(courseUrl);

    const feeDisplay = c.monthlyFee === 0
      ? '100% Free (₹0 Tuition • ₹0 Admission)'
      : `₹${c.monthlyFee}/month (One-time admission fee: ₹${c.admissionFee})`;

    const topicRows = c.keyTopics.map(topic => `<li>${escapeHtml(topic)}</li>`).join('\n');

    const prevNextHtml = [
      seq.prev ? `<p><strong>Previous Level:</strong> <a href="/courses/${COURSE_SLUG_MAP[seq.prev.id]}/">${escapeHtml(seq.prev.label)}</a></p>` : '',
      seq.next ? `<p><strong>Next Level:</strong> <a href="/courses/${COURSE_SLUG_MAP[seq.next.id]}/">${escapeHtml(seq.next.label)}</a></p>` : ''
    ].filter(Boolean).join('\n');

    const guideLinksHtml = seq.relatedGuides.map(g => {
      const label = g.replace('/', '').replace('.html', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      return `<a href="${g}">${escapeHtml(label)}</a>`;
    }).join('');

    const courseFaqs = [
      { q: `What is covered in ${c.fullName}?`, a: c.keyTopics.join('; ') + '.' },
      { q: `Who is the instructor and what is the weekly timing for ${c.name}?`, a: `${c.instructorName} teaches ${c.name} at ${c.schedule}.` },
      { q: `What are the eligibility requirements and tuition fee for ${c.name}?`, a: `Eligibility: ${c.eligibility}. Fee: ${feeDisplay}.` }
    ];

    const bodyHtml = `
      <section class="content-card">
        <h2>${escapeHtml(c.fullName)} — Overview</h2>
        <p>${escapeHtml(c.description.en)}</p>
        <div class="info-grid">
          <div class="info-box"><small>Program</small><strong>${escapeHtml(c.program)}</strong></div>
          <div class="info-box"><small>Duration / Level</small><strong>${escapeHtml(c.duration)}</strong></div>
          <div class="info-box"><small>Schedule &amp; Timing</small><strong>${escapeHtml(c.schedule)}</strong></div>
          <div class="info-box"><small>Monthly Tuition</small><strong>${escapeHtml(feeDisplay)}</strong></div>
        </div>
      </section>

      <section class="content-card">
        <h2>Course Topics &amp; Highlights (${escapeHtml(c.name)})</h2>
        <ul>
          ${topicRows}
        </ul>
        <p data-preview-only><em>[TODO-CONFIRM: Confirm granular textbook list and session length.]</em></p>
      </section>
      ${c.id === 'qirat' ? MAKHRAJ_LAB_HTML : ''}

      <section class="content-card">
        <h2>Prerequisites, Timings &amp; Enrolment Details</h2>
        <p><strong>Eligibility / Prerequisites:</strong> ${escapeHtml(c.eligibility)}.</p>
        <p><strong>Class Format:</strong> Live online girls-only sessions held at <strong>${escapeHtml(c.schedule)}</strong> under <strong>${escapeHtml(c.instructorName)}</strong>.</p>
        <p><strong>Fee Policy:</strong> ${escapeHtml(site.policies.fees.feeStatement)} <span data-preview-only>[TODO-CONFIRM: batch start date &amp; textbook edition list]</span></p>
        ${prevNextHtml}
      </section>

      <section class="content-card">
        <h2>Assigned Ustadha &amp; Direct Application</h2>
        <p><strong>Instructor:</strong> <a href="/ustadhas/${tSlug}/">${escapeHtml(c.instructorName)}</a> (${teacher ? escapeHtml(teacher.role) : 'Instructor'}). <strong>Subjects:</strong> ${teacher ? teacher.specializations.map(escapeHtml).join(', ') : ''}.</p>
        <p>${escapeHtml(site.policies.trial.description)}</p>
        <div class="cta-actions" style="justify-content:flex-start;margin:14px 0;">
          <a href="${site.contact.whatsappUrl}?text=${encodeURIComponent(c.whatsappText)}" target="_blank" rel="noopener" class="btn-gold">Inquire on WhatsApp</a>
          <a href="/admissions/" class="btn-outline-dark">Admissions Form</a>
          <a href="/fees-and-timings/" class="btn-outline-dark">All Fees &amp; Timings</a>
        </div>
        <h3>Related Guides &amp; Pages</h3>
        <div class="related-links">
          <a href="/courses/">All 12 Courses</a>
          ${guideLinksHtml}
        </div>
      </section>
    `;

    const hasConfirmedStart = site.batchStartDate && !/TODO/i.test(site.batchStartDate);
    const courseSchema = {
      '@type': 'Course',
      '@id': `${site.baseUrl}${courseUrl}#course`,
      name: c.fullName,
      description: c.description.en,
      provider: { '@id': `${site.baseUrl}/#organization` },
      courseCode: `MSLB-${c.id.toUpperCase()}`,
      educationalCredentialAwarded: c.badge,
      offers: {
        '@type': 'Offer',
        price: String(c.monthlyFee),
        priceCurrency: 'INR',
        category: c.monthlyFee === 0 ? 'Free' : 'Paid'
      },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'Online',
        ...(hasConfirmedStart ? { startDate: site.batchStartDate } : {}),
        instructor: {
          '@type': 'Person',
          name: c.instructorName
        }
      }
    };

    const customTitles = {
      'qirat': 'Qirat & Tajweed Online Course for Girls | MSLB',
      'mubaligha': 'Muballigha Course Online (Dawat wa Tableegh) | MSLB'
    };
    const customDescs = {
      'qirat': 'Learn Qirat and Tajweed online for girls with Ustadha Afnaz Razviya. Master Makharij, Madd, Ghunnah, Ikhfa and Tarteel. ₹500/month, daily 8 AM IST.',
      'mubaligha': 'Join the 1-year 3-month online Muballigha course with Ustadha Salika Sumra Fatma. Learn Bayan delivery, daily Fiqh, Akhlaq and Tarbiyat. ₹300/month.'
    };
    const pTitle = customTitles[c.id] || `${c.fullName} — Online Course | MSLB`.slice(0, 60);
    const baseDesc = `${c.fullName}: Study under ${c.instructorName} (${c.schedule}) for girls & women at Madarsa Tus Salikat Lil Banat. Fee: ${c.monthlyFee === 0 ? 'Free' : `₹${c.monthlyFee}/mo`}.`;
    const pDesc = customDescs[c.id] || (baseDesc.length >= 140 && baseDesc.length <= 160 ? baseDesc : baseDesc.slice(0, 157) + '...');

    pages.push({
      path: courseUrl,
      file: `courses/${slug}/index.html`,
      index: pMeta.index,
      lastUpdated: pMeta.lastUpdatedLabel,
      lastUpdatedIso: pMeta.lastUpdated,
      preview,
      title: pTitle,
      description: pDesc,
      h1: c.fullName,
      eyebrow: `${c.categoryLabel} • ${c.program}`,
      heroSubtitle: `${c.duration} • ${c.schedule} • ${feeDisplay}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Courses', url: '/courses/' },
        { name: c.name, url: courseUrl }
      ],
      bodyHtml,
      faqs: courseFaqs,
      schemaExtras: [courseSchema]
    });
  });

  return pages;
}

module.exports = {
  COURSE_SLUG_MAP,
  TEACHER_SLUG_MAP,
  buildAllCoursePages
};
