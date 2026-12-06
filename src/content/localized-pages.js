const { escapeHtml } = require('../templates/layout');
const { COURSE_SLUG_MAP } = require('./course-guides');

function buildLocalizedPages(data) {
  const { site, courses, pagesMeta } = data;
  const waUrl = site.contact.whatsappUrl;
  const email = site.contact.email;
  const preview = process.env.PREVIEW === '1';
  const pages = [];

  const metaFor = p => {
    const found = pagesMeta.pages.find(x => x.path === p);
    if (!found) throw new Error(`Missing pagesMeta entry for ${p}`);
    return found;
  };

  // ==================== URDU (/ur/) PAGES ====================
  const urHomeCourseCards = courses.slice(0, 6).map(c => {
    const feeStr = c.monthlyFee === 0 ? '100% مفت' : `₹${c.monthlyFee}/ماہ`;
    return `<div class="info-box" style="background:var(--white);">
      <small>${escapeHtml(c.badge)}</small>
      <h3 style="margin:4px 0;">${escapeHtml(c.name)}</h3>
      <p style="font-size:0.9rem;margin-bottom:8px;">${escapeHtml(c.description.ur)}</p>
      <p style="font-size:0.84rem;color:var(--charcoal-soft);margin-bottom:0;"><strong>اوقات:</strong> ${escapeHtml(c.schedule)} • <strong>فیس:</strong> ${feeStr}</p>
    </div>`;
  }).join('');

  pages.push({
    lang: 'ur',
    path: '/ur/',
    file: 'ur/index.html',
    index: metaFor('/ur/').index,
    lastUpdated: metaFor('/ur/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/ur/').lastUpdated,
    preview,
    title: 'مدرسۃ السالکات للبنات — آن لائن گرلز مدرسہ | درسِ نظامی و تجوید',
    description: 'مدرسۃ السالکات للبنات: بچیوں اور خواتین کے لیے خالص دینی آن لائن مدرسہ، اہلسنت و الجماعت مسلکِ اعلیٰ حضرت اور فقہ حنفی کے مطابق۔ داخلے 2027 جاری ہیں۔',
    h1: 'مدرسۃ السالکات للبنات — آن لائن گرلز مدرسہ',
    eyebrow: 'علم، کردار اور اسلامی اقدار کی تربیت • داخلے 2027',
    heroSubtitle: 'بچیوں اور خواتین کے لیے محفوظ اور باوقار آن لائن دینی تعلیم — اہلسنت و الجماعت، مسلکِ اعلیٰ حضرت اور فقہ حنفی کے مطابق۔',
    breadcrumbs: [{ name: 'ہوم', url: '/ur/' }],
    scholarReviewNote: 'دینی عبارات کا جائزہ: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>ہمارا تعارف اور دینی منہج [TODO-REVIEW-BY-USTADHA]</h2>
        <p><strong>مدرسۃ السالکات للبنات</strong> بچیوں اور خواتین کے لیے ایک آن لائن اسلامی تعلیمی ادارہ ہے جو ہبلی، کرناٹک (انڈیا) سے منظم کیا جاتا ہے اور ملک و بیرونِ ملک کی طالبات کے لیے کھلا ہے۔ ہماری تمام تعلیمات <strong>اہلسنت و الجماعت، مسلکِ اعلیٰ حضرت اور فقہِ حنفی</strong> کی روشنی میں خواتین اساتذہ کی نگرانی میں دی جاتی ہیں۔</p>
        <div class="info-grid">
          <div class="info-box"><small>تعلیمی نظام</small><strong>صرف بچیوں اور خواتین کے لیے</strong></div>
          <div class="info-box"><small>مسلک و فقہ</small><strong>مسلکِ اعلیٰ حضرت • فقہِ حنفی</strong></div>
          <div class="info-box"><small>ماہانہ فیس</small><strong>₹100 سے ₹500 ماہانہ (مختصر کورسز مفت)</strong></div>
          <div class="info-box"><small>داخلہ رابطہ</small><strong>${escapeHtml(site.contact.phoneDisplay)}</strong></div>
        </div>
      </section>
      <section class="content-card">
        <h2>اہم کورسز (2027 داخلے)</h2>
        <div class="info-grid">${urHomeCourseCards}</div>
        <div class="related-links">
          <a href="/ur/courses/">تمام 12 کورسز دیکھیں</a>
          <a href="/ur/courses/aalimah-darse-nizami-online/">عالمہ کورس (درسِ نظامی)</a>
          <a href="/ur/courses/qirat-tajweed-online-for-girls/">قرأت و تجوید کورس</a>
          <a href="/ur/courses/muballigha-course/">مبلغہ کورس</a>
          <a href="/ur/admissions/">آن لائن داخلہ فارم</a>
        </div>
      </section>`,
    faqs: [
      { q: 'کیا مدرسۃ السالکات للبنات صرف بچیوں اور خواتین کے لیے ہے؟', a: 'جی ہاں، تمام کلاسز اور کورسز صرف بچیوں اور خواتین کے لیے مختص ہیں۔' },
      { q: 'مدرسہ کس مسلک اور فقہ پر عمل پیرا ہے؟', a: 'ہم اہلسنت و الجماعت، مسلکِ اعلیٰ حضرت اور امام اعظم ابو حنیفہ رحمۃ اللہ علیہ کی فقہِ حنفی کے مطابق تعلیم دیتے ہیں۔ [TODO-REVIEW-BY-USTADHA]' },
      { q: 'بچوں اور بڑوں کی بنیادی دینیات کس کورس میں شامل ہے؟', a: 'بنیادی دینیات کا نصاب مدنی قاعدہ اور 100 فیصد مفت مختصر کورسز میں شامل ہے۔' }
    ]
  });

  // /ur/courses/
  const urCourseRows = courses.map(c => {
    const fee = c.monthlyFee === 0 ? '<strong>100% مفت</strong>' : `₹${c.monthlyFee}/ماہ`;
    const slug = COURSE_SLUG_MAP[c.id];
    const hasUrPage = ['qirat', 'mubaligha'].includes(c.id);
    const link = hasUrPage ? `/ur/courses/${slug}/` : `/courses/${slug}/`;
    return `<tr>
      <td><a href="${link}" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.name)}</a><br><small>${escapeHtml(c.badge)}</small></td>
      <td>${escapeHtml(c.description.ur)}</td>
      <td>${escapeHtml(c.schedule)}</td>
      <td>${fee}</td>
    </tr>`;
  }).join('');

  pages.push({
    lang: 'ur',
    path: '/ur/courses/',
    file: 'ur/courses/index.html',
    index: metaFor('/ur/courses/').index,
    lastUpdated: metaFor('/ur/courses/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/ur/courses/').lastUpdated,
    preview,
    title: 'بچیوں اور خواتین کے آن لائن دینی کورسز (12 پروگرام) | مدرسۃ السالکات',
    description: 'مدرسۃ السالکات للبنات کے تمام 12 آن لائن کورسز: درسِ نظامی (درجہ 1 تا 5 سند)، مبلغہ کورس، قرأت و تجوید، ناظرہ، مدنی قاعدہ، عربی گرامر، اردو اور مفت مختصر کورسز۔',
    h1: 'بچیوں اور خواتین کے تمام 12 دینی کورسز',
    eyebrow: 'نصاب 2027 • مسلکِ اعلیٰ حضرت',
    heroSubtitle: 'بنیادی مدنی قاعدہ سے لے کر درسِ نظامی (عالمہ درجہ 1 تا 5 سند) تک مکمل تعلیمی سلسلہ۔',
    breadcrumbs: [{ name: 'ہوم', url: '/ur/' }, { name: 'کورسز', url: '/ur/courses/' }],
    scholarReviewNote: 'دینی نصاب کا جائزہ: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>تمام 12 سرکاری کورسز کی فہرست [TODO-REVIEW-BY-USTADHA]</h2>
        <p>تمام کورسز خواتین اساتذہ کی نگرانی میں آن لائن پڑھائے جاتے ہیں۔ بامعاوضہ کورسز کی ماہانہ فیس ₹100 سے ₹500 تک اور داخلہ فیس ₹100 (ایک مرتبہ) ہے، جبکہ مختصر کورسز بالکل مفت ہیں۔</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>کورس</th><th>تفصیل</th><th>اوقات (IST)</th><th>فیس</th></tr></thead>
            <tbody>${urCourseRows}</tbody>
          </table>
        </div>
        <div class="related-links">
          <a href="/ur/courses/aalimah-darse-nizami-online/">عالمہ کورس (درسِ نظامی)</a>
          <a href="/ur/courses/qirat-tajweed-online-for-girls/">قرأت و تجوید کورس</a>
          <a href="/ur/courses/muballigha-course/">مبلغہ کورس</a>
          <a href="/ur/fees-and-timings/">فیس اور اوقات</a>
        </div>
      </section>`,
    faqs: [
      { q: 'کل کتنے کورسز دستیاب ہیں؟', a: 'کل 12 کورسز: درسِ نظامی کے 5 درجات، مبلغہ کورس، مدنی قاعدہ، ناظرہ، قرأت و تجوید، عربی گرامر، اردو کورس، اور مفت مختصر کورسز۔' },
      { q: 'عالمہ کورس کے کتنے درجات ہیں؟', a: 'پانچ درجات: رابعہ (درجہ 1 از 5)، اولیٰ (درجہ 2 از 5)، اعدادیہ (درجہ 3 از 5)، ثالثہ (درجہ 4 از 5)، اور خامسہ (درجہ 5 از 5 — سند)۔' }
    ]
  });

  // /ur/courses/aalimah-darse-nizami-online/
  const urAalimahRows = courses.filter(c => ['rabiya', 'ula', 'aidadiya', 'salisa', 'khamsa'].includes(c.id))
    .map(c => `<tr><td><strong>${escapeHtml(c.fullName)}</strong><br><small>${escapeHtml(c.description.ur)}</small></td><td>${escapeHtml(c.instructorName)}</td><td>${escapeHtml(c.schedule)}</td><td>₹${c.monthlyFee}/ماہ</td></tr>`).join('');

  pages.push({
    lang: 'ur',
    path: '/ur/courses/aalimah-darse-nizami-online/',
    file: 'ur/courses/aalimah-darse-nizami-online/index.html',
    index: metaFor('/ur/courses/aalimah-darse-nizami-online/').index,
    lastUpdated: metaFor('/ur/courses/aalimah-darse-nizami-online/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/ur/courses/aalimah-darse-nizami-online/').lastUpdated,
    preview,
    title: 'آن لائن عالمہ کورس (درسِ نظامی — 5 درجات) برائے خواتین | MSLB',
    description: 'خواتین اور بچیوں کے لیے آن لائن عالمہ کورس (درسِ نظامی): درجہ 1 از 5 (رابعہ) تا درجہ 5 از 5 (خامسہ سند) مسلکِ اعلیٰ حضرت و فقہ حنفی کے مطابق۔',
    h1: 'آن لائن عالمہ کورس (درسِ نظامی برائے خواتین)',
    eyebrow: 'پانچ درجات پر مشتمل مکمل نصاب • فقہ حنفی',
    heroSubtitle: 'درجہ 1 از 5 (رابعہ) سے درجہ 5 از 5 (خامسہ — سندِ عالمہ) تک گھر بیٹھے باقاعدہ دینی تعلیم۔',
    breadcrumbs: [
      { name: 'ہوم', url: '/ur/' },
      { name: 'کورسز', url: '/ur/courses/' },
      { name: 'آن لائن عالمہ کورس', url: '/ur/courses/aalimah-darse-nizami-online/' }
    ],
    scholarReviewNote: 'درسِ نظامی تفصیلات: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>درسِ نظامی کے 5 درجات [TODO-REVIEW-BY-USTADHA]</h2>
        <p>آن لائن عالمہ (درسِ نظامی) پروگرام <strong>اہلسنت و الجماعت، مسلکِ اعلیٰ حضرت اور فقہ حنفی</strong> کے مطابق پانچ ترتیب وار درجات پر مشتمل ہے: <strong>رابعہ (درجہ 1 از 5)</strong>، <strong>اولیٰ (درجہ 2 از 5)</strong>، <strong>اعدادیہ (درجہ 3 از 5)</strong>، <strong>ثالثہ (درجہ 4 از 5)</strong> اور <strong>خامسہ (درجہ 5 از 5 — سند)</strong>۔</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>درجہ و نصاب</th><th>استادہ</th><th>اوقات (IST)</th><th>ماہانہ فیس</th></tr></thead>
            <tbody>${urAalimahRows}</tbody>
          </table>
        </div>
        <div class="related-links">
          <a href="/ur/admissions/">داخلہ فارم</a>
          <a href="/ur/fees-and-timings/">فیس اور اوقات</a>
          <a href="/ur/courses/">تمام کورسز</a>
        </div>
      </section>`,
    faqs: [
      { q: 'عالمہ کورس کی ماہانہ فیس کتنی ہے؟', a: 'تمام پانچ درجات کی فیس ₹500 ماہانہ اور ایک مرتبہ داخلہ فیس ₹100 ہے؛ مستحق طالبات کے لیے اسکالرشپ کی سہولت موجود ہے۔' },
      { q: 'عالمہ کورس کی سند کس درجے کے بعد ملتی ہے؟', a: 'خامسہ (درجہ 5 از 5 — سند) کی کامیاب تکمیل پر سندِ عالمہ عطا کی جاتی ہے۔' }
    ]
  });

  // /ur/courses/qirat-tajweed-online-for-girls/
  const qirat = courses.find(c => c.id === 'qirat');
  pages.push({
    lang: 'ur',
    path: '/ur/courses/qirat-tajweed-online-for-girls/',
    file: 'ur/courses/qirat-tajweed-online-for-girls/index.html',
    index: metaFor('/ur/courses/qirat-tajweed-online-for-girls/').index,
    lastUpdated: metaFor('/ur/courses/qirat-tajweed-online-for-girls/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/ur/courses/qirat-tajweed-online-for-girls/').lastUpdated,
    preview,
    title: 'آن لائن قرأت و تجوید کورس برائے بچیوں اور خواتین | MSLB',
    description: 'ماہر قاریہ استادہ افناز رضویہ کی زیرِ نگرانی مخارج، قواعدِ تجوید، مد، غنہ اور ترتیل کے ساتھ قرآنِ کریم کی تلاوت سیکھیں۔',
    h1: 'قرأت و تجوید کورس (تجوید و قرأت)',
    eyebrow: 'قرآن و تجوید • استادہ افناز رضویہ',
    heroSubtitle: `${qirat.schedule} • ماہانہ فیس: ₹${qirat.monthlyFee}/ماہ (داخلہ: ₹${qirat.admissionFee})`,
    breadcrumbs: [
      { name: 'ہوم', url: '/ur/' },
      { name: 'کورسز', url: '/ur/courses/' },
      { name: 'قرأت و تجوید کورس', url: '/ur/courses/qirat-tajweed-online-for-girls/' }
    ],
    scholarReviewNote: 'تجوید نصاب: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>کورس کا تعارف اور اہم نکات [TODO-REVIEW-BY-USTADHA]</h2>
        <p>${escapeHtml(qirat.description.ur)}</p>
        <ul>
          <li>مد، غنہ، اخفاء کے قواعد اور خوش الحانی کے ساتھ تلاوت کی مشق</li>
          <li>استادہ افناز رضویہ کی براہِ راست نگرانی میں انفرادی اصلاح</li>
          <li>روزانہ کی کلاسز (${escapeHtml(qirat.schedule)})</li>
        </ul>
        <p><strong>اہلیت:</strong> وہ تمام اسلامی بہنیں جو خوبصورت اور درست ترتیل کے ساتھ قرآن پڑھنا چاہتی ہیں۔</p>
        <div class="related-links">
          <a href="/ur/admissions/">داخلہ کے لیے درخواست دیں</a>
          <a href="/ur/courses/">تمام 12 کورسز</a>
        </div>
      </section>`,
    faqs: [
      { q: 'قرأت و تجوید کورس کون پڑھاتی ہیں؟', a: 'استادہ افناز رضویہ یہ کورس پڑھاتی ہیں۔' },
      { q: 'قرأت کورس کی فیس کیا ہے؟', a: 'ماہانہ فیس ₹500 اور ایک مرتبہ داخلہ فیس ₹100 ہے۔' }
    ]
  });

  // /ur/courses/muballigha-course/
  const mub = courses.find(c => c.id === 'mubaligha');
  pages.push({
    lang: 'ur',
    path: '/ur/courses/muballigha-course/',
    file: 'ur/courses/muballigha-course/index.html',
    index: metaFor('/ur/courses/muballigha-course/').index,
    lastUpdated: metaFor('/ur/courses/muballigha-course/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/ur/courses/muballigha-course/').lastUpdated,
    preview,
    title: 'آن لائن مبلغہ کورس (1 سال 3 ماہ) برائے خواتین | MSLB',
    description: 'دعوت و تبلیغ، بیان کی تربیت، روزمرہ فقہی مسائل اور اسلامی اخلاق پر مبنی 1 سال 3 ماہ کا خصوصی کورس استادہ صالحہ سمرہ فاطمہ کے ساتھ۔',
    h1: 'مبلغہ کورس (دعوت و تبلیغ — 1 سال + 3 ماہ)',
    eyebrow: 'دعوت و تربیت • استادہ صالحہ سمرہ فاطمہ',
    heroSubtitle: `${mub.schedule} • ماہانہ فیس: ₹${mub.monthlyFee}/ماہ (داخلہ: ₹${mub.admissionFee})`,
    breadcrumbs: [
      { name: 'ہوم', url: '/ur/' },
      { name: 'کورسز', url: '/ur/courses/' },
      { name: 'مبلغہ کورس', url: '/ur/courses/muballigha-course/' }
    ],
    scholarReviewNote: 'مبلغہ نصاب: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>کورس کا تعارف اور مضامین [TODO-REVIEW-BY-USTADHA]</h2>
        <p>${escapeHtml(mub.description.ur)}</p>
        <ul>
          <li>پُراثر اور باوقار اسلامی بیان اور دعوتی طریقہ کار کی تربیت</li>
          <li>روزمرہ زندگی کے فقہی مسائل، خواتین کے حقوق اور گھریلو رہنمائی</li>
          <li>تکمیل پر سندِ مبلغہ</li>
        </ul>
        <p><strong>اوقات و استادہ:</strong> منگل تا ہفتہ صبح 9:00 بجے IST — استادہ صالحہ سمرہ فاطمہ۔</p>
        <div class="related-links">
          <a href="/ur/admissions/">آن لائن داخلہ</a>
          <a href="/ur/courses/">تمام کورسز</a>
        </div>
      </section>`,
    faqs: [
      { q: 'مبلغہ کورس کی مدت کتنی ہے؟', a: 'مبلغہ کورس کی مدت 1 سال اور 3 ماہ ہے۔' },
      { q: 'مبلغہ کورس کی فیس کیا ہے؟', a: 'ماہانہ فیس ₹300 اور ایک مرتبہ داخلہ فیس ₹100 ہے۔' }
    ]
  });

  // /ur/admissions/
  pages.push({
    lang: 'ur',
    path: '/ur/admissions/',
    file: 'ur/admissions/index.html',
    index: metaFor('/ur/admissions/').index,
    lastUpdated: metaFor('/ur/admissions/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/ur/admissions/').lastUpdated,
    preview,
    title: 'آن لائن داخلہ 2027 | مدرسۃ السالکات للبنات',
    description: '2027 کے داخلے کے لیے آن لائن درخواست دیں۔ درسِ نظامی، مبلغہ، قرأت، ناظرہ، مدنی قاعدہ اور مفت مختصر کورسز میں ٹرائل کلاس کی سہولت۔',
    h1: 'آن لائن داخلہ 2027 — درخواست کا طریقہ',
    eyebrow: 'داخلہ رہنمائی 2027',
    heroSubtitle: 'آن لائن فارم یا واٹس ایپ کے ذریعے آسان داخلہ اور فیس کی مشاورت۔',
    breadcrumbs: [{ name: 'ہوم', url: '/ur/' }, { name: 'داخلہ', url: '/ur/admissions/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>داخلہ کے مراحل (2027)</h2>
        <ol>
          <li><strong>درخواست فارم یا واٹس ایپ پیغام:</strong> طالبہ کا نام، عمر، واٹس ایپ نمبر اور مطلوبہ کورس ارسال کریں۔</li>
          <li><strong>انتظامیہ سے مشاورت:</strong> پیر تا ہفتہ (صبح 10 تا شام 7 بجے IST) مناسب درجہ، فیس اور مستحق طالبات کے لیے اسکالرشپ پر رہنمائی دی جاتی ہے۔</li>
          <li><strong>ٹرائل کلاس:</strong> داخلہ مکمل کرنے سے پہلے ٹرائل کلاس لینے کی سہولت موجود ہے۔</li>
        </ol>
        <div class="cta-actions" style="justify-content:flex-start;">
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn-gold">واٹس ایپ: ${escapeHtml(site.contact.phoneDisplay)}</a>
          <a href="/admissions/#apply-form" class="btn-outline-dark">انگریزی/مکمل داخلہ فارم</a>
        </div>
      </section>`,
    faqs: [
      { q: 'کیا داخلے سے پہلے ٹرائل کلاس مل سکتی ہے؟', a: 'جی ہاں، داخلہ حتمی کرنے سے پہلے ٹرائل کلاسز میں شرکت کی جا سکتی ہے۔' }
    ]
  });

  // /ur/fees-and-timings/
  const urTimingRows = courses.map(c => {
    const fee = c.monthlyFee === 0 ? '100% مفت' : `₹${c.monthlyFee}/ماہ (داخلہ: ₹${c.admissionFee})`;
    return `<tr><td><strong>${escapeHtml(c.fullName)}</strong></td><td>${escapeHtml(c.instructorName)}</td><td>${escapeHtml(c.schedule)}</td><td>${fee}</td></tr>`;
  }).join('');

  pages.push({
    lang: 'ur',
    path: '/ur/fees-and-timings/',
    file: 'ur/fees-and-timings/index.html',
    index: metaFor('/ur/fees-and-timings/').index,
    lastUpdated: metaFor('/ur/fees-and-timings/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/ur/fees-and-timings/').lastUpdated,
    preview,
    title: 'فیس اور کلاس کے اوقات (IST) | مدرسۃ السالکات للبنات',
    description: 'تمام 12 کورسز کی ماہانہ فیس (₹100 تا ₹500، مختصر کورسز مفت)، بیچ کے عمومی اوقات اور ہفتہ وار شیڈول دیکھیں۔',
    h1: 'فیس اور کلاس کے اوقات (2027)',
    eyebrow: 'شفاف اور کم فیس کا نظام',
    heroSubtitle: '₹100 تا ₹500 ماہانہ فیس، ₹100 ایک مرتبہ داخلہ فیس، اور 100% مفت مختصر کورسز۔',
    breadcrumbs: [{ name: 'ہوم', url: '/ur/' }, { name: 'فیس اور اوقات', url: '/ur/fees-and-timings/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>عمومی بیچ اوقات (IST)</h2>
        <ul>
          <li><strong>مارننگ بیچ (7:00 AM – 9:00 AM IST):</strong> اسکول یا گھریلو مصروفیات سے پہلے طالبات کے لیے موزوں۔</li>
          <li><strong>آفٹرنون بیچ (2:00 PM – 4:00 PM IST):</strong> گھریلو خواتین اور کم عمر طالبات کے لیے پُرسکون دوپہر کا وقت۔</li>
          <li><strong>ایوننگ بیچ (6:00 PM – 8:00 PM IST):</strong> کام کرنے والی خواتین اور بیرونِ ملک وقت کے لیے مقبول وقت۔</li>
        </ul>
      </section>
      <section class="content-card">
        <h2>تمام کورسز کی فیس اور اوقات</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>کورس</th><th>استادہ</th><th>شیڈول (IST)</th><th>فیس</th></tr></thead>
            <tbody>${urTimingRows}</tbody>
          </table>
        </div>
      </section>`,
    faqs: [
      { q: 'ماہانہ فیس کتنی ہے؟', a: 'اردو کورس ₹100، مدنی قاعدہ ₹200، ناظرہ و مبلغہ ₹300، عربی گرامر ₹400، عالمہ (درجہ 1 تا 5) و قرأت ₹500 ماہانہ؛ مختصر کورسز 100% مفت ہیں۔' },
      { q: 'کیا مستحق طالبات کے لیے فیس معافی ہے؟', a: 'جی ہاں، اسپانسرشپ فنڈ کے ذریعے مستحق طالبات کے لیے فیس معافی دستیاب ہے جس کی تصدیق مشاورت کے وقت کی جاتی ہے۔' }
    ]
  });

  // /ur/faq/
  pages.push({
    lang: 'ur',
    path: '/ur/faq/',
    file: 'ur/faq/index.html',
    index: metaFor('/ur/faq/').index,
    lastUpdated: metaFor('/ur/faq/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/ur/faq/').lastUpdated,
    preview,
    title: 'اکثر پوچھے جانے والے سوالات (FAQ) | مدرسۃ السالکات للبنات',
    description: 'داخلہ، فیس، عالمہ کورس کے 5 درجات، مسلکِ اعلیٰ حضرت، ٹرائل کلاس اور موبائل ایپ سے متعلق اہم سوالات کے جوابات۔',
    h1: 'اکثر پوچھے جانے والے سوالات',
    eyebrow: 'رہنمائے والدین و طالبات',
    heroSubtitle: 'کورسز، فیس اور داخلہ سے متعلق عام سوالات کے مختصر جوابات۔',
    breadcrumbs: [{ name: 'ہوم', url: '/ur/' }, { name: 'سوالات', url: '/ur/faq/' }],
    scholarReviewNote: 'دینی عبارات کا جائزہ: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>معلومات و رہنمائی</h2>
        <p>مزید معلومات کے لیے ہمارے <a href="/ur/contact/">رابطہ صفحہ</a> یا واٹس ایپ (${escapeHtml(site.contact.phoneDisplay)}) پر رابطہ کریں۔</p>
      </section>`,
    faqs: [
      { q: 'کیا یہ مدرسہ صرف لڑکیوں اور خواتین کے لیے ہے؟', a: 'جی ہاں، یہ ادارہ صرف بچیوں اور خواتین کی دینی تعلیم کے لیے ہے۔' },
      { q: 'درسِ نظامی (عالمہ) کورس کے درجات کی ترتیب کیا ہے؟', a: 'رابعہ (درجہ 1 از 5)، اولیٰ (درجہ 2 از 5)، اعدادیہ (درجہ 3 از 5)، ثالثہ (درجہ 4 از 5)، اور خامسہ (درجہ 5 از 5 — سند)۔' },
      { q: 'مدرسے کا عقیدہ و فقہ کیا ہے؟', a: 'اہلسنت و الجماعت، مسلکِ اعلیٰ حضرت اور امام اعظم ابو حنیفہ رحمۃ اللہ علیہ کی فقہِ حنفی۔ [TODO-REVIEW-BY-USTADHA]' },
      { q: 'بچوں اور بڑوں کی دینیات کس کورس میں ہے؟', a: 'بنیادی دینیات مدنی قاعدہ اور مفت مختصر کورسز میں شامل ہے۔' },
      { q: 'کیا کوئز سرٹیفکیٹ اصلی عالمہ سند ہے؟', a: 'نہیں، کوئز سرٹیفکیٹ صرف ایک ڈیمو نمونہ ہے؛ اصلی سندِ عالمہ باقاعدہ داخلہ اور خامسہ کی تکمیل پر جاری کی جاتی ہے۔' }
    ]
  });

  // /ur/contact/
  pages.push({
    lang: 'ur',
    path: '/ur/contact/',
    file: 'ur/contact/index.html',
    index: metaFor('/ur/contact/').index,
    lastUpdated: metaFor('/ur/contact/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/ur/contact/').lastUpdated,
    preview,
    title: 'رابطہ کریں | مدرسۃ السالکات للبنات ہبلی',
    description: `واٹس ایپ ${site.contact.phoneDisplay}، ای میل ${email}، بینرباس روڈ ہبلی کرناٹک، دفتری اوقات پیر تا ہفتہ صبح 10 تا شام 7 IST۔`,
    h1: 'رابطہ کریں — ایڈمنسٹریشن آفس',
    eyebrow: 'پیر تا ہفتہ صبح 10 تا شام 7 IST',
    heroSubtitle: 'داخلہ، فیس اور کورسز کی معلومات کے لیے سرکاری ذرائع۔',
    breadcrumbs: [{ name: 'ہوم', url: '/ur/' }, { name: 'رابطہ', url: '/ur/contact/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>رابطے کی تفصیلات</h2>
        <div class="info-grid">
          <div class="info-box"><small>واٹس ایپ</small><strong><a href="${waUrl}" target="_blank" rel="noopener">${escapeHtml(site.contact.phoneDisplay)}</a></strong></div>
          <div class="info-box"><small>ای میل</small><strong><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></strong></div>
          <div class="info-box"><small>پتہ</small><strong>بینرباس روڈ، ہبلی، کرناٹک، انڈیا</strong></div>
          <div class="info-box"><small>دفتری اوقات</small><strong>پیر تا ہفتہ، صبح 10:00 تا شام 7:00 IST</strong></div>
        </div>
      </section>`,
    faqs: [
      { q: 'دفتری اوقات کیا ہیں؟', a: 'پیر تا ہفتہ صبح 10:00 بجے سے شام 7:00 بجے (IST) تک۔' }
    ]
  });

  // ==================== HINDI (/hi/) PAGES ====================
  const hiHomeCourseCards = courses.slice(0, 6).map(c => {
    const feeStr = c.monthlyFee === 0 ? '100% मुफ़्त' : `₹${c.monthlyFee}/माह`;
    return `<div class="info-box" style="background:var(--white);">
      <small>${escapeHtml(c.badge)}</small>
      <h3 style="margin:4px 0;">${escapeHtml(c.name)}</h3>
      <p style="font-size:0.9rem;margin-bottom:8px;">${escapeHtml(c.description.hi)}</p>
      <p style="font-size:0.84rem;color:var(--charcoal-soft);margin-bottom:0;"><strong>समय:</strong> ${escapeHtml(c.schedule)} • <strong>फ़ीस:</strong> ${feeStr}</p>
    </div>`;
  }).join('');

  pages.push({
    lang: 'hi',
    path: '/hi/',
    file: 'hi/index.html',
    index: metaFor('/hi/').index,
    lastUpdated: metaFor('/hi/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/hi/').lastUpdated,
    preview,
    title: 'मदरसा-तुस-सालिकात लिल-बनात — ऑनलाइन गर्ल्स मदरसा | दर्स-ए-निज़ामी',
    description: 'मदरसा-तुस-सालिकात लिल-बनात: लड़कियों और महिलाओं के लिए ऑनलाइन इस्लामी मदरसा — अहलुस सुन्नत वल जमात, मसलक-ए-आला हज़रत और फ़िक़्ह हनफ़ी। दाख़िले 2027 शुरू।',
    h1: 'मदरसा-तुस-सालिकात लिल-बनात — ऑनलाइन गर्ल्स मदरसा',
    eyebrow: 'इल्म, किरदार और इस्लामी अख़लाक़ की तरबियत • 2027',
    heroSubtitle: 'लड़कियों और महिलाओं के लिए सुरक्षित और पर्दे के साथ घर बैठे ऑनलाइन दीनी तालीम — मसलक-ए-आला हज़रत और फ़िक़्ह हनफ़ी के मुताबिक़।',
    breadcrumbs: [{ name: 'होम', url: '/hi/' }],
    scholarReviewNote: 'दीनी सामग्री समीक्षा: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>परिचय और दीनी पहचान [TODO-REVIEW-BY-USTADHA]</h2>
        <p><strong>मदरसा-तुस-सालिकात लिल-बनात</strong> लड़कियों और महिलाओं के लिए एक ऑनलाइन इस्लामी शिक्षा संस्थान है, जिसका संचालन हुबली, कर्नाटक (भारत) से किया जाता है। यहाँ सभी कोर्स <strong>अहलुस सुन्नत वल जमात, मसलक-ए-आला हज़रत और फ़िक़्ह हनफ़ी</strong> के अनुसार महिला उस्तादात द्वारा पढ़ाए जाते हैं।</p>
        <div class="info-grid">
          <div class="info-box"><small>शिक्षा का माध्यम</small><strong>सिर्फ़ लड़कियों व महिलाओं के लिए ऑनलाइन</strong></div>
          <div class="info-box"><small>मसलक व फ़िक़्ह</small><strong>मसलक-ए-आला हज़रत • फ़िक़्ह हनफ़ी</strong></div>
          <div class="info-box"><small>मासिक फ़ीस</small><strong>₹100 से ₹500/माह (संक्षिप्त कोर्स मुफ़्त)</strong></div>
          <div class="info-box"><small>व्हाट्सएप</small><strong>${escapeHtml(site.contact.phoneDisplay)}</strong></div>
        </div>
      </section>
      <section class="content-card">
        <h2>प्रमुख कोर्स (2027 दाख़िले)</h2>
        <div class="info-grid">${hiHomeCourseCards}</div>
        <div class="related-links">
          <a href="/hi/courses/">सभी 12 कोर्स देखें</a>
          <a href="/hi/courses/aalimah-darse-nizami-online/">आलिमा कोर्स (दर्स-ए-निज़ामी)</a>
          <a href="/hi/courses/qirat-tajweed-online-for-girls/">क़िरात व तजवीद कोर्स</a>
          <a href="/hi/courses/muballigha-course/">मुबल्लिग़ा कोर्स</a>
          <a href="/hi/admissions/">दाख़िला जानकारी</a>
        </div>
      </section>`,
    faqs: [
      { q: 'क्या यह मदरसा सिर्फ़ लड़कियों और महिलाओं के लिए है?', a: 'जी हाँ, सभी कक्षाएँ और कोर्स सिर्फ़ लड़कियों और महिलाओं के लिए हैं।' },
      { q: 'मदरसा किस मसलक और फ़िक़्ह का पालन करता है?', a: 'हम अहलुस सुन्नत वल जमात, मसलक-ए-आला हज़रत और इमाम आज़म अबू हनीफ़ा (र.अ.) की फ़िक़्ह हनफ़ी के मुताबिक़ तालीम देते हैं। [TODO-REVIEW-BY-USTADHA]' },
      { q: 'बच्चों और बड़ों की बुनियादी दीनियात किस कोर्स में पढ़ाई जाती है?', a: 'बुनियादी दीनियात के विषय मदनी क़ायदा और 100% मुफ़्त संक्षिप्त कोर्स में शामिल हैं।' }
    ]
  });

  // /hi/courses/
  const hiCourseRows = courses.map(c => {
    const fee = c.monthlyFee === 0 ? '<strong>100% मुफ़्त</strong>' : `₹${c.monthlyFee}/माह`;
    const slug = COURSE_SLUG_MAP[c.id];
    const hasHiPage = ['qirat', 'mubaligha'].includes(c.id);
    const link = hasHiPage ? `/hi/courses/${slug}/` : `/courses/${slug}/`;
    return `<tr>
      <td><a href="${link}" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.name)}</a><br><small>${escapeHtml(c.badge)}</small></td>
      <td>${escapeHtml(c.description.hi)}</td>
      <td>${escapeHtml(c.schedule)}</td>
      <td>${fee}</td>
    </tr>`;
  }).join('');

  pages.push({
    lang: 'hi',
    path: '/hi/courses/',
    file: 'hi/courses/index.html',
    index: metaFor('/hi/courses/').index,
    lastUpdated: metaFor('/hi/courses/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/hi/courses/').lastUpdated,
    preview,
    title: 'लड़कियों के लिए ऑनलाइन इस्लामी कोर्स (12 प्रोग्राम) | MSLB',
    description: 'मदरसा-तुस-सालिकात लिल-बनात के सभी 12 ऑनलाइन कोर्स: दर्स-ए-निज़ामी (स्तर 1 से 5 सनद), मुबल्लिग़ा, क़िरात व तजवीद, नाज़िरा, मदनी क़ायदा, अरबी, उर्दू और मुफ़्त कोर्स।',
    h1: 'लड़कियों और महिलाओं के सभी 12 ऑनलाइन कोर्स',
    eyebrow: 'पाठ्यक्रम 2027 • मसलक-ए-आला हज़रत',
    heroSubtitle: 'मदनी क़ायदा से लेकर दर्स-ए-निज़ामी (स्तर 1 से स्तर 5 सनद) तक संपूर्ण व्यवस्था।',
    breadcrumbs: [{ name: 'होम', url: '/hi/' }, { name: 'कोर्स', url: '/hi/courses/' }],
    scholarReviewNote: 'कोर्स सामग्री समीक्षा: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>सभी 12 आधिकारिक कोर्स [TODO-REVIEW-BY-USTADHA]</h2>
        <p>सभी कोर्स महिला उस्तादात द्वारा ऑनलाइन पढ़ाए जाते हैं। मासिक शुल्क ₹100 से ₹500 तक (दाख़िला शुल्क एक बार ₹100) और संक्षिप्त कोर्स 100% मुफ़्त हैं।</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>कोर्स</th><th>विवरण</th><th>समय (IST)</th><th>फ़ीस</th></tr></thead>
            <tbody>${hiCourseRows}</tbody>
          </table>
        </div>
        <div class="related-links">
          <a href="/hi/courses/aalimah-darse-nizami-online/">आलिमा कोर्स (दर्स-ए-निज़ामी)</a>
          <a href="/hi/courses/qirat-tajweed-online-for-girls/">क़िरात व तजवीद कोर्स</a>
          <a href="/hi/courses/muballigha-course/">मुबल्लिग़ा कोर्स</a>
          <a href="/hi/fees-and-timings/">फ़ीस और समय</a>
        </div>
      </section>`,
    faqs: [
      { q: 'कुल कितने कोर्स उपलब्ध हैं?', a: 'कुल 12 कोर्स उपलब्ध हैं: दर्स-ए-निज़ामी के 5 स्तर, मुबल्लिग़ा कोर्स, मदनी क़ायदा, नाज़िरा, क़िरात, अरबी व्याकरण, उर्दू और मुफ़्त संक्षिप्त कोर्स।' },
      { q: 'आलिमा (दर्स-ए-निज़ामी) कोर्स में कितने स्तर हैं?', a: 'पाँच स्तर: राबिया (स्तर 1/5), ऊला (स्तर 2/5), इदादिया (स्तर 3/5), सालिसा (स्तर 4/5), और ख़म्सा (स्तर 5/5 — सनद)।' }
    ]
  });

  // /hi/courses/aalimah-darse-nizami-online/
  const hiAalimahRows = courses.filter(c => ['rabiya', 'ula', 'aidadiya', 'salisa', 'khamsa'].includes(c.id))
    .map(c => `<tr><td><strong>${escapeHtml(c.fullName)}</strong><br><small>${escapeHtml(c.description.hi)}</small></td><td>${escapeHtml(c.instructorName)}</td><td>${escapeHtml(c.schedule)}</td><td>₹${c.monthlyFee}/माह</td></tr>`).join('');

  pages.push({
    lang: 'hi',
    path: '/hi/courses/aalimah-darse-nizami-online/',
    file: 'hi/courses/aalimah-darse-nizami-online/index.html',
    index: metaFor('/hi/courses/aalimah-darse-nizami-online/').index,
    lastUpdated: metaFor('/hi/courses/aalimah-darse-nizami-online/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/hi/courses/aalimah-darse-nizami-online/').lastUpdated,
    preview,
    title: 'ऑनलाइन आलिमा कोर्स (दर्स-ए-निज़ामी — 5 स्तर) | MSLB',
    description: 'लड़कियों और महिलाओं के लिए 5-स्तरीय ऑनलाइन आलिमा (दर्स-ए-निज़ामी) कोर्स: स्तर 1 (राबिया) से स्तर 5 (ख़म्सा सनद), मसलक-ए-आला हज़रत के तहत।',
    h1: 'ऑनलाइन आलिमा कोर्स (दर्स-ए-निज़ामी)',
    eyebrow: '5-स्तरीय आलिमा पाठ्यक्रम • फ़िक़्ह हनफ़ी',
    heroSubtitle: 'राबिया (स्तर 1/5) से ख़म्सा (स्तर 5/5 — सनद) तक घर बैठे क्रमबद्ध अध्ययन।',
    breadcrumbs: [
      { name: 'होम', url: '/hi/' },
      { name: 'कोर्स', url: '/hi/courses/' },
      { name: 'आलिमा कोर्स', url: '/hi/courses/aalimah-darse-nizami-online/' }
    ],
    scholarReviewNote: 'आलिमा पाठ्यक्रम समीक्षा: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>दर्स-ए-निज़ामी के 5 स्तर [TODO-REVIEW-BY-USTADHA]</h2>
        <p>ऑनलाइन आलिमा (दर्स-ए-निज़ामी) पाठ्यक्रम <strong>अहलुस सुन्नत वल जमात, मसलक-ए-आला हज़रत और फ़िक़्ह हनफ़ी</strong> के अनुसार पाँच स्तरों में बँटा है: <strong>राबिया (Level 1 of 5)</strong>, <strong>ऊला (Level 2 of 5)</strong>, <strong>इदादिया (Level 3 of 5)</strong>, <strong>सालिसा (Level 4 of 5)</strong> और <strong>ख़म्सा (Level 5 of 5 — Sanad)</strong>।</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>स्तर व विवरण</th><th>उस्तादा</th><th>साप्ताहिक समय (IST)</th><th>फ़ीस</th></tr></thead>
            <tbody>${hiAalimahRows}</tbody>
          </table>
        </div>
        <div class="related-links">
          <a href="/hi/admissions/">दाख़िला जानकारी</a>
          <a href="/hi/fees-and-timings/">फ़ीस और समय</a>
          <a href="/hi/courses/">सभी कोर्स</a>
        </div>
      </section>`,
    faqs: [
      { q: 'आलिमा कोर्स की मासिक फ़ीस कितनी है?', a: 'सभी पाँच स्तरों के लिए ₹500 प्रतिमाह और एक बार दाख़िला शुल्क ₹100 है; ज़रूरतमंद छात्राओं के लिए छात्रवृत्ति उपलब्ध है।' },
      { q: 'आलिमा सनद किस स्तर के बाद दी जाती है?', a: 'ख़म्सा (Level 5 of 5 — Sanad) के सफलतापूर्वक पूर्ण होने पर आलिमा सनद दी जाती है।' }
    ]
  });

  // /hi/courses/qirat-tajweed-online-for-girls/
  pages.push({
    lang: 'hi',
    path: '/hi/courses/qirat-tajweed-online-for-girls/',
    file: 'hi/courses/qirat-tajweed-online-for-girls/index.html',
    index: metaFor('/hi/courses/qirat-tajweed-online-for-girls/').index,
    lastUpdated: metaFor('/hi/courses/qirat-tajweed-online-for-girls/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/hi/courses/qirat-tajweed-online-for-girls/').lastUpdated,
    preview,
    title: 'लड़कियों के लिए ऑनलाइन क़िरात व तजवीद कोर्स | MSLB',
    description: 'क़ारिया उस्तादा अफ़नाज़ रज़विया की देखरेख में मख़ारिज, मद्द, गुन्ना, इख़्फ़ा और सुंदर तरतील के साथ क़ुरआन तिलावत सीखें।',
    h1: 'क़िरात व तजवीद कोर्स (तजवीद व क़िरात)',
    eyebrow: 'क़ुरआन व तजवीद • उस्तादा अफ़नाज़ रज़विया',
    heroSubtitle: `${qirat.schedule} • मासिक फ़ीस: ₹${qirat.monthlyFee}/माह (दाख़िला: ₹${qirat.admissionFee})`,
    breadcrumbs: [
      { name: 'होम', url: '/hi/' },
      { name: 'कोर्स', url: '/hi/courses/' },
      { name: 'क़िरात व तजवीद कोर्स', url: '/hi/courses/qirat-tajweed-online-for-girls/' }
    ],
    scholarReviewNote: 'तजवीद पाठ्यक्रम समीक्षा: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>कोर्स का परिचय और मुख्य बिंदु [TODO-REVIEW-BY-USTADHA]</h2>
        <p>${escapeHtml(qirat.description.hi)}</p>
        <ul>
          <li>मद्द, गुन्ना, इख़्फ़ा के नियम और सुरीली व शुद्ध तिलावत का अभ्यास</li>
          <li>उस्तादा अफ़नाज़ रज़विया द्वारा व्यक्तिगत सुधार सत्र</li>
          <li>नियमित कक्षाएँ (${escapeHtml(qirat.schedule)})</li>
        </ul>
        <p><strong>पात्रता:</strong> सुंदर और सही तरतील से क़ुरआन पढ़ने की इच्छुक सभी बहनें।</p>
        <div class="related-links">
          <a href="/hi/admissions/">दाख़िला के लिए आवेदन करें</a>
          <a href="/hi/courses/">सभी 12 कोर्स</a>
        </div>
      </section>`,
    faqs: [
      { q: 'क़िरात व तजवीद कोर्स कौन पढ़ाती हैं?', a: 'उस्तादा अफ़नाज़ रज़विया यह कोर्स पढ़ाती हैं।' },
      { q: 'क़िरात कोर्स की फ़ीस क्या है?', a: 'मासिक शुल्क ₹500 और एक बार दाख़िला शुल्क ₹100 है।' }
    ]
  });

  // /hi/courses/muballigha-course/
  pages.push({
    lang: 'hi',
    path: '/hi/courses/muballigha-course/',
    file: 'hi/courses/muballigha-course/index.html',
    index: metaFor('/hi/courses/muballigha-course/').index,
    lastUpdated: metaFor('/hi/courses/muballigha-course/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/hi/courses/muballigha-course/').lastUpdated,
    preview,
    title: 'महिलाओं के लिए ऑनलाइन मुबल्लिग़ा कोर्स (1 वर्ष 3 माह) | MSLB',
    description: 'दावत-ओ-तबलीग़, इस्लामी बयान, रोज़मर्रा फ़िक़्ह और पारिवारिक मार्गदर्शन पर आधारित 1 साल 3 महीने का मुबल्लिग़ा कोर्स।',
    h1: 'मुबल्लिग़ा कोर्स (दावत व तबलीग़ — 1 वर्ष + 3 माह)',
    eyebrow: 'दावत व तरबियत • उस्तादा सालिका सुमरा फ़ातमा',
    heroSubtitle: `${mub.schedule} • मासिक फ़ीस: ₹${mub.monthlyFee}/माह (दाख़िला: ₹${mub.admissionFee})`,
    breadcrumbs: [
      { name: 'होम', url: '/hi/' },
      { name: 'कोर्स', url: '/hi/courses/' },
      { name: 'मुबल्लिग़ा कोर्स', url: '/hi/courses/muballigha-course/' }
    ],
    scholarReviewNote: 'मुबल्लिग़ा सामग्री समीक्षा: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>कोर्स का परिचय और मुख्य बिंदु [TODO-REVIEW-BY-USTADHA]</h2>
        <p>${escapeHtml(mub.description.hi)}</p>
        <ul>
          <li>प्रभावी और सलीक़ेमंद महिला इस्लामी बयान और दावत की व्यावहारिक शैली</li>
          <li>रोज़मर्रा के मसाइल, महिलाओं के हुक़ूक़ और पारिवारिक मार्गदर्शन</li>
          <li>पूर्ण होने पर सनद-ए-मुबल्लिग़ा</li>
        </ul>
        <p><strong>समय व उस्तादा:</strong> मंगलवार से शनिवार सुबह 9:00 बजे IST — उस्तादा सालिका सुमरा फ़ातमा।</p>
        <div class="related-links">
          <a href="/hi/admissions/">ऑनलाइन दाख़िला</a>
          <a href="/hi/courses/">सभी कोर्स</a>
        </div>
      </section>`,
    faqs: [
      { q: 'मुबल्लिग़ा कोर्स की अवधि कितनी है?', a: 'यह कोर्स 1 साल और 3 महीने का है।' },
      { q: 'मुबल्लिग़ा कोर्स की मासिक फ़ीस क्या है?', a: 'मासिक शुल्क ₹300 और एक बार दाख़िला शुल्क ₹100 है।' }
    ]
  });

  // /hi/admissions/
  pages.push({
    lang: 'hi',
    path: '/hi/admissions/',
    file: 'hi/admissions/index.html',
    index: metaFor('/hi/admissions/').index,
    lastUpdated: metaFor('/hi/admissions/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/hi/admissions/').lastUpdated,
    preview,
    title: 'ऑनलाइन दाख़िला 2027 | मदरसा-तुस-सालिकात लिल-बनात',
    description: '2027 दाख़िले के लिए ऑनलाइन आवेदन करें। दर्स-ए-निज़ामी, मुबल्लिग़ा, क़िरात, नाज़िरा, मदनी क़ायदा और मुफ़्त संक्षिप्त कोर्स में ट्रायल क्लास उपलब्ध।',
    h1: 'ऑनलाइन दाख़िला 2027 — आवेदन प्रक्रिया',
    eyebrow: 'दाख़िला जानकारी 2027',
    heroSubtitle: 'आसान ऑनलाइन पूछताछ, ट्रायल क्लास और पारदर्शी शुल्क।',
    breadcrumbs: [{ name: 'होम', url: '/hi/' }, { name: 'दाख़िला', url: '/hi/admissions/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>दाख़िला चरण (2027)</h2>
        <ol>
          <li><strong>पूछताछ फॉर्म या व्हाट्सएप संदेश:</strong> छात्रा का नाम, उम्र, व्हाट्सएप नंबर और पसंदीदा कोर्स भेजें।</li>
          <li><strong>प्रशासन से परामर्श:</strong> कार्यालय समय (सोम–शनि, सुबह 10 से शाम 7 बजे IST) में उपयुक्त स्तर, फ़ीस और छात्रवृत्ति पर मार्गदर्शन दिया जाता है।</li>
          <li><strong>ट्रायल क्लास:</strong> दाख़िला पक्का करने से पहले ट्रायल क्लास में शामिल होने की सुविधा है।</li>
        </ol>
        <div class="cta-actions" style="justify-content:flex-start;">
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn-gold">व्हाट्सएप: ${escapeHtml(site.contact.phoneDisplay)}</a>
          <a href="/admissions/#apply-form" class="btn-outline-dark">पूर्ण ऑनलाइन आवेदन फॉर्म</a>
        </div>
      </section>`,
    faqs: [
      { q: 'क्या दाख़िले से पहले ट्रायल क्लास उपलब्ध है?', a: 'जी हाँ, दाख़िला अंतिम रूप से पक्का करने से पहले ट्रायल क्लास में भाग लिया जा सकता है।' }
    ]
  });

  // /hi/fees-and-timings/
  const hiTimingRows = courses.map(c => {
    const fee = c.monthlyFee === 0 ? '100% मुफ़्त' : `₹${c.monthlyFee}/माह (दाख़िला: ₹${c.admissionFee})`;
    return `<tr><td><strong>${escapeHtml(c.fullName)}</strong></td><td>${escapeHtml(c.instructorName)}</td><td>${escapeHtml(c.schedule)}</td><td>${fee}</td></tr>`;
  }).join('');

  pages.push({
    lang: 'hi',
    path: '/hi/fees-and-timings/',
    file: 'hi/fees-and-timings/index.html',
    index: metaFor('/hi/fees-and-timings/').index,
    lastUpdated: metaFor('/hi/fees-and-timings/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/hi/fees-and-timings/').lastUpdated,
    preview,
    title: 'फ़ीस और कक्षा समय (IST) | मदरसा-तुस-सालिकात लिल-बनात',
    description: 'सभी 12 कोर्स की मासिक फ़ीस (₹100 से ₹500, संक्षिप्त कोर्स मुफ़्त), सामान्य बैच समय और साप्ताहिक शेड्यूल।',
    h1: 'फ़ीस संरचना और कक्षा समय (2027)',
    eyebrow: 'किफ़ायती व पारदर्शी शुल्क',
    heroSubtitle: '₹100–₹500 मासिक शुल्क, ₹100 एक बार दाख़िला शुल्क और 100% मुफ़्त संक्षिप्त कोर्स।',
    breadcrumbs: [{ name: 'होम', url: '/hi/' }, { name: 'फ़ीस और समय', url: '/hi/fees-and-timings/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>सामान्य दैनिक बैच समय (IST)</h2>
        <ul>
          <li><strong>मॉर्निंग बैच (7:00 AM – 9:00 AM IST):</strong> स्कूल या घरेलू कामों से पहले पढ़ने वाली छात्राओं के लिए।</li>
          <li><strong>आफ़्टरनून बैच (2:00 PM – 4:00 PM IST):</strong> गृहिणियों और कम उम्र की छात्राओं के लिए शांत दोपहर स्लॉट।</li>
          <li><strong>ईवनिंग बैच (6:00 PM – 8:00 PM IST):</strong> कामकाजी छात्राओं और अंतरराष्ट्रीय समय क्षेत्रों के लिए लोकप्रिय स्लॉट।</li>
        </ul>
      </section>
      <section class="content-card">
        <h2>सभी कोर्स की फ़ीस और समय तालिका</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>कोर्स</th><th>उस्तादा</th><th>साप्ताहिक समय (IST)</th><th>फ़ीस</th></tr></thead>
            <tbody>${hiTimingRows}</tbody>
          </table>
        </div>
      </section>`,
    faqs: [
      { q: 'मासिक फ़ीस कितनी है?', a: 'उर्दू ₹100, मदनी क़ायदा ₹200, नाज़िरा व मुबल्लिग़ा ₹300, अरबी व्याकरण ₹400, आलिमा (स्तर 1–5) व क़िरात ₹500 प्रतिमाह; संक्षिप्त कोर्स 100% मुफ़्त हैं।' },
      { q: 'क्या ज़रूरतमंद छात्राओं के लिए फ़ीस माफ़ी है?', a: 'जी हाँ, हमारे स्पॉन्सरशिप फंड के ज़रिए ज़रूरतमंद छात्राओं के लिए 100% शुल्क माफ़ी उपलब्ध है।' }
    ]
  });

  // /hi/faq/
  pages.push({
    lang: 'hi',
    path: '/hi/faq/',
    file: 'hi/faq/index.html',
    index: metaFor('/hi/faq/').index,
    lastUpdated: metaFor('/hi/faq/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/hi/faq/').lastUpdated,
    preview,
    title: 'अक्सर पूछे जाने वाले सवाल (FAQ) | मदरसा-तुस-सालिकात लिल-बनात',
    description: 'दाख़िला, फ़ीस, आलिमा कोर्स के 5 स्तर, मसलक-ए-आला हज़रत, ट्रायल क्लास और मोबाइल ऐप से जुड़े सवालों के जवाब।',
    h1: 'अक्सर पूछे जाने वाले सवाल',
    eyebrow: 'सहायता केंद्र • अभिभावक व छात्रा गाइड',
    heroSubtitle: 'कोर्स, फ़ीस और दाख़िले से जुड़े सामान्य सवालों के स्पष्ट उत्तर।',
    breadcrumbs: [{ name: 'होम', url: '/hi/' }, { name: 'सवाल-जवाब', url: '/hi/faq/' }],
    scholarReviewNote: 'दीनी सामग्री समीक्षा: TODO-REVIEW-BY-USTADHA',
    bodyHtml: `
      <section class="content-card">
        <h2>अतिरिक्त सहायता</h2>
        <p>किसी अन्य जानकारी के लिए हमारे <a href="/hi/contact/">संपर्क पृष्ठ</a> या व्हाट्सएप (${escapeHtml(site.contact.phoneDisplay)}) पर संपर्क करें।</p>
      </section>`,
    faqs: [
      { q: 'क्या यह मदरसा केवल लड़कियों और महिलाओं के लिए है?', a: 'जी हाँ, सभी कक्षाएँ और कोर्स केवल लड़कियों और महिलाओं के लिए हैं।' },
      { q: 'दर्स-ए-निज़ामी (आलिमा) के पाँच स्तर कौन से हैं?', a: 'राबिया (Level 1 of 5), ऊला (Level 2 of 5), इदादिया (Level 3 of 5), सालिसा (Level 4 of 5), और ख़म्सा (Level 5 of 5 — Sanad)।' },
      { q: 'मदरसे का अक़ीदा और फ़िक़्ह क्या है?', a: 'अहलुस सुन्नत वल जमात, मसलक-ए-आला हज़रत और इमाम आज़म अबू हनीफ़ा (र.अ.) की फ़िक़्ह हनफ़ी। [TODO-REVIEW-BY-USTADHA]' },
      { q: 'किड्स व एडल्ट दीनियात किस कोर्स में शामिल हैं?', a: 'बुनियादी दीनियात को मदनी क़ायदा और मुफ़्त संक्षिप्त कोर्स में शामिल किया गया है।' },
      { q: 'क्या क्विज़ सर्टिफिकेट असली आलिमा सनद है?', a: 'नहीं, क्विज़ सर्टिफिकेट केवल एक डेमो प्रीव्यू है; असली आलिमा सनद ख़म्सा (Level 5 of 5) पूर्ण करने पर ही दी जाती है।' }
    ]
  });

  // /hi/contact/
  pages.push({
    lang: 'hi',
    path: '/hi/contact/',
    file: 'hi/contact/index.html',
    index: metaFor('/hi/contact/').index,
    lastUpdated: metaFor('/hi/contact/').lastUpdatedLabel,
    lastUpdatedIso: metaFor('/hi/contact/').lastUpdated,
    preview,
    title: 'संपर्क करें | मदरसा-तुस-सालिकात लिल-बनात हुबली',
    description: `व्हाट्सएप ${site.contact.phoneDisplay}, ईमेल ${email}, बन्नरबास रोड हुबली कर्नाटक, सोम–शनि सुबह 10 से शाम 7 IST।`,
    h1: 'संपर्क करें — प्रशासन कार्यालय',
    eyebrow: 'सोम–शनि सुबह 10:00 से शाम 7:00 IST',
    heroSubtitle: 'दाख़िला, फ़ीस और कोर्स से जुड़ी जानकारी के लिए आधिकारिक संपर्क विवरण।',
    breadcrumbs: [{ name: 'होम', url: '/hi/' }, { name: 'संपर्क', url: '/hi/contact/' }],
    bodyHtml: `
      <section class="content-card">
        <h2>आधिकारिक संपर्क विवरण</h2>
        <div class="info-grid">
          <div class="info-box"><small>व्हाट्सएप</small><strong><a href="${waUrl}" target="_blank" rel="noopener">${escapeHtml(site.contact.phoneDisplay)}</a></strong></div>
          <div class="info-box"><small>ईमेल</small><strong><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></strong></div>
          <div class="info-box"><small>पता</small><strong>बन्नरबास रोड, हुबली, कर्नाटक, भारत</strong></div>
          <div class="info-box"><small>कार्यालय समय</small><strong>सोमवार से शनिवार, सुबह 10:00 – शाम 7:00 IST</strong></div>
        </div>
      </section>`,
    faqs: [
      { q: 'प्रशासन कार्यालय का समय क्या है?', a: 'सोमवार से शनिवार, सुबह 10:00 बजे से शाम 7:00 बजे (IST) तक।' }
    ]
  });

  return pages;
}

module.exports = { buildLocalizedPages };
