const fs = require('fs');
const path = require('path');

const LOCALIZED_ROUTES = [
  '/',
  '/courses/',
  '/courses/aalimah-darse-nizami-online/',
  '/courses/qirat-tajweed-online-for-girls/',
  '/courses/muballigha-course/',
  '/admissions/',
  '/fees-and-timings/',
  '/faq/',
  '/contact/'
];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadSiteData(rootDir) {
  return {
    site: JSON.parse(fs.readFileSync(path.join(rootDir, 'data/site.json'), 'utf8')),
    courses: JSON.parse(fs.readFileSync(path.join(rootDir, 'data/courses.json'), 'utf8')),
    teachers: JSON.parse(fs.readFileSync(path.join(rootDir, 'data/teachers.json'), 'utf8')),
    events: JSON.parse(fs.readFileSync(path.join(rootDir, 'data/events.json'), 'utf8')),
    pagesMeta: JSON.parse(fs.readFileSync(path.join(rootDir, 'data/pages.json'), 'utf8'))
  };
}

function stripPublicMarkers(htmlStr = '') {
  return String(htmlStr)
    .replace(/<(section|div|article|p|li|tr|small|span|strong|em)\b[^>]*\bdata-preview-only\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/\s*\[TODO-REVIEW-BY-USTADHA[^\]]*\]/gi, '')
    .replace(/\s*\(TODO-REVIEW-BY-USTADHA[^)]*\)/gi, '')
    .replace(/\s*\[TODO-CONFIRM[^\]]*\]/gi, '')
    .replace(/\s*\(TODO-CONFIRM[^)]*\)/gi, '')
    .replace(/\bTODO-REVIEW-BY-USTADHA\b/gi, '')
    .replace(/\bTODO-CONFIRM\b/gi, '')
    .replace(/<!--[\s\S]*?TODO[\s\S]*?-->/gi, '');
}

function getBaseEnPath(resolvedPath) {
  if (resolvedPath === '/ur/' || resolvedPath === '/hi/') return '/';
  if (resolvedPath.startsWith('/ur/')) return resolvedPath.slice(3);
  if (resolvedPath.startsWith('/hi/')) return resolvedPath.slice(3);
  return resolvedPath;
}

function getHreflangLinks(resolvedPath, baseUrl) {
  const enPath = getBaseEnPath(resolvedPath);
  if (!LOCALIZED_ROUTES.includes(enPath)) return [];
  const urPath = enPath === '/' ? '/ur/' : `/ur${enPath}`;
  const hiPath = enPath === '/' ? '/hi/' : `/hi${enPath}`;
  return [
    { hreflang: 'x-default', href: `${baseUrl}${enPath}` },
    { hreflang: 'en', href: `${baseUrl}${enPath}` },
    { hreflang: 'ur', href: `${baseUrl}${urPath}` },
    { hreflang: 'hi', href: `${baseUrl}${hiPath}` }
  ];
}

const CHROME_COPY = {
  en: {
    skip: 'Skip to main content',
    topbarBadge: 'Admissions Open 2027',
    topbarRest: 'Exclusively for Girls & Women • Maslak Aala Hazrat',
    topbarApply: 'Apply / Trial Class',
    brandTitle: 'Madarsa Tus Salikat',
    brandSub: 'Lil Banat • Online Girls Madrasa',
    nav: [
      { label: 'Home', href: '/' },
      { label: 'Courses', href: '/courses/' },
      { label: 'Fees & Timings', href: '/fees-and-timings/' },
      { label: 'Admissions', href: '/admissions/' },
      { label: 'FAQ', href: '/faq/' },
      { label: 'Guides', href: '/hajj-umrah-guide.html' },
      { label: 'About', href: '/about/' },
      { label: 'Contact', href: '/contact/' }
    ],
    waBtn: 'WhatsApp Inquiry',
    waMsg: 'Assalamu Alaikum, I would like to inquire about 2027 admissions.',
    lastUpdatedLabel: 'Last updated:',
    reviewAffiliation: "Ahlus Sunnah wal Jama'ah • Maslak Aala Hazrat • Hanafi Fiqh",
    faqHeading: 'Frequently Asked Questions',
    ctaHeading: 'Start Sacred Learning in a Safe, Girls-Only Environment',
    ctaBody: 'Admissions Open 2027 at Madarsa Tus Salikat Lil Banat — live online classes taught by female Ustadahs under Maslak Aala Hazrat & Hanafi Fiqh.',
    ctaWa: 'Inquire on WhatsApp',
    ctaWaMsg: 'Assalamu Alaikum, I would like to inquire about 2027 admissions.',
    ctaApply: 'Online Admission Form',
    ctaCourses: 'View All 12 Courses',
    footerRights: 'All Rights Reserved.',
    footerAddr: 'Bannarbas Road, Hubli, Karnataka, India • Mon–Sat 10:00 AM–7:00 PM IST • WhatsApp:',
    ogLocale: 'en_IN',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;500;600;700&family=Amiri:wght@400;700&display=swap',
    fontBody: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
  },
  ur: {
    skip: 'اصل مواد پر جائیں',
    topbarBadge: 'داخلے جاری ہیں 2027',
    topbarRest: 'صرف بچیوں اور خواتین کے لیے • مسلکِ اعلیٰ حضرت',
    topbarApply: 'آن لائن داخلہ فارم',
    brandTitle: 'مدرسۃ السالکات للبنات',
    brandSub: 'آن لائن گرلز مدرسہ',
    nav: [
      { label: 'ہوم', href: '/ur/' },
      { label: 'کورسز', href: '/ur/courses/' },
      { label: 'فیس اور اوقات', href: '/ur/fees-and-timings/' },
      { label: 'داخلہ', href: '/ur/admissions/' },
      { label: 'سوالات (FAQ)', href: '/ur/faq/' },
      { label: 'رابطہ', href: '/ur/contact/' },
      { label: 'انگریزی', href: '/' }
    ],
    waBtn: 'واٹس ایپ رابطہ',
    waMsg: 'السلام علیکم، میں 2027 کے داخلے کے بارے میں معلومات حاصل کرنا چاہتی ہوں۔',
    lastUpdatedLabel: 'آخری تجدید:',
    reviewAffiliation: 'اہلسنت و الجماعت • مسلکِ اعلیٰ حضرت • فقہ حنفی',
    faqHeading: 'اکثر پوچھے جانے والے سوالات',
    ctaHeading: 'محفوظ اور خالص خواتین ماحول میں دینی تعلیم کا آغاز کریں',
    ctaBody: 'مدرسۃ السالکات للبنات میں 2027 کے داخلے جاری ہیں — مسلکِ اعلیٰ حضرت اور فقہ حنفی کے مطابق خواتین اساتذہ کی زیرِ نگرانی آن لائن کلاسز۔',
    ctaWa: 'واٹس ایپ پر رابطہ کریں',
    ctaWaMsg: 'السلام علیکم، میں 2027 کے داخلے اور ٹرائل کلاس کے بارے میں پوچھنا چاہتی ہوں۔',
    ctaApply: 'آن لائن داخلہ فارم',
    ctaCourses: 'تمام 12 کورسز دیکھیں',
    footerRights: 'جملہ حقوق محفوظ ہیں۔',
    footerAddr: 'بینرباس روڈ، ہبلی، کرناٹک، انڈیا • پیر تا ہفتہ صبح 10 تا شام 7 بجے IST • واٹس ایپ:',
    ogLocale: 'ur_PK',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Amiri:wght@400;700&family=Inter:wght@400;500;600;700&display=swap',
    fontBody: "'Noto Nastaliq Urdu', 'Amiri', 'Inter', serif"
  },
  hi: {
    skip: 'मुख्य सामग्री पर जाएँ',
    topbarBadge: 'दाख़िले शुरू 2027',
    topbarRest: 'सिर्फ़ लड़कियों और महिलाओं के लिए • मसलक-ए-आला हज़रत',
    topbarApply: 'ऑनलाइन आवेदन',
    brandTitle: 'मदरसा-तुस-सालिकात लिल-बनात',
    brandSub: 'ऑनलाइन गर्ल्स मदरसा',
    nav: [
      { label: 'होम', href: '/hi/' },
      { label: 'कोर्स', href: '/hi/courses/' },
      { label: 'फ़ीस और समय', href: '/hi/fees-and-timings/' },
      { label: 'दाख़िला', href: '/hi/admissions/' },
      { label: 'सवाल-जवाब', href: '/hi/faq/' },
      { label: 'संपर्क', href: '/hi/contact/' },
      { label: 'English', href: '/' }
    ],
    waBtn: 'व्हाट्सएप संपर्क',
    waMsg: 'अस्सलामु अलैकुम, मुझे 2027 के दाख़िले के बारे में जानकारी चाहिए।',
    lastUpdatedLabel: 'अंतिम अपडेट:',
    reviewAffiliation: 'अहलुस सुन्नत वल जमात • मसलक-ए-आला हज़रत • फ़िक़्ह हनफ़ी',
    faqHeading: 'अक्सर पूछे जाने वाले सवाल',
    ctaHeading: 'महिलाओं के लिए सुरक्षित माहौल में दीनी तालीम शुरू करें',
    ctaBody: 'मदरसा-तुस-सालिकात लिल-बनात में 2027 के दाख़िले जारी हैं — मसलक-ए-आला हज़रत और फ़िक़्ह हनफ़ी के मुताबिक़ महिला उस्तादात की लाइव ऑनलाइन कक्षाएँ।',
    ctaWa: 'व्हाट्सएप पर बात करें',
    ctaWaMsg: 'अस्सलामु अलैकुम, मुझे 2027 के दाख़िले और ट्रायल क्लास के बारे में पूछना है।',
    ctaApply: 'ऑनलाइन आवेदन फॉर्म',
    ctaCourses: 'सभी 12 कोर्स देखें',
    footerRights: 'सर्वाधिकार सुरक्षित।',
    footerAddr: 'बन्नरबास रोड, हुबली, कर्नाटक, भारत • सोम–शनि सुबह 10 से शाम 7 IST • व्हाट्सएप:',
    ogLocale: 'hi_IN',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Cormorant+Garamond:wght@600;700&family=Amiri:wght@400;700&family=Inter:wght@400;500;600;700&display=swap',
    fontBody: "'Noto Sans Devanagari', 'Inter', sans-serif"
  }
};

function renderFaqSection(faqs = [], heading = 'Frequently Asked Questions') {
  if (!faqs.length) return '';
  const items = faqs.map((item, idx) => {
    const id = `faq-p2-${idx + 1}`;
    return `
      <details class="faq-details"${idx === 0 ? ' open' : ''}>
        <summary id="${id}-q">${item.q}</summary>
        <div class="faq-body" aria-labelledby="${id}-q">${item.a}</div>
      </details>`;
  }).join('\n');

  return `
    <section class="content-card faq-card" aria-labelledby="page-faq-title">
      <h2 id="page-faq-title">${escapeHtml(heading)}</h2>
      <div class="faq-list">${items}</div>
    </section>`;
}

function renderBreadcrumbs(breadcrumbs = [], baseUrl) {
  if (!breadcrumbs.length) return { html: '', jsonLd: null };
  const htmlItems = breadcrumbs.map((b, i) => {
    const isLast = i === breadcrumbs.length - 1;
    return isLast
      ? `<li aria-current="page">${escapeHtml(b.name)}</li>`
      : `<li><a href="${b.url}">${escapeHtml(b.name)}</a></li>`;
  }).join('<li class="sep" aria-hidden="true">›</li>');

  const jsonLd = {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      item: b.url.startsWith('http') ? b.url : `${baseUrl}${b.url}`
    }))
  };

  return {
    html: `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${htmlItems}</ol></nav>`,
    jsonLd
  };
}

function renderLangSwitchHtml(resolvedPath, currentLang) {
  const enPath = getBaseEnPath(resolvedPath);
  const hasLocalized = LOCALIZED_ROUTES.includes(enPath);
  const urHref = hasLocalized ? (enPath === '/' ? '/ur/' : `/ur${enPath}`) : '/ur/';
  const hiHref = hasLocalized ? (enPath === '/' ? '/hi/' : `/hi${enPath}`) : '/hi/';
  return `
    <div class="page-lang-switch" role="group" aria-label="Language navigation">
      <a href="${enPath}" class="${currentLang === 'en' ? 'is-active' : ''}" hreflang="en">EN</a>
      <a href="${urHref}" class="${currentLang === 'ur' ? 'is-active' : ''}" hreflang="ur">UR</a>
      <a href="${hiHref}" class="${currentLang === 'hi' ? 'is-active' : ''}" hreflang="hi">HI</a>
      <a href="/?lang=ar" title="العربية (Home)">AR</a>
      <a href="/?lang=kn" title="ಕನ್ನಡ (Home)">ಕ</a>
    </div>`;
}

function renderPage({
  site,
  title,
  description,
  canonicalPath,
  path: pagePath,
  lang = 'en',
  h1,
  eyebrow = 'Madarsa Tus Salikat Lil Banat',
  heroSubtitle = '',
  heroArabic = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  breadcrumbs = [],
  bodyHtml = '',
  faqs = [],
  lastUpdated = '',
  lastUpdatedIso = '',
  scholarReviewNote = '',
  ogType = 'website',
  schemaExtras = [],
  extraCss = '',
  extraScript = '',
  index = false,
  preview = false
}) {
  const resolvedPath = canonicalPath || pagePath;
  if (!resolvedPath || !resolvedPath.startsWith('/')) {
    throw new Error(`Invalid or missing canonical path: ${resolvedPath}`);
  }
  if (!lastUpdated || !lastUpdatedIso) {
    throw new Error(`Missing data-driven lastUpdated/lastUpdatedIso for ${resolvedPath}`);
  }

  const copy = CHROME_COPY[lang] || CHROME_COPY.en;
  const dir = lang === 'ur' ? 'rtl' : 'ltr';
  const baseUrl = site.baseUrl.replace(/\/$/, '');
  const fullCanonical = `${baseUrl}${resolvedPath}`;
  const officialEmail = site.contact.email;
  const waUrl = site.contact.whatsappUrl;

  const rawBlob = [
    eyebrow,
    heroSubtitle,
    bodyHtml,
    scholarReviewNote,
    ...(faqs || []).map(f => `${f.q} ${f.a}`)
  ].join('\n');
  const hasUstadhaReviewTodo = /TODO-REVIEW-BY-USTADHA/.test(rawBlob);
  const effectiveIndex = Boolean(index) && !hasUstadhaReviewTodo;
  const robots = effectiveIndex
    ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    : 'noindex';

  const sanitize = str => (preview ? str : stripPublicMarkers(str));
  const cleanEyebrow = sanitize(eyebrow);
  const cleanHeroSub = sanitize(heroSubtitle);
  const cleanBodyHtml = sanitize(bodyHtml);
  const cleanFaqs = (faqs || []).map(f => ({ q: sanitize(f.q), a: sanitize(f.a) }));

  const { html: bcHtml, jsonLd: bcJsonLd } = renderBreadcrumbs(breadcrumbs, baseUrl);
  const hreflangTags = getHreflangLinks(resolvedPath, baseUrl)
    .map(l => `<link rel="alternate" hreflang="${l.hreflang}" href="${l.href}">`)
    .join('\n');

  const orgSchema = {
    '@type': 'EducationalOrganization',
    '@id': `${baseUrl}/#organization`,
    name: site.name,
    alternateName: site.nameArabic,
    url: `${baseUrl}/`,
    logo: `${baseUrl}/assets/og-cover.png`,
    telephone: '+91-63669-19122',
    email: officialEmail,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bannarbas Road',
      addressLocality: 'Hubli',
      addressRegion: 'Karnataka',
      addressCountry: 'IN'
    },
    sameAs: [
      site.contact.social.telegram,
      site.contact.social.instagram,
      site.contact.social.youtube,
      site.contact.whatsappUrl,
      site.contact.social.whatsappChannel
    ]
  };

  const graph = [orgSchema];
  if (bcJsonLd) graph.push(bcJsonLd);
  if (cleanFaqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: cleanFaqs.map(f => ({
        '@type': 'Question',
        name: f.q.replace(/<[^>]+>/g, ''),
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a.replace(/<[^>]+>/g, '')
        }
      }))
    });
  }
  if (Array.isArray(schemaExtras) && schemaExtras.length) {
    const cleanExtras = preview
      ? schemaExtras
      : JSON.parse(stripPublicMarkers(JSON.stringify(schemaExtras)));
    graph.push(...cleanExtras);
  }

  const ldJson = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);

  const reviewBar = preview && scholarReviewNote
    ? `<div class="meta-review-bar">
         <span><strong>${escapeHtml(copy.lastUpdatedLabel)}</strong> <time datetime="${lastUpdatedIso}">${escapeHtml(lastUpdated)}</time></span>
         <span class="review-pill">${escapeHtml(scholarReviewNote)}</span>
       </div>`
    : `<div class="meta-review-bar">
         <span><strong>${escapeHtml(copy.lastUpdatedLabel)}</strong> <time datetime="${lastUpdatedIso}">${escapeHtml(lastUpdated)}</time></span>
         <span>${escapeHtml(copy.reviewAffiliation)}</span>
       </div>`;

  const navHtml = copy.nav.map(n => `<a href="${n.href}">${escapeHtml(n.label)}</a>`).join('\n      ');
  const homePath = lang === 'en' ? '/' : `/${lang}/`;
  const coursesPath = lang === 'en' ? '/courses/' : `/${lang}/courses/`;
  const admissionsPath = lang === 'en' ? '/admissions/' : `/${lang}/admissions/`;
  const feesPath = lang === 'en' ? '/fees-and-timings/' : `/${lang}/fees-and-timings/`;
  const faqPath = lang === 'en' ? '/faq/' : `/${lang}/faq/`;
  const contactPath = lang === 'en' ? '/contact/' : `/${lang}/contact/`;

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<meta name="author" content="${escapeHtml(site.name)}">
<meta name="robots" content="${robots}">
<meta name="google-site-verification" content="M4oRZv-xIpbtOF2ljZ_id3zgZMfJuk9Yrakt2lxqq7Y">

<link rel="canonical" href="${fullCanonical}">
${hreflangTags}

<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${escapeHtml(site.name)}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${fullCanonical}">
<meta property="og:image" content="${baseUrl}/assets/og-cover.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escapeHtml(site.name)}">
<meta property="og:locale" content="${copy.ogLocale}">

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
<meta name="twitter:image" content="${baseUrl}/assets/og-cover.png">
<meta name="twitter:image:alt" content="${escapeHtml(site.name)}">

<meta name="theme-color" content="#0B3D2E">
<link rel="manifest" href="/manifest.json">
<link rel="stylesheet" href="/assets/native-animations.css" media="print" onload="this.media='all'">
<link rel="stylesheet" href="/assets/unique-features.css" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="/assets/native-animations.css"><link rel="stylesheet" href="/assets/unique-features.css"></noscript>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='48' fill='%230B3D2E'/%3E%3Ctext x='50' y='62' font-size='50' text-anchor='middle' fill='%23C9A24B'%3E%D8%B3%3C/text%3E%3C/svg%3E">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="${copy.fontUrl}">
<link href="${copy.fontUrl}" rel="stylesheet" media="print" onload="this.media='all'">
<noscript><link href="${copy.fontUrl}" rel="stylesheet"></noscript>

<script type="application/ld+json">
${ldJson}
</script>

<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
(function(){
  var loaded = false;
  function loadGA(){
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-3F754EQZGL';
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', 'G-3F754EQZGL');
  }
  window.addEventListener('load', function(){
    if ('requestIdleCallback' in window) requestIdleCallback(loadGA, { timeout: 2500 });
    else setTimeout(loadGA, 1800);
  }, { once: true });
  ['pointerdown', 'keydown', 'scroll'].forEach(function(evt){
    window.addEventListener(evt, loadGA, { once: true, passive: true });
  });
})();
</script>

<style>
:root{
  --emerald:#0B3D2E;
  --emerald-deep:#082B20;
  --gold:#C9A24B;
  --gold-accessible:#7A580A;
  --gold-light:#E2C77F;
  --ivory:#FAF7F1;
  --cream:#F3ECE0;
  --charcoal:#1C1C1C;
  --charcoal-soft:#4A4A45;
  --white:#FFFFFF;
  --border-gold:rgba(201,162,75,0.4);
  --border-soft:rgba(11,61,46,0.12);
  --font-display:'Cormorant Garamond', Georgia, serif;
  --font-body:${copy.fontBody};
  --font-arabic:'Amiri', serif;
}
*{box-sizing:border-box;margin:0;padding:0;}
body{
  font-family:var(--font-body);
  color:var(--charcoal);
  background:var(--ivory);
  line-height:${lang === 'ur' ? '2.05' : '1.72'};
  -webkit-font-smoothing:antialiased;
}
.skip-link{position:absolute;left:-9999px;top:0;background:var(--gold);color:var(--emerald-deep);padding:8px 14px;font-weight:700;z-index:200;}
.skip-link:focus{left:12px;top:12px;}
.topbar-notice{
  background:var(--emerald-deep);
  color:var(--ivory);
  font-size:0.82rem;
  text-align:center;
  padding:8px 16px;
  border-bottom:1px solid rgba(201,162,75,0.28);
}
.topbar-notice strong{color:var(--gold-light);}
.topbar-notice a{color:var(--gold-light);text-decoration:underline;margin:0 6px;}
.site-header{
  background:rgba(250,247,241,0.96);
  backdrop-filter:blur(10px);
  border-bottom:1px solid var(--border-soft);
  position:sticky;
  top:0;
  z-index:100;
}
.nav-inner{
  max-width:1200px;
  margin:0 auto;
  padding:12px 22px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:14px;
  flex-wrap:wrap;
}
.brand{
  display:flex;
  align-items:center;
  gap:10px;
  text-decoration:none;
  color:var(--emerald-deep);
}
.brand-title{font-family:var(--font-display);font-weight:700;font-size:1.18rem;line-height:1.15;}
.brand-sub{font-size:0.72rem;color:var(--gold-accessible);font-weight:700;letter-spacing:0.04em;}
.nav-links{display:flex;gap:14px;align-items:center;flex-wrap:wrap;}
.nav-links a{text-decoration:none;color:var(--charcoal);font-size:0.88rem;font-weight:500;}
.nav-links a:hover,.nav-links a:focus-visible{color:var(--emerald);text-decoration:underline;}
.nav-right{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.page-lang-switch{display:inline-flex;border:1px solid var(--border-gold);border-radius:18px;overflow:hidden;background:var(--white);}
.page-lang-switch a{padding:4px 9px;font-size:0.76rem;font-weight:700;color:var(--emerald-deep);text-decoration:none;border-right:1px solid var(--border-soft);}
.page-lang-switch a:last-child{border-right:none;}
.page-lang-switch a.is-active{background:var(--emerald);color:var(--white);}
.btn-gold{
  display:inline-flex;align-items:center;gap:6px;
  background:linear-gradient(135deg,#C9A24B,#A37F2D);
  color:#06261C;padding:9px 18px;border-radius:24px;
  text-decoration:none;font-weight:700;font-size:0.86rem;border:none;cursor:pointer;
}
.btn-outline-dark{
  display:inline-flex;align-items:center;gap:6px;
  border:1.5px solid var(--emerald);color:var(--emerald-deep);
  background:transparent;padding:9px 18px;border-radius:24px;
  text-decoration:none;font-weight:700;font-size:0.86rem;
}
.hero{
  background:linear-gradient(135deg,var(--emerald-deep) 0%,var(--emerald) 100%);
  color:var(--white);
  padding:46px 24px 40px;
  text-align:center;
  border-bottom:3px solid var(--gold);
}
.hero-tag{
  display:inline-block;padding:4px 14px;border:1px solid var(--gold);
  border-radius:20px;font-size:0.78rem;font-weight:600;
  color:var(--gold-light);margin-bottom:12px;
}
.hero-arabic{font-family:var(--font-arabic);font-size:1.85rem;color:var(--gold-light);margin-bottom:8px;}
.hero h1{
  font-family:${lang === 'en' ? 'var(--font-display)' : 'var(--font-body)'};
  font-size:clamp(1.85rem,3.8vw,2.7rem);
  font-weight:700;line-height:${lang === 'ur' ? '1.6' : '1.2'};max-width:880px;margin:0 auto 12px;
}
.hero p.lead{max-width:740px;margin:0 auto;color:rgba(255,255,255,0.92);font-size:1.02rem;}
.container{max-width:980px;margin:0 auto;padding:28px 20px 64px;}
.breadcrumbs{margin-bottom:16px;font-size:0.84rem;color:var(--charcoal-soft);}
.breadcrumbs ol{list-style:none;display:flex;flex-wrap:wrap;gap:6px;align-items:center;}
.breadcrumbs a{color:var(--emerald);text-decoration:none;font-weight:600;}
.breadcrumbs a:hover{text-decoration:underline;}
.meta-review-bar{
  display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;
  background:var(--cream);border:1px solid var(--border-gold);
  border-radius:10px;padding:10px 16px;margin-bottom:24px;font-size:0.84rem;
}
.review-pill{
  background:rgba(11,61,46,0.09);color:var(--emerald-deep);
  padding:3px 10px;border-radius:12px;font-weight:600;font-size:0.78rem;
}
.content-card{
  background:var(--white);
  border:1px solid var(--border-soft);
  border-radius:14px;
  padding:28px;
  margin-bottom:24px;
  box-shadow:0 4px 18px rgba(11,61,46,0.04);
}
.content-card h2{
  font-family:${lang === 'en' ? 'var(--font-display)' : 'var(--font-body)'};
  font-size:1.6rem;color:var(--emerald-deep);
  margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid var(--border-soft);
}
.content-card h3{font-size:1.1rem;color:var(--emerald-deep);margin:18px 0 8px;}
.content-card p{margin-bottom:14px;color:var(--charcoal);}
.content-card ul,.content-card ol{margin:8px 0 16px;${dir === 'rtl' ? 'margin-right:22px;' : 'margin-left:22px;'}}
.content-card li{margin-bottom:8px;}
.arabic-callout{
  background:var(--ivory);border-right:4px solid var(--gold);border-left:4px solid var(--emerald);
  padding:16px 20px;border-radius:8px;margin:16px 0;text-align:center;
}
.arabic-callout .ar{font-family:var(--font-arabic);font-size:1.6rem;color:var(--emerald-deep);line-height:2;}
.arabic-callout .tr{font-size:0.9rem;color:var(--charcoal-soft);font-style:italic;margin-top:6px;}
.info-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin:16px 0;}
.info-box{background:var(--ivory);border:1px solid var(--border-gold);border-radius:10px;padding:16px;}
.info-box small{display:block;font-size:0.74rem;color:var(--gold-accessible);font-weight:700;margin-bottom:4px;}
.info-box strong{color:var(--emerald-deep);font-size:1rem;}
.table-wrap{overflow-x:auto;margin:14px 0;}
.data-table{width:100%;border-collapse:collapse;font-size:0.9rem;}
.data-table th{background:var(--emerald-deep);color:var(--white);padding:11px 12px;text-align:${dir === 'rtl' ? 'right' : 'left'};}
.data-table td{padding:11px 12px;border-bottom:1px solid var(--border-soft);vertical-align:top;text-align:${dir === 'rtl' ? 'right' : 'left'};}
.faq-details{border-bottom:1px solid var(--border-soft);padding:12px 0;}
.faq-details:last-child{border-bottom:none;}
.faq-details summary{cursor:pointer;font-weight:600;color:var(--emerald-deep);list-style:none;display:flex;justify-content:space-between;align-items:center;}
.faq-details summary::after{content:'+';font-size:1.2rem;color:var(--gold-accessible);font-weight:700;}
.faq-details[open] summary::after{content:'−';}
.faq-body{padding-top:10px;color:var(--charcoal-soft);font-size:0.95rem;}
.cta-banner{
  background:linear-gradient(135deg,var(--emerald-deep),var(--emerald));
  color:var(--white);padding:32px 24px;border-radius:14px;text-align:center;
  border:2px solid var(--gold);margin-top:28px;
}
.cta-banner h2{font-family:${lang === 'en' ? 'var(--font-display)' : 'var(--font-body)'};font-size:1.7rem;margin-bottom:10px;color:var(--gold-light);border:none;}
.cta-banner p{color:rgba(255,255,255,0.9);max-width:660px;margin:0 auto 20px;}
.cta-actions{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;}
.related-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;}
.related-links a{
  background:var(--ivory);border:1px solid var(--border-gold);color:var(--emerald-deep);
  padding:6px 14px;border-radius:18px;text-decoration:none;font-size:0.84rem;font-weight:600;
}
.related-links a:hover{background:var(--cream);}
footer{
  background:var(--emerald-deep);color:rgba(255,255,255,0.86);
  padding:42px 20px;font-size:0.86rem;border-top:2px solid var(--gold);text-align:center;
}
footer a{color:var(--gold-light);text-decoration:none;margin:0 6px;}
footer a:hover{text-decoration:underline;}
@media (max-width:780px){
  .nav-links{display:none;}
  .content-card{padding:20px;}
}
${extraCss}
</style>
</head>
<body>
<a href="#main-content" class="skip-link">${escapeHtml(copy.skip)}</a>
<div class="topbar-notice">
  <strong>${escapeHtml(copy.topbarBadge)}</strong> • ${escapeHtml(copy.topbarRest)}
  <a href="${admissionsPath}">${escapeHtml(copy.topbarApply)}</a>
  <a href="${waUrl}" target="_blank" rel="noopener">WhatsApp ${escapeHtml(site.contact.phoneDisplay)}</a>
</div>
<header class="site-header" role="banner">
  <div class="nav-inner">
    <a href="${homePath}" class="brand" aria-label="${escapeHtml(site.name)}">
      <svg width="38" height="38" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="47" stroke="#0B3D2E" stroke-width="2"/>
        <circle cx="50" cy="50" r="38" fill="#0B3D2E"/>
        <rect x="42" y="42" width="16" height="16" stroke="#E2C77F" stroke-width="1.5"/>
        <circle cx="50" cy="50" r="3.5" fill="#E2C77F"/>
      </svg>
      <div>
        <div class="brand-title">${escapeHtml(copy.brandTitle)}</div>
        <div class="brand-sub">${escapeHtml(copy.brandSub)}</div>
      </div>
    </a>
    <nav class="nav-links" aria-label="Primary navigation">
      ${navHtml}
    </nav>
    <div class="nav-right">
      ${renderLangSwitchHtml(resolvedPath, lang)}
      <a href="${waUrl}?text=${encodeURIComponent(copy.waMsg)}" target="_blank" rel="noopener" class="btn-gold">${escapeHtml(copy.waBtn)}</a>
    </div>
  </div>
</header>

<section class="hero">
  <span class="hero-tag">${escapeHtml(cleanEyebrow)}</span>
  <div class="hero-arabic" lang="ar" dir="rtl">${escapeHtml(heroArabic)}</div>
  <h1>${escapeHtml(h1)}</h1>
  ${cleanHeroSub ? `<p class="lead">${escapeHtml(cleanHeroSub)}</p>` : ''}
</section>

<main id="main-content" class="container">
  ${bcHtml}
  ${reviewBar}
  ${cleanBodyHtml}
  ${renderFaqSection(cleanFaqs, copy.faqHeading)}

  <section class="cta-banner" aria-label="Admissions Call to Action">
    <h2>${escapeHtml(copy.ctaHeading)}</h2>
    <p>${escapeHtml(copy.ctaBody)}</p>
    <div class="cta-actions">
      <a href="${waUrl}?text=${encodeURIComponent(copy.ctaWaMsg)}" target="_blank" rel="noopener" class="btn-gold">${escapeHtml(copy.ctaWa)}</a>
      <a href="${admissionsPath}" style="border:1.5px solid #E2C77F;color:#FFFFFF;padding:9px 18px;border-radius:24px;text-decoration:none;font-weight:700;font-size:0.86rem;">${escapeHtml(copy.ctaApply)}</a>
      <a href="${coursesPath}" style="border:1.5px solid rgba(255,255,255,0.5);color:#FFFFFF;padding:9px 18px;border-radius:24px;text-decoration:none;font-weight:600;font-size:0.86rem;">${escapeHtml(copy.ctaCourses)}</a>
    </div>
  </section>
</main>

<footer>
  <p>&copy; <span class="js-year">2027</span> ${escapeHtml(site.name)}. ${escapeHtml(copy.footerRights)}</p>
  <p style="margin-top:6px;">${escapeHtml(copy.footerAddr)} ${escapeHtml(site.contact.phoneDisplay)} • ${escapeHtml(officialEmail)}</p>
  <p style="margin-top:10px;">
    <a href="${homePath}">${escapeHtml(copy.nav[0].label)}</a> |
    <a href="${coursesPath}">${escapeHtml(copy.nav[1].label)}</a> |
    <a href="${feesPath}">${escapeHtml(copy.nav[2].label)}</a> |
    <a href="${admissionsPath}">${escapeHtml(copy.nav[3].label)}</a> |
    <a href="${faqPath}">${escapeHtml(copy.nav[4].label)}</a> |
    <a href="${contactPath}">${escapeHtml(lang === 'en' ? 'Contact' : (lang === 'ur' ? 'رابطہ' : 'संपर्क'))}</a> |
    <a href="/privacy-policy/">Privacy</a> |
    <a href="/terms/">Terms</a> |
    <a href="/donation-policy/">Donation Policy</a>
  </p>
</footer>

<script>
document.querySelectorAll('.js-year').forEach(function(e){e.textContent=String(Math.max(2027,new Date().getFullYear()));});
</script>
${extraScript}
<script src="/assets/native-animations.js" defer></script>
<script src="/assets/unique-features.js" defer></script>
<script src="/assets/pwa-install.js" defer></script>
</body>
</html>`;
}

module.exports = {
  LOCALIZED_ROUTES,
  loadSiteData,
  renderPage,
  escapeHtml,
  stripPublicMarkers,
  getHreflangLinks
};
