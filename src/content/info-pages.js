const { escapeHtml } = require('../templates/layout');
const { COURSE_SLUG_MAP, TEACHER_SLUG_MAP } = require('./course-guides');

function buildInfoPages(data) {
  const { site, courses, teachers, events } = data;
  const waUrl = site.contact.whatsappUrl;
  const displayEmail = 'madrastussalikatlilbanat@gmail.com'; // TODO-CONFIRM vs data/site.json
  const pages = [];

  // 1. /about/
  pages.push({
    path: '/about/',
    file: 'about/index.html',
    title: 'About Madarsa Tus Salikat Lil Banat | Online Girls Madrasa',
    description: 'Learn about Madarsa Tus Salikat Lil Banat — an online, girls-only Sunni Hanafi madrasa under Maslak Aala Hazrat based in Hubli, serving sisters globally.',
    h1: 'About Madarsa Tus Salikat Lil Banat (مدرسة السالكات للبنات)',
    eyebrow: 'Institutional Identity & Mission • Since Hubli Online Founding',
    heroSubtitle: 'A sanctuary of authentic sacred Islamic education built exclusively for girls and women under Maslak Aala Hazrat & Hanafi Fiqh.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'About', url: '/about/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Our Conviction: Sacred Scholarship Without Compromise to Modesty</h2>
        <p>Madarsa Tus Salikat Lil Banat was established with a clear and sincere purpose: to provide Muslim girls, young daughters, homemakers, and working women with structured, classical Islamic scholarship comparable in rigor to a traditional seminary — delivered online inside a strictly girls-only sanctuary of safety and dignity.</p>
        <p>For more than five years, our madrasa has welcomed students across India (Karnataka, Telangana, Maharashtra, Uttar Pradesh, Delhi, Kerala, and beyond) as well as diaspora families in Saudi Arabia, the United Arab Emirates, Qatar, the United Kingdom, and the United States. Every digital classroom, faculty appointment, and administrative workflow respects the privacy of our sisters and mothers.</p>
        <div class="arabic-callout">
          <div class="ar" lang="ar" dir="rtl">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</div>
          <div class="tr">"Read in the Name of your Lord Who created." (Surah Al-'Alaq, 96:1)</div>
        </div>
      </section>

      <section class="content-card">
        <h2>Doctrinal Affiliation: Ahlus Sunnah wal Jama'ah &amp; Maslak Aala Hazrat</h2>
        <p>Every syllabus, explanation, and published guide at Madarsa Tus Salikat Lil Banat adheres uncompromisingly to the path of <strong>Ahlus Sunnah wal Jama'ah</strong> according to <strong>Maslak Aala Hazrat</strong> (Imam Ahmad Raza Khan al-Qadiri رحمة الله عليه), following the classical jurisprudence (Fiqh) of <strong>Imam Azam Abu Hanifa (R.A.)</strong>. [TODO-REVIEW-BY-USTADHA]</p>
        <ul>
          <li><strong>Pure Aqeedah Foundation:</strong> Reverence for Allah’s Beloved Messenger ﷺ, love for Ahl-e-Bayt, respect for Sahaba-e-Kiram, and affection for Awliya-e-Kiram anchor every level of study.</li>
          <li><strong>Structured Classical Texts:</strong> Courses from Rabiya through Khamsa — Level 5 of 5 (Sanad) mirror reliable Dars-e-Nizami methodology adapted cleanly for live online classes.</li>
          <li><strong>Qualified Female Instruction:</strong> Every course is taught live by qualified female scholars (<a href="/ustadhas/">Ustadahs</a>), supported by lesson recordings so sisters never miss out due to household or school hours.</li>
        </ul>
      </section>

      <section class="content-card">
        <h2>Leadership &amp; Administrative Governance</h2>
        <div class="info-grid">
          <div class="info-box">
            <small>Principal</small>
            <strong>Ustadha Fatimah Rashida</strong>
            <p style="font-size:0.88rem;margin:6px 0 0;">Oversees madrasa academic vision, Ustadah mentoring, curriculum integrity, and the girls-only student welfare environment.</p>
          </div>
          <div class="info-box">
            <small>Director of Studies</small>
            <strong>Maulana Abdul Qadeer</strong>
            <p style="font-size:0.88rem;margin:6px 0 0;">Directs Darse Nizami syllabus integrity and classical alignment under Maslak Aala Hazrat.</p>
          </div>
          <div class="info-box">
            <small>Registered Trust / Legal Details</small>
            <strong>Hubli, Karnataka, India</strong>
            <p style="font-size:0.88rem;margin:6px 0 0;">Trust Registration Number: <em>${escapeHtml(site.registrationNo)}</em>. See <a href="/trust.html">Institutional Governance &amp; Trust</a>.</p>
          </div>
        </div>
        <div class="related-links">
          <a href="/ustadhas/">Meet Our 4 Ustadahs</a>
          <a href="/courses/">All 12 Official Courses</a>
          <a href="/trust.html">Governance &amp; Trust</a>
          <a href="/vision-2030/">Vision 2030 Roadmap</a>
        </div>
      </section>
    `,
    faqs: [
      { q: 'Is Madarsa Tus Salikat Lil Banat strictly for females?', a: 'Yes. All enrolled learners, live classrooms, and teaching faculty are exclusively female.' },
      { q: 'Where is the madrasa headquartered?', a: 'Our administration coordinates from Bannarbas Road, Hubli, Karnataka, India (Mon–Sat 10:00 AM–7:00 PM IST), serving students worldwide online.' },
      { q: 'Are there separate campuses or is teaching online-only right now?', a: 'All instruction is currently 100% online. Building a permanent physical campus and hostel is Phase 1 of our Vision 2030 roadmap.' }
    ],
    scholarReviewNote: 'Doctrinal Statement: TODO-REVIEW-BY-USTADHA'
  });

  // 2. /ustadhas/ (Directory + Bios)
  const teacherCards = teachers.map(t => {
    const slug = TEACHER_SLUG_MAP[t.id];
    const courseLinks = t.assignedCourses.map(cid => {
      const c = courses.find(x => x.id === cid);
      return c ? `<a href="/courses/${COURSE_SLUG_MAP[c.id]}/" style="display:inline-block;margin:2px 4px;padding:3px 10px;border-radius:12px;border:1px solid var(--border-gold);font-size:0.78rem;text-decoration:none;color:var(--emerald-deep);">${escapeHtml(c.name)}</a>` : '';
    }).join('');
    return `
      <article class="content-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
          <div>
            <small style="color:var(--gold-accessible);font-weight:700;text-transform:uppercase;">${escapeHtml(t.role)}</small>
            <h2 style="border:none;padding:0;margin:4px 0;"><a href="/ustadhas/${slug}/" style="color:var(--emerald-deep);text-decoration:none;">${escapeHtml(t.name)}</a></h2>
            <p style="font-size:0.86rem;color:var(--charcoal-soft);margin-bottom:8px;"><strong>Qualification:</strong> ${escapeHtml(t.qualification)}</p>
          </div>
          <a href="/ustadhas/${slug}/" class="btn-outline-dark" style="padding:6px 14px;font-size:0.82rem;">View Profile &rarr;</a>
        </div>
        <p>${escapeHtml(t.bio)}</p>
        <p style="font-size:0.88rem;"><strong>Specializations:</strong> ${t.specializations.map(escapeHtml).join(' • ')}</p>
        <div style="margin-top:8px;">${courseLinks}</div>
      </article>`;
  }).join('');

  pages.push({
    path: '/ustadhas/',
    file: 'ustadhas/index.html',
    title: 'Our Qualified Female Ustadahs | Faculty | MSLB',
    description: 'Meet the 4 qualified female Islamic scholars (Ustadahs) teaching Darse Nizami, Qirat, Tajweed, Arabic & Urdu online at Madarsa Tus Salikat Lil Banat.',
    h1: 'Meet Our Qualified Female Scholars (Ustadahs)',
    eyebrow: 'Teaching Faculty • Maslak Aala Hazrat',
    heroSubtitle: 'Dedicated Aalimahs, Hafizahs, Qariahs, and linguists nurturing daughters worldwide with scholarly patience and privacy.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Ustadahs', url: '/ustadhas/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Why Female-Led Scholarship Matters for Sisters</h2>
        <p>True Islamic education flourishes when students feel comfortable asking sincere questions without hesitation. At Madarsa Tus Salikat Lil Banat, every single live session — whether foundational Madani Qaida for young daughters or intricate Taharah and Khamsa Fiqh discussions for adult women — is taught solely by qualified female Ustadahs trained in Sunni Hanafi scholarship.</p>
        <p>Our four core faculty members lead clearly divided specializations across Dars-e-Nizami, Muballigha Dawah training, Tajweed &amp; Qirat recitation, and classical Arabic &amp; Urdu languages. Academic oversight is provided by Principal Ustadha Fatimah Rashida and Director of Studies Maulana Abdul Qadeer.</p>
        <h3>Classroom Quality Standards &amp; Girls-Only Supervision</h3>
        <p>Beyond subject degrees, every Ustadah at Madarsa Tus Salikat Lil Banat adheres to clear teaching standards: beginning lessons punctually with Hamd and Salawat, verifying microphone and audio clarity before recitation exercises, encouraging polite oral questions from shy beginners, and maintaining structured attendance and assessment logs. Parents of younger daughters receive calm, respectful updates so families partner directly with our teachers.</p>
      </section>
      ${teacherCards}
    `,
    faqs: [
      { q: 'Do male teachers take any live video sessions?', a: 'No. All live classes across all 12 courses are conducted exclusively by our female Ustadahs.' },
      { q: 'Can students book a demo session with an Ustadha first?', a: 'Yes! You can sit in on a Free Demo Class to meet the Ustadha and evaluate comfort before completing admission.' },
      { q: 'Which scholar teaches Qirat and Nazara Quran?', a: 'Head of Quranic Studies Ustadha Afnaz Razviya teaches Madani Qaida, Nazara Qur\'an, and the 6-month Qirat & Tajweed course.' }
    ]
  });

  // 2b. Individual Ustadha Profile Pages (4 pages, each >= 600 words)
  teachers.forEach(t => {
    const slug = TEACHER_SLUG_MAP[t.id];
    const assigned = courses.filter(c => t.assignedCourses.includes(c.id));
    const assignedRows = assigned.map(c => `<tr>
      <td><a href="/courses/${COURSE_SLUG_MAP[c.id]}/" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.fullName)}</a></td>
      <td>${escapeHtml(c.schedule)}</td>
      <td>${c.monthlyFee === 0 ? '100% Free' : `₹${c.monthlyFee}/mo`}</td>
    </tr>`).join('');

    const otherTeachers = teachers.filter(o => o.id !== t.id)
      .map(o => `<a href="/ustadhas/${TEACHER_SLUG_MAP[o.id]}/">${escapeHtml(o.name)}</a>`).join('');

    const tBody = `
      <section class="content-card">
        <h2>Scholarly Profile &amp; Teaching Focus</h2>
        <p>${escapeHtml(t.bio)} At Madarsa Tus Salikat Lil Banat, <strong>${escapeHtml(t.name)}</strong> plays a central instructional role upholding classical Sunni Hanafi precision (Maslak Aala Hazrat) alongside compassionate one-on-one attention tailored for remote online classrooms.</p>
        <p>Her classroom philosophy blends clarity of classical text with practical real-life application: ensuring daughters, homemakers, and professional women never feel intimidated by scholarly terms, while strictly preserving traditional respect for authentic sources. Every session encourages polite questions and culminates in structured oral/written revision so concepts become permanent lifelong knowledge.</p>
        <div class="info-grid">
          <div class="info-box"><small>Title &amp; Role</small><strong>${escapeHtml(t.role)}</strong></div>
          <div class="info-box"><small>Qualification</small><strong>${escapeHtml(t.qualification)}</strong></div>
          <div class="info-box"><small>Doctrinal Tradition</small><strong>Ahlus Sunnah • Maslak Aala Hazrat</strong></div>
          <div class="info-box"><small>Assigned Courses</small><strong>${assigned.length} Official Tracks</strong></div>
        </div>
      </section>

      <section class="content-card">
        <h2>Areas of Academic Specialization</h2>
        <ul>
          ${t.specializations.map(sp => `<li><strong>${escapeHtml(sp)}:</strong> Taught with step-by-step live exercises, individualized feedback, and authentic Hanafi references [TODO-REVIEW-BY-USTADHA].</li>`).join('')}
        </ul>
        <h3>Student Preparation &amp; Classroom Advice</h3>
        <p>Students joining batches under ${escapeHtml(t.name)} are advised to sit in a quiet, distraction-free space 5 minutes before their scheduled IST class time, keep a dedicated hardcover notebook and pen for class notes, and revise recorded lectures before the following session. Parents of younger learners are encouraged to support consistent weekly attendance so habits of sacred discipline take root early.</p>
        <h3>Individualized Mentoring &amp; Assessment Methodology</h3>
        <p>In an online madrasa, maintaining accountability matters just as much as delivering scholarly lectures. ${escapeHtml(t.name)} ensures that every student participates actively through weekly live oral recitations, Q&amp;A clarifications in our strictly female-only classroom, and structured end-of-term evaluations. Sisters balancing college exams or family duties across international time zones receive full lesson recordings alongside guidance on catching up smoothly without stress or embarrassment.</p>
        <p>Students unsure of their readiness level are always welcome to schedule a friendly Free Demo Class and informal oral placement chat prior to final enrollment, helping place every daughter or adult learner in the batch best aligned with her goals.</p>
      </section>

      <section class="content-card">
        <h2>2027 Courses &amp; Timings Led by ${escapeHtml(t.name)}</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Course</th><th>Weekly Timing (IST)</th><th>Monthly Fee</th></tr></thead>
            <tbody>${assignedRows}</tbody>
          </table>
        </div>
        <h3>Connect &amp; Other Faculty</h3>
        <div class="related-links">
          <a href="/ustadhas/">All Ustadahs</a>
          ${otherTeachers}
          <a href="/admissions/">Book Free Demo Class</a>
        </div>
      </section>
    `;

    pages.push({
      path: `/ustadhas/${slug}/`,
      file: `ustadhas/${slug}/index.html`,
      title: `${t.name} | Online Islamic Teacher | MSLB`,
      description: `Profile of ${t.name} (${t.role}) at Madarsa Tus Salikat Lil Banat. Assigned 2027 online courses, timings, qualifications & specializations.`,
      h1: t.name,
      eyebrow: t.role,
      heroSubtitle: `${t.qualification} • Teaching live girls-only classes online under Maslak Aala Hazrat.`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Ustadahs', url: '/ustadhas/' },
        { name: t.name, url: `/ustadhas/${slug}/` }
      ],
      bodyHtml: tBody,
      faqs: [
        { q: `Which courses does ${t.name} teach?`, a: `She leads ${assigned.map(c => c.name).join(', ')} in our live female-only batches.` },
        { q: `How can I attend a demo class with ${t.name}?`, a: `Request a Free Demo Class via our Admissions page or WhatsApp +91 63669 19122 and specify your preferred course.` }
      ],
      schemaExtras: [{
        '@type': 'Person',
        name: t.name,
        jobTitle: t.role,
        worksFor: { '@id': `${site.baseUrl}/#organization` }
      }]
    });
  });

  // 3. /admissions/
  const courseOpts = courses.map(c => {
    const fee = c.monthlyFee === 0 ? '100% FREE' : `₹${c.monthlyFee}/mo`;
    return `<option value="${escapeHtml(c.fullName)}">${escapeHtml(c.name)} (${escapeHtml(c.duration)}) — ${fee}</option>`;
  }).join('\n');

  pages.push({
    path: '/admissions/',
    file: 'admissions/index.html',
    title: '2027 Online Admissions | Girls Madrasa | MSLB',
    description: 'Admissions Open 2027 at Madarsa Tus Salikat Lil Banat. Apply online for Darse Nizami, Muballigha, Qirat, Madani Qaida or Free Short Courses. Book a free demo class.',
    h1: 'Admissions Open 2027 — Apply for Girls-Only Islamic Studies',
    eyebrow: 'Join Our Online Sanctuary • Global Admissions',
    heroSubtitle: 'Simple 4-step enrolment for girls & women in India, Saudi Arabia, UAE, Qatar, UK & USA. Free demo class before confirming.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Admissions', url: '/admissions/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>4-Step Online Admission Process (2027 Cycle)</h2>
        <p>Enrolling in Madarsa Tus Salikat Lil Banat is intentionally supportive, transparent, and private. Whether a parent is registering an 8-year-old daughter for Madani Qaida or an adult sister is applying for Level 3 Aidadiya or our Free Short Courses, our administration team guides every family step-by-step.</p>
        <p><strong>2027 Upcoming Batch Start Date:</strong> <em>${escapeHtml(site.batchStartDate)}</em> (Rolling assessments and Free Demo Classes are open now via WhatsApp and online application).</p>
        <ol>
          <li><strong>Step 1 — Submit Inquiry Form or WhatsApp Message:</strong> Share student name, age, preferred course, and time zone.</li>
          <li><strong>Step 2 — Friendly Course Consultation:</strong> Our female-friendly admissions desk contacts you within 24 hours to discuss fees (₹100–₹500/mo, or ₹0 for Free Short Courses) and scholarship options.</li>
          <li><strong>Step 3 — Free Demo Class &amp; Brief Placement Assessment:</strong> Attend a complimentary trial class and verify reading level so the student enters the ideal batch (Rabiya through Khamsa, Qaida, Nazara, etc.).</li>
          <li><strong>Step 4 — Batch Access &amp; Welcome Orientation:</strong> Receive live classroom credentials, mobile app instructions (<a href="/mobile-app/">v1.0.13 Android APK</a>), and textbook checklist.</li>
        </ol>
      </section>

      <section class="content-card" id="apply-form">
        <h2>2027 Online Admission Inquiry Form</h2>
        <p>Fill out your preferences below (submitted securely via Netlify Forms) or message directly on <a href="${waUrl}" target="_blank" rel="noopener">WhatsApp ${escapeHtml(site.contact.phoneDisplay)}</a>.</p>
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
            <input id="admCountry" name="locationAndTiming" type="text" placeholder="e.g. Hubli India / Morning batch or London UK / Recordings" style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;">
          </div>
          <div>
            <label for="admNotes" style="display:block;font-weight:600;margin-bottom:4px;">Questions or Previous Islamic Study (Optional)</label>
            <textarea id="admNotes" name="message" rows="3" style="width:100%;padding:10px;border:1px solid #C8C0AF;border-radius:8px;"></textarea>
          </div>
          <p style="font-size:0.82rem;color:var(--charcoal-soft);">Privacy Promise: Details are kept confidential solely for admission processing per our <a href="/privacy-policy/">Privacy Policy</a>. Minors must apply under parent/guardian consent.</p>
          <div><button type="submit" class="btn-gold" style="padding:12px 26px;font-size:0.95rem;">Submit 2027 Admission Inquiry</button></div>
        </form>
      </section>
    `,
    faqs: [
      { q: 'Is there any age restriction to apply?', a: 'No. Girls from age 4+ in Madani Qaida up to adult women, mothers, and senior homemakers in Darse Nizami are welcomed.' },
      { q: 'Can students join free trial classes before paying?', a: 'Yes, every prospective sister receives a Free Demo Class before admission fee payment.' },
      { q: 'What device do I need to attend online classes?', a: 'Any Android smartphone (with our APK app or browser), tablet, iPhone, or laptop with basic internet connectivity.' }
    ]
  });

  // 4. /fees-and-timings/
  const timingRows = courses.map(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    const tSlug = TEACHER_SLUG_MAP[c.instructorId];
    const fee = c.monthlyFee === 0 ? '100% Free (₹0)' : `₹${c.monthlyFee}/mo (Adm: ₹${c.admissionFee})`;
    return `<tr>
      <td><a href="/courses/${slug}/" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.name)}</a></td>
      <td><a href="/ustadhas/${tSlug}/">${escapeHtml(c.instructorName)}</a></td>
      <td>${escapeHtml(c.schedule)}</td>
      <td>${fee}</td>
    </tr>`;
  }).join('');

  pages.push({
    path: '/fees-and-timings/',
    file: 'fees-and-timings/index.html',
    title: 'Fees & Class Timings (IST) | Affordable Madrasa | MSLB',
    description: 'Transparent subsidized course fees (₹100 to ₹500/month, Free Short Courses) and global IST class timings for Morning, Midday & Evening batches in 2027.',
    h1: 'Fee Structure & Weekly Class Timings (2027)',
    eyebrow: 'Non-Profit Community Model • Transparent Fees',
    heroSubtitle: 'Accessible Islamic education for every Muslim family: ₹100–₹500/month, 100% Free Short Courses, and deserving student sponsorships.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Fees & Timings', url: '/fees-and-timings/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Transparent &amp; Subsidized Tuition Policy</h2>
        <p>Madarsa Tus Salikat Lil Banat operates on a non-profit community service model so sacred Islamic knowledge is never gated behind prohibitive commercial tuition. All paid programs range strictly between <strong>₹100 and ₹500 per month</strong>, plus a one-time admission fee of ₹100. Our weekend Short Courses are offered <strong>100% FREE</strong>.</p>
        <p>Deserving sisters facing financial difficulty — including orphans, widows, or low-income households — are eligible for a full fee waiver funded via our community <a href="/donate/">Student Sponsorship Fund</a>. Exact tuition confirmation and scholarship arrangements are finalized during your personal admission consultation.</p>
        <div class="info-grid">
          <div class="info-box"><small>₹100 / month</small><strong>Urdu Course</strong></div>
          <div class="info-box"><small>₹200 / month</small><strong>Madani Qaida</strong></div>
          <div class="info-box"><small>₹300 / month</small><strong>Nazara &amp; Muballigha</strong></div>
          <div class="info-box"><small>₹400 / month</small><strong>Arabic Grammar</strong></div>
          <div class="info-box"><small>₹500 / month</small><strong>Aalimah (All 5 Levels) &amp; Qirat</strong></div>
          <div class="info-box"><small>100% Free (₹0)</small><strong>Short Courses &amp; Sponsorships</strong></div>
        </div>
      </section>

      <section class="content-card">
        <h2>Batch Windows Derived From Live Timetable (IST)</h2>
        <ul>
          <li><strong>Morning Batch (7:30 AM – 11:45 AM IST):</strong> Madani Qaida (7:30 AM), Qirat (8:00 AM), Nazara (8:30 AM), Muballigha (9:00 AM), Rabiya (10:00 AM), Ula (11:00 AM), Weekend Short Courses (11:00 AM).</li>
          <li><strong>Midday &amp; Afternoon Batch (12:00 PM – 3:00 PM IST):</strong> Urdu Course (12:00 PM), Arabic Grammar (1:00 PM), Aidadiya (2:00 PM).</li>
          <li><strong>Late Afternoon &amp; Evening Batch (3:30 PM – 6:00 PM IST):</strong> Salisa (3:30 PM), Khamsa — Level 5 of 5 (4:30 PM).</li>
        </ul>
      </section>

      <section class="content-card">
        <h2>Complete 2027 Timetable &amp; Tuition Table</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Course</th><th>Instructor</th><th>Schedule &amp; Timing (IST)</th><th>Tuition &amp; Admission</th></tr></thead>
            <tbody>${timingRows}</tbody>
          </table>
        </div>
        <div class="related-links">
          <a href="/admissions/">Apply for Admission</a>
          <a href="/courses/">Full Syllabus List</a>
          <a href="/donate/">Sponsor a Student</a>
        </div>
      </section>
    `,
    faqs: [
      { q: 'Are exact fees different for students outside India?', a: 'Fees are benchmarked to INR ₹100–₹500/month (~$1.5–$6 USD or 5–25 SAR/AED approx.). Exact international remittance details are confirmed gently during consultation.' },
      { q: 'Is the ₹100 admission fee charged every year?', a: 'No, the ₹100 admission fee is a one-time registration charge for paid courses, and ₹0 for Free Short Courses.' },
      { q: 'What if the IST live time falls during my work or school?', a: 'Every class is recorded cleanly so sisters in UK, USA, Gulf, or colleges watch and revise flexibly.' }
    ]
  });

  // 5. /faq/
  const allFaqs = [
    { q: 'Is Madarsa Tus Salikat Lil Banat exclusively for girls and women?', a: 'Yes. Every class, faculty member, and student cohort is 100% female-only — from young girls in Madani Qaida to senior sisters in Khamsa — Level 5 of 5 (Sanad).' },
    { q: 'Which Islamic school of thought (Maslak & Fiqh) do you follow?', a: 'We strictly follow Ahlus Sunnah wal Jama\'ah according to Maslak Aala Hazrat, and our jurisprudence follows classical Hanafi Fiqh (Imam Azam Abu Hanifa R.A.). [TODO-REVIEW-BY-USTADHA]' },
    { q: 'How are online classes conducted and are recordings available?', a: 'Classes run live via interactive online video rooms led by female Ustadahs. All sessions are recorded so students can revisit lessons anytime.' },
    { q: 'Can sisters outside India (Saudi Arabia, UAE, Qatar, UK, USA) join?', a: 'Yes! Students attend worldwide across time zones using live morning/afternoon IST slots or recorded lessons.' },
    { q: 'How many levels are in the Online Aalimah (Darse Nizami) program?', a: 'Five structured levels: Rabiya (Foundation), Ula (Level 2), Aidadiya (Level 3), Salisa (Level 4), and Khamsa — Level 5 of 5 (Sanad).' },
    { q: 'What is the duration and focus of the Muballigha Course?', a: '1 Year + 3 Months (15 months), blending essential Hanafi Fiqh & Aqeedah with practical Dawah, Bayan delivery, and family guidance.' },
    { q: 'What are the monthly tuition fees?', a: 'Nominal subsidized tuition spans ₹100/mo (Urdu), ₹200/mo (Madani Qaida), ₹300/mo (Nazara, Muballigha), ₹400/mo (Arabic Grammar), ₹500/mo (Aalimah levels, Qirat), plus ₹100 one-time admission fee. Short Courses are 100% Free.' },
    { q: 'Can deserving students receive fee waivers?', a: 'Yes. 100% scholarships are available via our community Student Sponsorship Fund for needy sisters.' },
    { q: 'Do you offer a Free Demo Class before admission?', a: 'Yes! You can sit in a free trial demo class to experience teaching clarity before paying.' },
    { q: 'Where do I download the mobile app and is it on Google Play?', a: `Our Android APK (v${site.policies.app.version}, Build ${site.policies.app.build}) is available via direct install from GitHub Releases. Play Store URL is currently TODO-CONFIRM; iOS users access full classes on web.` },
    { q: 'Is the Islamic Quiz certificate an official Aalimah Sanad?', a: 'No! The quiz tool creates a watermarked Participation Preview (Demo) only. Real Aalimah Sanads are issued solely after passing enrolled Khamsa board examinations.' },
    { q: 'How do I contact admissions?', a: `Message WhatsApp ${site.contact.phoneDisplay} or email ${displayEmail} (TODO-CONFIRM) during Mon–Sat 10 AM–7 PM IST.` }
  ];

  pages.push({
    path: '/faq/',
    file: 'faq/index.html',
    title: 'Frequently Asked Questions (FAQ) | MSLB Online Madrasa',
    description: 'Answers about girls-only online classes, Maslak Aala Hazrat curriculum, 2027 admissions, fees (₹100-₹500), recordings, Android APK & official Sanads.',
    h1: 'Frequently Asked Questions — Admissions, Curriculum & Privacy',
    eyebrow: 'Help Center • Parents & Students Guide',
    heroSubtitle: 'Clear answers to every common question asked by parents and sisters before enrolling for 2027.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'FAQ', url: '/faq/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Everything Families Ask Before Enrolling</h2>
        <p>Choosing an online religious institution for a daughter or for oneself requires complete peace of mind regarding doctrine (Aqeedah &amp; Fiqh), female-only privacy, teaching experience, affordability, and day-to-day flexibility. Below you will find transparent answers organized around every aspect of student life at Madarsa Tus Salikat Lil Banat.</p>
        <p>If a personal Mas\'alah or unique study request is not covered below, our <a href="/contact/">administration desk</a> and Ustadahs gladly assist individually via WhatsApp (${escapeHtml(site.contact.phoneDisplay)}) Monday to Saturday between 10:00 AM and 7:00 PM IST.</p>
        <div class="related-links">
          <a href="/courses/">Compare All 12 Courses</a>
          <a href="/fees-and-timings/">2027 Fees &amp; Timings</a>
          <a href="/admissions/">Apply Now</a>
          <a href="/mobile-app/">Android App Guide</a>
        </div>
      </section>
    `,
    faqs: allFaqs
  });

  // 6. /contact/
  pages.push({
    path: '/contact/',
    file: 'contact/index.html',
    title: 'Contact Madarsa Tus Salikat Lil Banat | Hubli & WhatsApp',
    description: 'Contact MSLB admissions: WhatsApp +91 63669 19122, Bannarbas Road Hubli Karnataka, Mon–Sat 10 AM–7 PM IST, YouTube @Madrastussalikat & Telegram @mtslb.',
    h1: 'Contact Us — Admissions, Support & Social Channels',
    eyebrow: 'Connect With Administration • Mon–Sat 10 AM–7 PM IST',
    heroSubtitle: 'Reach our team anytime via WhatsApp, email, or our official broadcast channels.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Official Contact Details &amp; Hubli Office</h2>
        <p>Madarsa Tus Salikat Lil Banat welcomes questions from prospective students, parents, guardians, and community supporters worldwide. Whether you are inquiring about 2027 course availability, seeking guidance on placement into Darse Nizami levels (Rabiya through Khamsa), requesting fee sponsorship, or verifying institutional details, our Hubli administration desk responds with warmth and clarity.</p>
        <div class="info-grid">
          <div class="info-box"><small>WhatsApp Admissions</small><strong><a href="${waUrl}" target="_blank" rel="noopener">${escapeHtml(site.contact.phoneDisplay)}</a></strong></div>
          <div class="info-box"><small>Email Address</small><strong><a href="mailto:${displayEmail}">${displayEmail}</a></strong> <small>(TODO-CONFIRM)</small></div>
          <div class="info-box"><small>Address</small><strong>Bannarbas Road, Hubli, Karnataka, India</strong></div>
          <div class="info-box"><small>Office Hours</small><strong>Mon – Sat, 10:00 AM – 7:00 PM IST</strong></div>
        </div>
        <h3>Best Consultation Windows for International Time Zones</h3>
        <ul>
          <li><strong>India (IST):</strong> Direct calls &amp; live WhatsApp responses Monday–Saturday, 10:00 AM – 7:00 PM IST.</li>
          <li><strong>Saudi Arabia, UAE &amp; Qatar (AST/GST):</strong> Ideal live messaging between 7:30 AM and 4:30 PM local Gulf time.</li>
          <li><strong>United Kingdom &amp; Europe (GMT/CET):</strong> Responsive window between 5:30 AM and 1:30 PM UK time; evening messages are answered early the next morning.</li>
          <li><strong>USA &amp; Canada (EST/CST/PST):</strong> Leave full student details and preferred course via WhatsApp or email anytime for structured reply within 24 hours.</li>
        </ul>
        <h3>What to Include in Your First Inquiry</h3>
        <p>To help our team assist you in one prompt message, please include: 1) Student's first name and age, 2) Country &amp; preferred time zone slot (Morning, Midday, or Evening IST), 3) Course of interest (e.g., Rabiya, Madani Qaida, Qirat, Muballigha, or Free Short Courses), and 4) Any prior Arabic/Quran reading experience.</p>
        <h3>Specialized Assistance Channels</h3>
        <p>Questions involving confidential women's Fiqh rulings (such as Taharah, Salah posture, or Hajj travel with a Mahram) are routed exclusively to our qualified female Ustadahs so sisters receive dignified, private answers without embarrassment. Technical support queries regarding live classroom audio, lecture recording playback, or installing our official <a href="/mobile-app/">Android APK app (v1.0.13)</a> are handled promptly alongside batch placement assistance by our Hubli coordinator desk.</p>
        <p>Before reaching out, prospective families can also browse our <a href="/faq/">Frequently Asked Questions</a> or inspect the transparent <a href="/fees-and-timings/">2027 Fee &amp; Batch Schedule</a> to match their preferred IST timing window.</p>
        <h3>Official Community &amp; Learning Channels</h3>
        <ul>
          <li><strong>YouTube:</strong> <a href="${site.contact.social.youtube}" target="_blank" rel="noopener">@Madrastussalikat</a> — authentic bayanat, Qirat &amp; Islamic lectures</li>
          <li><strong>Telegram:</strong> <a href="${site.contact.social.telegram}" target="_blank" rel="noopener">@mtslb</a> — daily schedules, PDF notes &amp; updates</li>
          <li><strong>Instagram:</strong> <a href="${site.contact.social.instagram}" target="_blank" rel="noopener">@madarsatussalikatlilbanat</a> — student reminders &amp; announcements</li>
          <li><strong>WhatsApp Official Channel:</strong> <a href="${site.contact.social.whatsappChannel}" target="_blank" rel="noopener">Broadcast Alerts</a></li>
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
      </section>
    `,
    faqs: [
      { q: 'How quickly does administration reply on WhatsApp?', a: 'Messages received during office hours (Mon–Sat, 10 AM–7 PM IST) are normally answered the same day or within 24 hours.' },
      { q: 'Can prospective students visit Bannarbas Road Hubli?', a: 'All classes are conducted online; any administrative visit should be scheduled beforehand on WhatsApp.' }
    ]
  });

  // 7. /mobile-app/
  pages.push({
    path: '/mobile-app/',
    file: 'mobile-app/index.html',
    title: 'Madarsa Mobile App (Android APK v1.0.13) | MSLB',
    description: 'Download the official Madarsa Tus Salikat Lil Banat Android APK (v1.0.13 Build 50) for live classes, lesson recordings, prayer timings, library & assignments.',
    h1: 'Mobile App — Android APK Direct Install Guide',
    eyebrow: `Version ${site.policies.app.version} • Build ${site.policies.app.build} • Ad-Free`,
    heroSubtitle: 'Distraction-free sacred Islamic learning tools designed for students across mobile devices.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Mobile App', url: '/mobile-app/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Official Android App Details &amp; Download</h2>
        <p>The Madarsa Tus Salikat mobile application brings live class links, recorded video archives, assignments, Qibla direction, prayer timings, Islamic calendar, and student progress into one peaceful, ad-free space built exclusively for our sisters.</p>
        <div class="info-grid">
          <div class="info-box"><small>Latest Release</small><strong>v${site.policies.app.version} (Build ${site.policies.app.build})</strong></div>
          <div class="info-box"><small>Download Size</small><strong>${site.policies.app.size}</strong></div>
          <div class="info-box"><small>Distribution</small><strong>Android APK (GitHub Releases)</strong></div>
          <div class="info-box"><small>Google Play Listing</small><strong>${escapeHtml(site.policies.app.playStoreUrl)}</strong></div>
        </div>
        <p><strong>SHA-256 Checksum:</strong> <code>${escapeHtml(site.policies.app.sha256)}</code></p>
        <div class="cta-actions" style="justify-content:flex-start;margin:16px 0;">
          <a href="${site.policies.app.downloadUrl}" download class="btn-gold">📥 Download Android APK (v${site.policies.app.version})</a>
          <a href="/admissions/" class="btn-outline-dark">Enroll to Receive Login</a>
        </div>
      </section>

      <section class="content-card">
        <h2>Step-by-Step Safe Installation Guide (Android)</h2>
        <ol>
          <li>Tap <strong>Download Android APK</strong> above to save <code>mslb-release-v50.apk</code> directly from our official GitHub Release repository.</li>
          <li>When prompted by Android browser or Files app, select <strong>Settings → Allow from this source</strong> (required only for direct outside-Play-Store Android installation).</li>
          <li>If Google Play Protect asks to verify an unrecognized developer certificate, tap <strong>Install anyway</strong> only after verifying the URL starts with <code>github.com/Asadxio/msdl/releases/</code>.</li>
          <li>Launch the app and log in with student credentials supplied after admission confirmation.</li>
        </ol>
        <h3>Included Features Inside the Madrasa App</h3>
        <ul>
          <li><strong>Live Classes &amp; Recorded Library:</strong> One-tap access to scheduled sessions alongside organized lecture replays categorized by course and module.</li>
          <li><strong>Digital Assignments &amp; Islamic Library:</strong> Structured weekly worksheets, reading primers, and essential Sunni Hanafi guides inside one private workspace.</li>
          <li><strong>Daily Worship Companions:</strong> Integrated Prayer Times, Qibla Finder, and Hijri Calendar assisting students worldwide in maintaining daily Salah regularity.</li>
          <li><strong>Teacher Chat &amp; Certificates:</strong> Direct channel for academic clarification with Ustadahs and digital certificate access for completed courses.</li>
        </ul>
        <h3>iPhone / iPad &amp; Desktop Users</h3>
        <p>While our dedicated App Store build is pending release, iPhone and iPad students access all classes, recordings, and guides smoothly via Safari ("Add to Home Screen" PWA support enabled across this website).</p>
        <h3>Release Notes (v${site.policies.app.version} · Build ${site.policies.app.build})</h3>
        <p>Synced official 12-course catalog, refined Urdu/Arabic reading rendering, improved recording playback stability on slower mobile networks, and streamlined admission links. Only install APK updates linked directly from <code>https://mslb.nooreharam.com/mobile-app/</code> or our official GitHub Releases repository.</p>
        <h3>Device Troubleshooting (Samsung, Xiaomi, Realme, Vivo &amp; Pixel)</h3>
        <p>If Chrome or WhatsApp blocks opening the downloaded APK file, open your phone's <strong>File Manager / My Files → Downloads</strong> folder directly, tap <code>mslb-release-v50.apk</code>, and enable installation permission for your file browser cleanly. Once installation completes, we recommend leaving external unknown-app toggles disabled again for optimal phone security. Need help logging in after installing? Message <a href="/contact/">admissions WhatsApp (+91 63669 19122)</a>.</p>
      </section>
    `,
    faqs: [
      { q: 'Is the app currently live on Google Play Store?', a: 'Currently distributed directly via official Android APK while Play Store status remains pending (TODO-CONFIRM).' },
      { q: 'Is there any advertisement or third-party data selling inside the app?', a: 'Zero ads and zero third-party ad networks.' }
    ]
  });

  // 8. /donate/
  pages.push({
    path: '/donate/',
    file: 'donate/index.html',
    title: 'Support Education & Sponsor a Student | Donate | MSLB',
    description: 'Contribute Sadaqah Jaariyah & Lillah toward girls’ Islamic education at Madarsa Tus Salikat Lil Banat. Sponsor needy students or support Vision 2030.',
    h1: 'Support Girls’ Islamic Education (Sadaqah Jaariyah)',
    eyebrow: 'Sadaqah Jaariyah & Student Sponsorship',
    heroSubtitle: 'Empower daughters with authentic Quran, Sunnah & Fiqh learning. No card payments are processed on this website.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Donate', url: '/donate/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>The Continuing Reward of Teaching Sacred Knowledge</h2>
        <div class="arabic-callout">
          <div class="ar" lang="ar" dir="rtl">إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ</div>
          <div class="tr">"When a person dies, their deeds end except three: continuing charity, beneficial knowledge, or a righteous child who prays for them." — Sahih Muslim</div>
        </div>
        <p>Every rupee contributed toward Madarsa Tus Salikat Lil Banat keeps nominal monthly tuition between ₹100 and ₹500 (and ₹0 for Free Short Courses) so no sincere sister is deprived of Deen because of household finances.</p>
      </section>

      <section class="content-card">
        <h2>Three Ways to Contribute</h2>
        <div class="info-grid">
          <div class="info-box">
            <small>Fund 1</small>
            <strong>Support Education</strong>
            <p style="font-size:0.88rem;margin:8px 0;">Fund digital classroom infrastructure, Ustadah stipends, and study materials.</p>
            <a href="${waUrl}?text=${encodeURIComponent('Assalamu Alaikum, I would like to donate to Support Education.')}" target="_blank" rel="noopener" class="btn-gold" style="padding:6px 14px;font-size:0.8rem;">Coordinate on WhatsApp</a>
          </div>
          <div class="info-box">
            <small>Fund 2</small>
            <strong>Sponsor a Deserving Student</strong>
            <p style="font-size:0.88rem;margin:8px 0;">Cover ₹100–₹500/month tuition for an orphan or underprivileged sister.</p>
            <a href="${waUrl}?text=${encodeURIComponent('Assalamu Alaikum, I would like to Sponsor a Student at MSLB.')}" target="_blank" rel="noopener" class="btn-gold" style="padding:6px 14px;font-size:0.8rem;">Sponsor via WhatsApp</a>
          </div>
          <div class="info-box">
            <small>Fund 3</small>
            <strong>Vision 2030 Campus Endowment</strong>
            <p style="font-size:0.88rem;margin:8px 0;">Contribute toward our future permanent campus and residential hostel.</p>
            <a href="${waUrl}?text=${encodeURIComponent('Assalamu Alaikum, I want to support Vision 2030 development.')}" target="_blank" rel="noopener" class="btn-gold" style="padding:6px 14px;font-size:0.8rem;">Support Vision 2030</a>
          </div>
        </div>
        <p><strong>Important Payment Note:</strong> We do <em>not</em> process online credit/debit card payments on this website. Bank transfer / UPI details and official receipts are coordinated directly with madrasa administration via WhatsApp (+91 63669 19122). Trust Registration / 80G details: <em>${escapeHtml(site.registrationNo)}</em>. See <a href="/donation-policy/">Donation Policy</a> &amp; <a href="/trust.html">Trust Overview</a>.</p>
        <h3>How Donor Contributions Directly Sustain Student Access</h3>
        <ul>
          <li><strong>Sponsoring One Sister:</strong> Covering a modest ₹100–₹500 monthly fee enables an underprivileged student, orphan, or widow to attend full Darse Nizami, Nazara, or Qirat classes with full dignity alongside peers.</li>
          <li><strong>Sustaining Free Short Courses:</strong> Lillah gifts underwrite weekend Women's Namaz, Ramadan preparation, and Hajj/Umrah workshops delivered 100% free worldwide.</li>
          <li><strong>Digital Infrastructure &amp; App Releases:</strong> Supports stable web hosting, mobile app development, and curriculum preparation with zero commercial advertising.</li>
        </ul>
        <p>All supporters donating Zakat should explicitly clarify their intention to administration beforehand so Zakat funds are applied strictly toward verified Mustahiq (eligible) students per Hanafi Fiqh [TODO-REVIEW-BY-USTADHA].</p>
        <h3>Three-Step Verified Giving Workflow</h3>
        <p>1) Choose your charitable intention (Support Education, Sponsor a Student, or General / Vision 2030 Endowment). 2) Message our official WhatsApp administration desk (+91 63669 19122) to receive verified account/UPI transfer details privately. 3) Share your transaction screenshot or UTR confirmation to receive a documented receipt and periodic institutional transparency update per our <a href="/donation-policy/">Donation Policy</a>.</p>
      </section>
    `,
    faqs: [
      { q: 'Does this website collect credit card or UPI payments automatically?', a: 'No. All contributions are coordinated personally through administration via bank transfer or verified UPI with receipt issuance on request.' },
      { q: 'Can I specify Zakat vs Lillah / Sadaqah Naflilah?', a: 'Yes — please specify clearly whether your contribution is Zakat (for eligible deserving students under Hanafi Masarif [TODO-REVIEW-BY-USTADHA]) or general Lillah.' }
    ]
  });

  // 9. /vision-2030/
  const milestoneCards = events.visionMilestones.map(m => `
    <div class="info-box">
      <small>${escapeHtml(m.phase)} · ${escapeHtml(m.period)} (${escapeHtml(m.status.toUpperCase())} · ${escapeHtml(m.statusConfirmed)})</small>
      <strong>${escapeHtml(m.title)}</strong>
      <p style="font-size:0.88rem;margin:8px 0 0;">${escapeHtml(m.description)}</p>
    </div>`).join('');

  pages.push({
    path: '/vision-2030/',
    file: 'vision-2030/index.html',
    title: 'Vision 2030 Institutional Roadmap | Campus & Scholarships | MSLB',
    description: 'Explore Madarsa Tus Salikat Lil Banat Vision 2030 roadmap: permanent campus, girls residential hostel, Islamic library, endowments & global online expansion.',
    h1: 'Vision 2030 — From Online Madrasa to Permanent Institutional Home',
    eyebrow: 'Institutional Roadmap • 2026–2030',
    heroSubtitle: 'Building lasting infrastructure for future generations of Muslim women scholars in Hubli and beyond.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Vision 2030', url: '/vision-2030/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>Why Vision 2030 Matters</h2>
        <p>Our online classrooms have proven over more than five years that geographical distance need never block sincere Muslim women from structured Dars-e-Nizami scholarship. Looking toward 2030, our next chapter bridges online global access with permanent offline institutional roots in Hubli, Karnataka.</p>
        <p>To uphold full honesty with students and supporters, every milestone below carries a real-world status indicator tracked directly inside our centralized roadmap data (<em>TODO-CONFIRM</em> pending annual board updates).</p>
        <div class="info-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));">
          ${milestoneCards}
        </div>
        <h3>Three Stages of Institutional Stewardship</h3>
        <p><strong>Phase 1 (2026–2027) — Hubli Campus &amp; Hostel Groundwork:</strong> Securing purpose-built educational premises for seasonal exams, graduation ceremonies (Jalsa), and safe supervised girls' residential housing in Karnataka. <strong>Phase 2 (2027–2028) — Library &amp; Scholarship Endowment:</strong> Assembling curated printed and digital reference works of Maslak Aala Hazrat alongside an enduring tuition waiver endowment so zero qualified sister is ever turned away. <strong>Phase 3 (2028–2030) — Technology &amp; Five-Language Outreach:</strong> Scaling structured English, Urdu, Hindi, Arabic, and Kannada Islamic education seamlessly across smartphones and regional chapters worldwide.</p>
        <h3>Equipping Next-Generation Women Educators Worldwide</h3>
        <p>Ultimately, bricks and mortar serve one enduring spiritual purpose: nurturing faithful Aalimahs, Hafizahs, and Muballighahs who return to strengthen families and neighborhood ladies' circles across India, the Gulf, UK, and North America. Every graduate trained under our five-level Dars-e-Nizami and 15-month Muballigha tracks expands authentic, compassionate Ahlus Sunnah scholarship safely into future generations.</p>
        <div class="related-links">
          <a href="/donate/">Support Vision 2030</a>
          <a href="/trust.html">Trust &amp; Oversight</a>
          <a href="/about/">About Our Institution</a>
        </div>
      </section>
    `,
    faqs: [
      { q: 'Are Phase 1 (2026–2027) campus facilities already open?', a: 'No — all current teaching remains 100% online. Phase 1 milestones are flagged TODO-CONFIRM while land/planning progresses.' },
      { q: 'Will online classes remain available after a physical campus opens?', a: 'Yes! Online distance learning will always continue alongside residential programs so sisters worldwide never lose access.' }
    ]
  });

  // 10. /privacy-policy/
  pages.push({
    path: '/privacy-policy/',
    file: 'privacy-policy/index.html',
    title: 'Privacy Policy | Girls-Only Data Protection | MSLB',
    description: 'Privacy Policy of Madarsa Tus Salikat Lil Banat. How we safeguard student and parent contact information, minor guardian consent & zero image publication.',
    h1: 'Privacy Policy — Girls-Only Digital Protection & Data Ethics',
    eyebrow: 'Institutional Policy & Student Safety',
    heroSubtitle: 'Zero student photos online, zero commercial data selling, and verifiable parent/guardian oversight for young learners.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy-policy/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>1. Purpose &amp; Scope of Privacy Protection</h2>
        <p>At Madarsa Tus Salikat Lil Banat, protecting the honor, digital privacy (Pardah/Hijab), and personal data of our sisters and daughters is both an ethical obligation and an Islamic trust (Amanah). This Privacy Policy governs all admission inquiries, newsletter subscriptions, online classroom registrations, WhatsApp admissions consultations, and static web utilities (such as the Islamic Quiz Demo Certificate and Hanafi Zakat Calculator) accessible via <code>https://mslb.nooreharam.com/</code>.</p>
        <p>Unlike commercial platforms that monetize student attention through behavioral advertising, our institution collects only the bare minimum contact details required to confirm student identity, evaluate reading readiness, assign a safe female-only batch, and deliver course schedules or official educational notices.</p>
      </section>

      <section class="content-card">
        <h2>2. Categories of Information Collected &amp; Strict Restrictions</h2>
        <ul>
          <li><strong>Admission &amp; Inquiry Records:</strong> Student's name, student age bracket, parent or legal guardian name (mandatory for minor learners under age 18), WhatsApp / telephone contact number, selected course track, and optional academic notes or time-zone preferences.</li>
          <li><strong>No Unsolicited Public Student Galleries:</strong> We strictly prohibit publishing photographs, webcam screenshots, personal video clips, or full legal contact records of enrolled daughters or adult sisters anywhere on our public website or social media feeds.</li>
          <li><strong>No Financial Card Storage:</strong> We do not capture, transmit, or store credit card, debit card, CVV, or automated UPI PIN details on this website. Interactive tools like the <a href="/zakat-calculator.html">Gold &amp; Silver Zakat Calculator</a> run 100% inside your local browser memory without uploading personal wealth figures to any external database.</li>
          <li><strong>Minor Student Safeguards (Guardian Consent):</strong> Young daughters below 18 years of age are admitted solely with active parental or legal guardian consent and ongoing oversight regarding class links and schedules.</li>
        </ul>
      </section>

      <section class="content-card">
        <h2>3. Technical Telemetry, WhatsApp Messaging &amp; Data Deletion Rights</h2>
        <p>Our static site utilizes anonymized Google Analytics 4 (<code>G-3F754EQZGL</code>) traffic telemetry to understand page load speed and guide usability without indexing student names or admission form payloads. Form submissions handled via Netlify Forms, Web3Forms, or Firebase Firestore project channels are restricted strictly to authorized madrasa administrators and teachers responsible for batch placement.</p>
        <p>Communications initiated on WhatsApp or Telegram remain subject to the respective platform’s security encryption and privacy policies. Every parent, guardian, or adult student retains the absolute right to review, correct, or request permanent deletion of stored contact records at any time by messaging <strong>+91 63669 19122</strong> on WhatsApp or writing to <strong>${displayEmail}</strong> (TODO-CONFIRM email standardization). Confirmed deletion requests are processed respectfully during Mon–Sat administrative hours.</p>
        <div class="related-links">
          <a href="/terms/">Terms of Service</a>
          <a href="/donation-policy/">Donation Policy</a>
          <a href="/trust.html">Institutional Trust &amp; Governance</a>
          <a href="/admissions/">Admissions Guide</a>
        </div>
      </section>
    `,
    faqs: [
      { q: 'Are Zakat calculator entries or quiz answers uploaded to servers?', a: 'No — both the Zakat Calculator and Islamic Knowledge Quiz run locally inside your web browser with zero server logging of personal wealth or scores.' },
      { q: 'Does the madrasa share student WhatsApp numbers with third parties?', a: 'Never. Contact details are used strictly for madrasa admissions, classroom access, and requested academic updates.' }
    ]
  });

  // 11. /terms/
  pages.push({
    path: '/terms/',
    file: 'terms/index.html',
    title: 'Terms of Service | Enrolment & Conduct | MSLB',
    description: 'Terms of Service for students and families enrolling at Madarsa Tus Salikat Lil Banat online classes, certificates, intellectual property & conduct.',
    h1: 'Terms of Service, Classroom Conduct & Academic Guidelines',
    eyebrow: 'Academic Governance • 2027 Enrolment Terms',
    heroSubtitle: 'Clear mutual commitments safeguarding girls-only classroom dignity, live/recorded access, and authentic Sanad credentials.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Terms of Service', url: '/terms/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>1. Enrolment Acceptance, Placement &amp; Academic Continuity</h2>
        <p>Submitting an online application form or WhatsApp inquiry initiates a respectful placement consultation with Madarsa Tus Salikat Lil Banat but does not independently confer active classroom enrolment until confirmed by administration. For structured multi-level courses (such as <em>Ula</em>, <em>Aidadiya</em>, <em>Salisa</em>, <em>Khamsa — Level 5 of 5 (Sanad)</em>, <em>Nazara</em>, or <em>Qirat</em>), faculty conduct a brief friendly oral check so every daughter enters a batch suited to her reading and linguistic background.</p>
        <p>While the madrasa maintains highly stable nominal monthly tuition rates (₹100–₹500/month, and ₹0 for Free Short Courses) and predictable morning, midday, and afternoon IST schedules, administration reserves the right to adjust batch timings, assign substitute qualified female Ustadahs when necessary, or update academic calendars between terms with advance notice to enrolled families.</p>
      </section>

      <section class="content-card">
        <h2>2. Strict Girls-Only Modesty &amp; Live Classroom Adab</h2>
        <ul>
          <li><strong>Zero Forwarding of Classroom Access:</strong> All live interactive meeting rooms, mobile app student portals, and recorded video lecture archives are strictly licensed for personal educational use by the verified female student only. Sharing links publicly or allowing unrelated non-mahram listeners to observe live sessions breaches trust and privacy.</li>
          <li><strong>Respectful Demeanor (Adab):</strong> Mutual kindness toward fellow sisters, punctuality, and classical reverence toward Ustadahs and Islamic literature are mandatory expectations across every course.</li>
          <li><strong>Recording Ethics:</strong> Students may never screenshot, record independently, or redistribute audio/video clips featuring teachers or classmates onto WhatsApp groups, YouTube, or social feeds.</li>
        </ul>
      </section>

      <section class="content-card">
        <h2>3. Official Sanad Credentials vs Interactive Educational Guides</h2>
        <p>Authentic institutional credentials and graduation Sanads (سندِ فراغت / سندِ فضیلت) are awarded strictly to officially registered students who satisfy attendance, written, and oral scholarly examinations overseen by our Board of Management. Interactive web utilities — such as the Quiz Preview Certificate (Demo) on <code>/islamic-quiz.html</code> — carry prominent demo watermarks and confer zero academic credential or authority to issue religious rulings (Ifta).</p>
        <p>Likewise, published Hanafi Fiqh articles and 2027 seasonal prayer/fasting guides are authored for educational clarity under Maslak Aala Hazrat; individual medical, financial, marital, or complex jurisprudential emergencies should always be consulted individually with qualified Sunni Hanafi Muftis or our Ustadahs during live Q&amp;A. Continued use of <code>https://mslb.nooreharam.com/</code> affirms acceptance of these terms.</p>
        <div class="related-links">
          <a href="/privacy-policy/">Privacy Policy</a>
          <a href="/donation-policy/">Donation Policy</a>
          <a href="/verify.html">Certificate Verification Info</a>
          <a href="/courses/">Explore Courses</a>
        </div>
      </section>
    `,
    faqs: [
      { q: 'Can recorded madrasa lectures be uploaded on personal YouTube or social media?', a: 'No — lesson recordings are exclusively for enrolled female students’ personal study and revision to uphold strict Pardah.' },
      { q: 'Are tuition fees refundable mid-month if a student pauses?', a: 'Nominal monthly contributions sustain active Ustadah instruction; any scholarship or transfer adjustments are handled gently case-by-case via administration.' }
    ]
  });

  // 12. /donation-policy/
  pages.push({
    path: '/donation-policy/',
    file: 'donation-policy/index.html',
    title: 'Donation & Sponsorship Policy | Transparency | MSLB',
    description: 'Donation, Zakat student sponsorship, and Lillah fund stewardship policy at Madarsa Tus Salikat Lil Banat. No automated card processing.',
    h1: 'Donation, Lillah &amp; Student Sponsorship Stewardship Policy',
    eyebrow: 'Financial Integrity & Accountability',
    heroSubtitle: 'Transparent handling of Sadaqah Jaariyah, Zakat student stipends, and educational endowment support.',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Donation Policy', url: '/donation-policy/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>1. Direct Verified Coordination (Zero Online Card Gateways)</h2>
        <p>Madarsa Tus Salikat Lil Banat prioritizes financial safety and absolute donor clarity. Accordingly, <strong>we do not embed automated credit/debit card payment gateways or speculative checkout forms directly inside this static website</strong>. Every generous contribution is coordinated manually and verifiably between donors and our authorized Hubli administration desk via official WhatsApp (<code>+91 63669 19122</code>) or verified email correspondence.</p>
        <p>Before initiating any transfer, contributors confirm purpose designation, preferred currency mode, and receipt requirements directly with administration so every rupee of Sadaqah arrives accurately with zero intermediary confusion.</p>
      </section>

      <section class="content-card">
        <h2>2. Distinct Treatment of Zakat vs Lillah / Sadaqah Naflilah [TODO-REVIEW-BY-USTADHA]</h2>
        <ul>
          <li><strong>Mandatory Distinction:</strong> Under classical Hanafi jurisprudence, obligatory <strong>Zakat</strong> and Sadaqah-ul-Fitr may only be transferred into the direct ownership (Tamleek) of verified eligible poor/deserving recipients (Masarif-e-Zakat), whereas general operational costs (such as server infrastructure, software hosting, or administrative tools) must be funded strictly through unrestricted <strong>Lillah</strong> or voluntary <strong>Sadaqah Jaariyah</strong>.</li>
          <li><strong>Sponsor a Student Program:</strong> Families choosing to sponsor a deserving orphan or underprivileged female student designate whether funds cover tuition support as Lillah scholarship or verified Zakat stipend eligibility [TODO-REVIEW-BY-USTADHA].</li>
          <li><strong>Vision 2030 &amp; Campus Endowment:</strong> Infrastructure gifts intended for permanent Hubli classrooms, library resources, or residential hostel milestones are tracked explicitly under Lillah development reserves.</li>
        </ul>
      </section>

      <section class="content-card">
        <h2>3. Receipts, Legal Registration &amp; Donor Transparency</h2>
        <p>Every confirmed bank or UPI contribution receives a formal written or digital acknowledgment receipt on request via WhatsApp or email (<strong>${displayEmail}</strong> — TODO-CONFIRM). Annual summary updates are shared upon request with active community supporters.</p>
        <p><strong>Trust Registration &amp; Tax Status Note:</strong> Official Indian Trust / Wakf Registration ID and 80G tax-exemption status are currently flagged <em>${escapeHtml(site.registrationNo)}</em> in public records pending formal owner documentation on our <a href="/trust.html">Institutional Governance &amp; Trust Page</a>. Unless explicitly confirmed via an official 80G certificate issued to a donor, contributions should be regarded purely as spiritual Sadaqah/Lillah without assuming income-tax deduction eligibility.</p>
        <h3>How Families Request Tuition Sponsorships</h3>
        <p>Families experiencing financial hardship who need subsidized or 100% waived tuition for Rabiya, Madani Qaida, Nazara, or Qirat may mention "Fee Assistance Request" confidentially during admission intake. Our administration desk protects the applicant's privacy strictly while pairing verified requests with community Lillah/Zakat reserves.</p>
        <div class="related-links">
          <a href="/donate/">Support Madrasa / Donate</a>
          <a href="/trust.html">Governance &amp; Trust Page</a>
          <a href="/vision-2030/">Vision 2030 Milestones</a>
          <a href="/contact/">Contact Administration</a>
        </div>
      </section>
    `,
    faqs: [
      { q: 'Does MSLB use Zakat money to pay internet or software bills?', a: 'No — per classical Hanafi Fiqh, Zakat funds are segregated from general Lillah/operational reserves and applied strictly toward eligible deserving recipients [TODO-REVIEW-BY-USTADHA].' },
      { q: 'Can overseas supporters contribute?', a: 'Please message our WhatsApp administration desk to confirm lawful transfer channels and receipt issuance.' }
    ]
  });

  return pages;
}

module.exports = { buildInfoPages };
