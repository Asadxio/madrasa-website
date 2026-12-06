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

// Distinct per-course metadata derived strictly from data/courses.json + factual sequence links.
// Any granular detail not supplied in data/*.json (session length, textbook list, recording rules) is marked TODO-CONFIRM.
const COURSE_PROGRESSION = {
  'rabiya': {
    prevCourse: null,
    nextCourse: { id: 'ula', label: 'Ula (Alimah Year 1 — Year 2 of 5)' },
    classFormat: 'Live online female-only sessions scheduled Mon to Thu at 10:00 AM IST (Morning Batch window: 7:30 AM – 11:45 AM IST). Exact class duration per session & recording retention policy: TODO-CONFIRM.',
    relatedGuides: ['/womens-namaz-guide.html', '/womens-taharah-guide.html', '/daily-duas.html'],
    faqs: [
      { q: 'Who is eligible to apply for Rabiya (Alimah Foundation)?', a: 'Girls & Women (Beginner Alimah candidates, min age 10+) starting the 5-level Darse Nizami curriculum.' },
      { q: 'What topics are listed in the Rabiya syllabus?', a: 'Fundamental Islamic beliefs (Aqeedah Ahlus Sunnah), daily Fiqh rules (Taharah, Wudu, Ghusl & Salah), Islamic manners & Sunnah etiquette, and memorization of essential daily Masnoon Duas.' },
      { q: 'What is the timing and fee for Rabiya?', a: 'Mon to Thu at 10:00 AM IST with Ustadha Salika Sumra Fatma. Monthly fee is ₹500/month plus a ₹100 one-time admission fee (scholarships confirmed during consultation).' }
    ]
  },
  'ula': {
    prevCourse: { id: 'rabiya', label: 'Rabiya (Alimah Foundation — Year 1 of 5)' },
    nextCourse: { id: 'aidadiya', label: 'Aidadiya (Alimah Year 2 — Year 3 of 5)' },
    classFormat: 'Live online female-only classes scheduled Mon to Thu at 11:00 AM IST inside the Morning Batch window (7:30 AM – 11:45 AM IST). Detailed book list & class duration: TODO-CONFIRM.',
    relatedGuides: ['/womens-hijab-guide.html', '/zakat-calculator.html', '/islamic-quiz.html'],
    faqs: [
      { q: 'What are the prerequisites to enter Ula (Alimah Year 1)?', a: 'Graduates of Rabiya or students with equivalent foundational knowledge (verified via placement consultation).' },
      { q: 'Which core subjects distinguish Ula from Rabiya?', a: 'Ula moves into Structured Islamic Jurisprudence (Fiqh basics), Arabic grammatical basics (Ibtidai Sarf-o-Nahw), Prophetic biographies (Seerat-un-Nabi ﷺ), and moral discipline.' },
      { q: 'When are Ula classes held and what is the tuition fee?', a: 'Mon to Thu at 11:00 AM IST led by Ustadha Salika Sumra Fatma. Monthly tuition is ₹500/month with a ₹100 one-time admission fee.' }
    ]
  },
  'aidadiya': {
    prevCourse: { id: 'ula', label: 'Ula (Alimah Year 1 — Year 2 of 5)' },
    nextCourse: { id: 'salisa', label: 'Salisa (Alimah Year 3 — Year 4 of 5)' },
    classFormat: 'Five live online sessions weekly scheduled Mon to Fri at 02:00 PM IST inside the Midday & Afternoon Batch window (12:00 PM – 3:00 PM IST), designed for homemakers and afternoon learners. Exact textbook editions & assessment format: TODO-CONFIRM.',
    relatedGuides: ['/womens-taharah-guide.html', '/womens-hijab-guide.html', '/hajj-umrah-guide.html'],
    faqs: [
      { q: 'What prerequisite is needed to join Aidadiya (Alimah Year 2)?', a: 'Students who completed Ula or tested proficient in foundational Islamic sciences during admission assessment.' },
      { q: 'What subjects are covered in Aidadiya?', a: 'Quranic translation and contextual vocabulary, selected Hadith studies with classical commentary, intermediate Hanafi Fiqh foundations, and strengthening religious Arabic comprehension.' },
      { q: 'How do Aidadiya timings differ from Ula?', a: 'Aidadiya meets 5 days a week (Mon to Fri) in the afternoon slot at 02:00 PM IST under Ustadha Salika Sumra Fatma (₹500/month + ₹100 admission).' }
    ]
  },
  'salisa': {
    prevCourse: { id: 'aidadiya', label: 'Aidadiya (Alimah Year 2 — Year 3 of 5)' },
    nextCourse: { id: 'khamsa', label: 'Khamsa — Level 5 of 5 (Sanad)' },
    classFormat: 'Live online sessions scheduled Mon to Fri at 03:30 PM IST in the Late Afternoon & Evening Batch (3:30 PM – 6:00 PM IST) led by Ustadha Salika Firdous Banu. Complete edition details & exam schedule: TODO-CONFIRM.',
    relatedGuides: ['/hajj-umrah-guide.html', '/womens-taharah-guide.html', '/zakat-calculator.html'],
    faqs: [
      { q: 'Who instructs Salisa (Alimah Year 3)?', a: 'Senior Academic Instructor Ustadha Salika Firdous Banu teaches Salisa Mon to Fri at 03:30 PM IST.' },
      { q: 'Which primary intermediate subjects belong to Salisa?', a: 'Intermediate Hanafi Jurisprudence (Mukhtasar al-Qudoori), Usul al-Fiqh and legal maxims, in-depth thematic Hadith studies, and scholarly methodology.' },
      { q: 'What is the prerequisite and fee for Salisa?', a: 'Open to advanced Alimah candidates who completed Aidadiya. Tuition is ₹500/month plus ₹100 one-time admission fee.' }
    ]
  },
  'khamsa': {
    prevCourse: { id: 'salisa', label: 'Salisa (Alimah Year 3 — Year 4 of 5)' },
    nextCourse: null,
    classFormat: 'Live online senior graduation classes Mon to Fri at 04:30 PM IST in the Late Afternoon & Evening Batch (3:30 PM – 6:00 PM IST) under Ustadha Salika Firdous Banu. Final examination format & Sanad issuance criteria: TODO-CONFIRM.',
    relatedGuides: ['/womens-namaz-guide.html', '/womens-hijab-guide.html', '/tosha-khatam-qadria.html'],
    faqs: [
      { q: 'What does "Khamsa — Level 5 of 5 (Sanad)" signify?', a: 'Khamsa is the final Level 5 of 5 graduation stage of our Darse Nizami (Alimah) curriculum, culminating in qualification for the Aalimah Sanad.' },
      { q: 'Which advanced subjects are studied in Khamsa?', a: 'Advanced Tafseer-ul-Qur\'an (Jalalayn & classical exegesis), Sahih Hadith studies with chain validation principles, comparative Hanafi Fiqh on contemporary issues, and comprehensive examination leading to the Alimah Sanad.' },
      { q: 'When are Khamsa classes scheduled?', a: 'Mon to Fri at 04:30 PM IST with Ustadha Salika Firdous Banu. Monthly fee is ₹500/month (₹100 admission fee for direct entrants).' }
    ]
  },
  'mubaligha': {
    prevCourse: null,
    nextCourse: null,
    classFormat: 'Live online sessions Tue to Sat at 09:00 AM IST inside the Morning Batch (7:30 AM – 11:45 AM IST) over a 1 Year + 3 Months (15-month) track with Ustadha Salika Sumra Fatma. Practicum & certificate criteria: TODO-CONFIRM.',
    relatedGuides: ['/womens-hijab-guide.html', '/womens-namaz-guide.html', '/hajj-umrah-guide.html'],
    faqs: [
      { q: 'How long is the Muballigha Course?', a: 'The Muballigha (Dawat wa Tableegh) Certificate Program runs for 1 Year + 3 Months (15 Months Dedicated Track).' },
      { q: 'Who is eligible and what does it cover?', a: 'Designed for sisters wanting to become confident Islamic speakers and family/community guides — covering female Islamic speech (Bayan), essential domestic rulings, Akhlaq & Sunnah manners, and community guidance.' },
      { q: 'What is the schedule and fee for Muballigha?', a: 'Tue to Sat at 09:00 AM IST with Ustadha Salika Sumra Fatma. Monthly tuition is ₹300/month plus a ₹100 one-time admission fee.' }
    ]
  },
  'madani-qaida': {
    prevCourse: null,
    nextCourse: { id: 'nazara', label: 'Nazara (Full Quran Recitation)' },
    classFormat: 'Live online beginner classes Mon to Fri at 07:30 AM IST inside the Morning Batch (7:30 AM – 11:45 AM IST) taught by Ustadha Afnaz Razviya. Class size & audio feedback format: TODO-CONFIRM.',
    relatedGuides: ['/daily-duas.html', '/islamic-quiz.html', '/womens-namaz-guide.html'],
    faqs: [
      { q: 'Who can join the Madani Qaida course?', a: 'Beginner sisters and girls starting from zero Arabic reading.' },
      { q: 'How long does Madani Qaida take?', a: 'Typically 3 to 6 Months (self-paced progression depending on student mastery).' },
      { q: 'What is the fee and class time?', a: 'Mon to Fri at 07:30 AM IST with Ustadha Afnaz Razviya at ₹200/month plus ₹100 one-time admission fee.' }
    ]
  },
  'nazara': {
    prevCourse: { id: 'madani-qaida', label: 'Madani Qaida (Quran Fundamentals)' },
    nextCourse: { id: 'qirat', label: 'Qirat Course (Advanced Tajweed wa Qirat)' },
    classFormat: 'Live online recitation classes Mon to Fri at 08:30 AM IST inside the Morning Batch (7:30 AM – 11:45 AM IST) led by Ustadha Afnaz Razviya. Daily reading quota & recording retention: TODO-CONFIRM.',
    relatedGuides: ['/daily-duas.html', '/womens-namaz-guide.html', '/tosha-khatam-qadria.html'],
    faqs: [
      { q: 'What prerequisite is expected before joining Nazara?', a: 'Students who completed Madani Qaida or already recognize joined Arabic script and wish to recite the complete Quran with Tajweed.' },
      { q: 'What topics are focused on in Nazara?', a: 'One-on-one guided recitation of all 30 Paras, correction of Tajweed errors (Lahn Jali & Khafi), stopping signs (Rumuz-ul-Awqaf), and breath modulation.' },
      { q: 'What is the timing and fee for Nazara?', a: 'Ongoing / ~1 Year track meeting Mon to Fri at 08:30 AM IST with Ustadha Afnaz Razviya at ₹300/month (₹100 admission fee).' }
    ]
  },
  'qirat': {
    prevCourse: { id: 'nazara', label: 'Nazara (Full Quran Recitation)' },
    nextCourse: null,
    classFormat: 'Daily live online sessions at 08:00 AM IST (Morning Batch slot, with evening review noted in course schedule) taught by Ustadha Afnaz Razviya over 6 Months. Audio assessment rubric & certificate criteria: TODO-CONFIRM.',
    relatedGuides: ['/daily-duas.html', '/womens-namaz-guide.html', '/islamic-quiz.html'],
    faqs: [
      { q: 'How does Qirat differ from Nazara?', a: 'Nazara focuses on completing fluent 30-Para recitation, whereas Qirat is a focused 6-month Advanced Tajweed & Qirat certificate track emphasizing theoretical/applied Tajweed rules, Tarteel, rhythmic cadence, and audio evaluation.' },
      { q: 'Who teaches the Qirat & Tajweed course?', a: 'Ustadha Afnaz Razviya (Head of Quranic Studies — Tajweed & Qirat).' },
      { q: 'What is the schedule and tuition for Qirat?', a: 'Daily schedule anchored at 08:00 AM IST for 6 Months. Monthly fee is ₹500/month plus ₹100 one-time admission fee.' }
    ]
  },
  'arabic-grammar': {
    prevCourse: null,
    nextCourse: { id: 'rabiya', label: 'Rabiya / Darse Nizami Track' },
    classFormat: 'Live online grammar sessions Mon to Thu at 01:00 PM IST in the Midday & Afternoon Batch (12:00 PM – 3:00 PM IST) taught by Ustadha Anjum Razviya. Textbook titles & exercise format: TODO-CONFIRM.',
    relatedGuides: ['/daily-duas.html', '/islamic-quiz.html', '/hajj-umrah-guide.html'],
    faqs: [
      { q: 'What is taught in the Arabic Grammar (Sarf-o-Nahw) course?', a: 'Arabic verb conjugations and morphology (Ilm-us-Sarf), sentence construction and cases (Ilm-un-Nahw), Quranic grammatical analysis (I\'rab al-Qur\'an), and reading comprehension of classical Arabic texts.' },
      { q: 'How long is the course and when does it meet?', a: '6 Months to 1 Year, meeting Mon to Thu at 01:00 PM IST with Ustadha Anjum Razviya.' },
      { q: 'What is the monthly fee?', a: '₹400/month plus ₹100 one-time admission fee (fee waivers confirmed during consultation).' }
    ]
  },
  'urdu': {
    prevCourse: null,
    nextCourse: null,
    classFormat: 'Live online classes Mon to Wed at 12:00 PM IST in the Midday & Afternoon Batch (12:00 PM – 3:00 PM IST) taught by Ustadha Anjum Razviya. Workbook details & assessment schedule: TODO-CONFIRM.',
    relatedGuides: ['/tosha-khatam-qadria.html', '/womens-namaz-guide.html', '/womens-hijab-guide.html'],
    faqs: [
      { q: 'Who is the Urdu Course designed for?', a: 'Sisters wanting to read, write, and understand Urdu Islamic books, including classical Sunni works.' },
      { q: 'What topics are covered in the Urdu Course?', a: 'Urdu alphabets, handwriting and orthography, sentence composition and reading comprehension, reading Sunni Islamic literature, and communicative expression.' },
      { q: 'What is the duration, timing, and fee?', a: '3 to 6 Months, Mon to Wed at 12:00 PM IST with Ustadha Anjum Razviya for ₹100/month (₹100 one-time admission fee).' }
    ]
  },
  'short-courses': {
    prevCourse: null,
    nextCourse: null,
    classFormat: 'Live online Weekend Sessions at 11:00 AM IST (2 to 4 Weeks per module) led by Ustadha Salika Sumra Fatma. Next modular calendar dates & Kids/Adult Deeniyat separation status: TODO-CONFIRM.',
    relatedGuides: ['/womens-namaz-guide.html', '/hajj-umrah-guide.html', '/daily-duas.html'],
    faqs: [
      { q: 'Are Short Courses completely free?', a: 'Yes — 100% Free (₹0 monthly fee and ₹0 admission fee).' },
      { q: 'Which workshops are included in Short Courses?', a: 'Concise modular sessions covering Women\'s Namaz (Taharah, conditions, postures, Wajibs), Ramadan & Fasting rulings, Hajj & Umrah procedural guidance, and practical daily Sunnahs.' },
      { q: 'When are Short Courses scheduled?', a: 'Weekend Sessions at 11:00 AM IST with Ustadha Salika Sumra Fatma (open to all girls and sisters worldwide).' }
    ]
  }
};

function buildAllCoursePages(rootDir, data) {
  const { site, courses, teachers, pagesMeta } = data;
  const pages = [];
  const preview = process.env.PREVIEW === '1';

  const metaFor = p => {
    const found = pagesMeta.pages.find(x => x.path === p);
    if (!found) throw new Error(`Missing pagesMeta entry for ${p}`);
    return found;
  };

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
    { q: 'How many courses are listed at Madarsa Tus Salikat Lil Banat?', a: '12 official courses across 4 categories: Dars-e-Nizami (5 levels) & Muballigha, Qur\'an & Tajweed (Madani Qaida, Nazara, Qirat), Languages (Arabic Grammar, Urdu), and Free Short Courses.' },
    { q: 'What are the monthly course fees?', a: 'Nominal subsidized monthly fees range from ₹100 to ₹500 per month (plus ₹100 one-time admission fee for paid courses). Short Courses are 100% Free, and sponsorships/fee waivers are available.' },
    { q: 'How are live classes scheduled across the day?', a: 'Classes run in three IST batch windows: Morning Batch (7:30 AM – 11:45 AM IST), Midday & Afternoon Batch (12:00 PM – 3:00 PM IST), and Late Afternoon & Evening Batch (3:30 PM – 6:00 PM IST).' }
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
    description: 'Browse all 12 girls-only online courses for 2027: Darse Nizami (Aalimah), Muballigha, Qirat & Tajweed, Nazara, Madani Qaida, Arabic, Urdu & Free Short Courses.',
    h1: '12 Official Online Islamic Courses for Girls & Women',
    eyebrow: '2027 Course Catalog • Ahlus Sunnah wal Jama\'ah',
    heroSubtitle: 'Girls-only online courses under Maslak Aala Hazrat & Hanafi Fiqh — from ₹100–₹500/month and Free Short Courses.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Courses', url: '/courses/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Program Structure &amp; 2027 Admissions</h2>
        <p>${escapeHtml(site.name)} offers 12 structured online courses taught exclusively by female Ustadahs under <strong>${escapeHtml(site.affiliation)}</strong>. Every course listed below uses the official schedules, eligibility rules, and nominal fee policy defined in our central catalog.</p>
        <p><strong>2027 Batch Start Date:</strong> <em>${escapeHtml(site.batchStartDate)}</em> • <strong>Trial Policy:</strong> ${escapeHtml(site.policies.trial.description)}</p>
        <div class="info-box" style="margin:14px 0;">
          <small>Primary Flagship Pathway</small>
          <strong><a href="/courses/aalimah-darse-nizami-online/" style="color:var(--emerald-deep);">5-Level Online Aalimah (Darse Nizami) Overview &rarr;</a></strong>
        </div>
      </section>
      <section class="content-card">
        <h2>All 12 Courses</h2>
        <div class="info-grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));">${cardsHtml}</div>
      </section>
      <section class="content-card">
        <h2>2027 Timetable &amp; Tuition Comparison</h2>
        <p>${escapeHtml(site.policies.fees.feeStatement)}</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Course</th><th>Duration</th><th>Ustadha</th><th>Weekly Timing (IST)</th><th>Fee</th></tr></thead>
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
    faqs: coursesFaqs
  });

  // 2. /courses/aalimah-darse-nizami-online/ (Indexable money page — strictly data-backed)
  const aalimahLevels = courses.filter(c => ['rabiya', 'ula', 'aidadiya', 'salisa', 'khamsa'].includes(c.id));
  const levelRows = aalimahLevels.map((c, idx) => {
    const slug = COURSE_SLUG_MAP[c.id];
    return `<tr>
      <td><strong>Level ${idx + 1} of 5:</strong> <a href="/courses/${slug}/" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.fullName)}</a></td>
      <td>${escapeHtml(c.instructorName)}</td>
      <td>${escapeHtml(c.schedule)}</td>
      <td>₹${c.monthlyFee}/mo (Adm: ₹${c.admissionFee})</td>
    </tr>`;
  }).join('');

  const levelSummaries = aalimahLevels.map((c, idx) => `
    <h3>${idx + 1}. ${escapeHtml(c.fullName)} — ${escapeHtml(c.yearInProgram)}</h3>
    <p>${escapeHtml(c.description.en)} <strong>Topics:</strong> ${c.keyTopics.map(escapeHtml).join('; ')}. <strong>Eligibility:</strong> ${escapeHtml(c.eligibility)}.</p>
  `).join('');

  const aalimahFaqs = [
    { q: 'How many levels are in the Online Aalimah (Dars-e-Nizami) program?', a: 'Five sequential levels: 1) Rabiya (Alimah Foundation), 2) Ula (Alimah Year 1), 3) Aidadiya (Alimah Year 2), 4) Salisa (Alimah Year 3), and 5) Khamsa — Level 5 of 5 (Sanad).' },
    { q: 'Who teaches the 5 levels of Dars-e-Nizami?', a: 'Ustadha Salika Sumra Fatma teaches Rabiya, Ula, and Aidadiya (Levels 1–3), while Ustadha Salika Firdous Banu teaches Salisa and Khamsa (Levels 4–5).' },
    { q: 'What is the tuition fee for the Aalimah course?', a: '₹500 per month plus a ₹100 one-time admission fee across all 5 levels; scholarship fee waivers are confirmed during admission consultation.' },
    { q: 'When do the 2027 Darse Nizami batches begin?', a: `2027 batch start date is currently ${site.batchStartDate}. Applicants can book a Free Demo Class beforehand.` }
  ];

  const aalimahMeta = metaFor('/courses/aalimah-darse-nizami-online/');
  pages.push({
    path: '/courses/aalimah-darse-nizami-online/',
    file: 'courses/aalimah-darse-nizami-online/index.html',
    index: aalimahMeta.index,
    lastUpdated: aalimahMeta.lastUpdatedLabel,
    lastUpdatedIso: aalimahMeta.lastUpdated,
    preview,
    title: 'Online Aalimah Course for Women | Darse Nizami | MSLB',
    description: 'Enroll in the 5-Level Online Aalimah (Darse Nizami) course for girls & women under Maslak Aala Hazrat. ₹500/month, morning/midday/evening IST batches.',
    h1: 'Online Aalimah Course (Dars-e-Nizami for Girls & Women)',
    eyebrow: '5-Level Aalimah Pathway • Maslak Aala Hazrat',
    heroSubtitle: 'Sequential study from Rabiya (Foundation) through Khamsa — Level 5 of 5 (Sanad) in a girls-only online setting.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Courses', url: '/courses/' },
      { name: 'Online Aalimah (Dars-e-Nizami)', url: '/courses/aalimah-darse-nizami-online/' }
    ],
    bodyHtml: `
      <section class="content-card">
        <h2>5-Level Curriculum Overview</h2>
        <p>The Online Aalimah (Dars-e-Nizami) pathway at ${escapeHtml(site.name)} follows <strong>${escapeHtml(site.affiliation)}</strong> and is delivered exclusively for girls and women across five sequential stages: <strong>Rabiya</strong>, <strong>Ula</strong>, <strong>Aidadiya</strong>, <strong>Salisa</strong>, and <strong>Khamsa — Level 5 of 5 (Sanad)</strong>.</p>
        <div class="info-grid">
          <div class="info-box"><small>Structure</small><strong>5 Levels (Rabiya → Khamsa Sanad)</strong></div>
          <div class="info-box"><small>Monthly Fee</small><strong>₹500 / month (+ ₹100 Admission)</strong></div>
          <div class="info-box"><small>Class Format</small><strong>Online Live Sessions (Recording &amp; Session Length: TODO-CONFIRM)</strong></div>
          <div class="info-box"><small>2027 Batch Start</small><strong>${escapeHtml(site.batchStartDate)}</strong></div>
        </div>
      </section>
      <section class="content-card">
        <h2>Level-by-Level Schedule &amp; Instructors</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Level</th><th>Assigned Instructor</th><th>Weekly Timing (IST)</th><th>Fee</th></tr></thead>
            <tbody>${levelRows}</tbody>
          </table>
        </div>
        ${levelSummaries}
        <p><em>Detailed prescribed Arabic/Urdu textbook titles and examination criteria: TODO-CONFIRM.</em></p>
        <div class="related-links">
          <a href="/admissions/">Apply / Book Free Demo Class</a>
          <a href="/fees-and-timings/">All Fees &amp; Timings</a>
          <a href="/courses/">All 12 Courses</a>
        </div>
      </section>`,
    faqs: aalimahFaqs
  });

  // 3. Individual 12 Course Pages — Distinct, specific data from data/courses.json (no filler!)
  courses.forEach(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    const tSlug = TEACHER_SLUG_MAP[c.instructorId];
    const teacher = teachers.find(t => t.id === c.instructorId);
    const batch = site.batches.find(b => b.id === c.batchSlot);
    const prog = COURSE_PROGRESSION[c.id];
    const courseUrl = `/courses/${slug}/`;
    const pMeta = metaFor(courseUrl);

    const feeDisplay = c.monthlyFee === 0
      ? '100% Free (₹0 Tuition • ₹0 Admission)'
      : `₹${c.monthlyFee}/month (One-time admission fee: ₹${c.admissionFee})`;

    const topicRows = c.keyTopics.map((topic, idx) => `<li><strong>Unit ${idx + 1}:</strong> ${escapeHtml(topic)}</li>`).join('\n');

    const prevNextHtml = [
      prog.prevCourse ? `<p><strong>Previous Stage:</strong> <a href="/courses/${COURSE_SLUG_MAP[prog.prevCourse.id]}/">${escapeHtml(prog.prevCourse.label)}</a></p>` : '',
      prog.nextCourse ? `<p><strong>Next Progression Stage:</strong> <a href="/courses/${COURSE_SLUG_MAP[prog.nextCourse.id]}/">${escapeHtml(prog.nextCourse.label)}</a></p>` : ''
    ].filter(Boolean).join('\n');

    const guideLinksHtml = prog.relatedGuides.map(g => {
      const label = g.replace('/', '').replace('.html', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      return `<a href="${g}">${escapeHtml(label)}</a>`;
    }).join('');

    const bodyHtml = `
      <section class="content-card">
        <h2>${escapeHtml(c.fullName)} — Program Overview</h2>
        <p>${escapeHtml(c.description.en)}</p>
        <div class="info-grid">
          <div class="info-box"><small>Program &amp; Level</small><strong>${escapeHtml(c.program)} (${escapeHtml(c.yearInProgram)})</strong></div>
          <div class="info-box"><small>Duration</small><strong>${escapeHtml(c.duration)}</strong></div>
          <div class="info-box"><small>Weekly Schedule</small><strong>${escapeHtml(c.schedule)}</strong></div>
          <div class="info-box"><small>Monthly Fee</small><strong>${escapeHtml(feeDisplay)}</strong></div>
        </div>
      </section>

      <section class="content-card">
        <h2>Syllabus Topics (${escapeHtml(c.name)})</h2>
        <ul>
          ${topicRows}
        </ul>
        <p><em>Prescribed textbook editions &amp; unit-by-unit reading breakdown: TODO-CONFIRM.</em></p>
      </section>

      <section class="content-card">
        <h2>Prerequisites, Class Format &amp; Batch Window</h2>
        <p><strong>Prerequisites / Eligibility:</strong> ${escapeHtml(c.eligibility)}.</p>
        <p><strong>Class Format:</strong> ${escapeHtml(prog.classFormat)}</p>
        ${batch ? `<p><strong>Batch Window:</strong> ${escapeHtml(batch.title)} (${escapeHtml(batch.timing)}) — ${escapeHtml(batch.description)}</p>` : ''}
        <p><strong>2027 Batch Start Date:</strong> <em>${escapeHtml(site.batchStartDate)}</em> • <strong>Fee Policy:</strong> ${escapeHtml(site.policies.fees.feeStatement)}</p>
        ${prevNextHtml}
      </section>

      <section class="content-card">
        <h2>Assigned Ustadha &amp; Enrolment</h2>
        <p><strong>Instructor:</strong> <a href="/ustadhas/${tSlug}/">${escapeHtml(c.instructorName)}</a> (${teacher ? escapeHtml(teacher.role) : 'Course Instructor'}). <strong>Subject Areas:</strong> ${teacher ? teacher.specializations.map(escapeHtml).join(', ') : ''}. <em>Detailed teacher biography &amp; certificates: TODO-CONFIRM.</em></p>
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
        startDate: site.batchStartDate,
        instructor: {
          '@type': 'Person',
          name: c.instructorName
        }
      }
    };

    pages.push({
      path: courseUrl,
      file: `courses/${slug}/index.html`,
      index: pMeta.index,
      lastUpdated: pMeta.lastUpdatedLabel,
      lastUpdatedIso: pMeta.lastUpdated,
      preview,
      title: `${c.fullName} — Online Course for Girls | MSLB`,
      description: `${c.fullName} (${c.duration}): ${c.description.en} Schedule: ${c.schedule}. Instructor: ${c.instructorName}.`,
      h1: `${c.fullName} — ${c.badge}`,
      eyebrow: `${c.categoryLabel} • ${c.program}`,
      heroSubtitle: `${c.duration} • ${c.schedule} • ${feeDisplay}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Courses', url: '/courses/' },
        { name: c.name, url: courseUrl }
      ],
      bodyHtml,
      faqs: prog.faqs,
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
