const fs = require('fs');
const path = require('path');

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

function stripReviewMarkers(str = '') {
  return String(str)
    .replace(/\s*\[TODO-REVIEW-BY-USTADHA[^\]]*\]/g, '')
    .replace(/\s*\(TODO-REVIEW-BY-USTADHA[^)]*\)/g, '');
}

function renderFaqSection(faqs = []) {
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
      <h2 id="page-faq-title">Frequently Asked Questions</h2>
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

function renderPage({
  site,
  title,
  description,
  canonicalPath,
  path: pagePath,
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
  const baseUrl = site.baseUrl.replace(/\/$/, '');
  const fullCanonical = `${baseUrl}${resolvedPath}`;
  const displayEmail = 'madrastussalikatlilbanat@gmail.com'; // TODO-CONFIRM vs data/site.json
  const waUrl = site.contact.whatsappUrl;

  const rawBlob = [
    bodyHtml,
    scholarReviewNote,
    ...(faqs || []).map(f => `${f.q} ${f.a}`)
  ].join('\n');
  const hasUstadhaReviewTodo = /TODO-REVIEW-BY-USTADHA/.test(rawBlob);
  const effectiveIndex = Boolean(index) && !hasUstadhaReviewTodo;
  const robots = effectiveIndex
    ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    : 'noindex';

  const sanitize = str => (preview ? str : stripReviewMarkers(str));
  const cleanBodyHtml = sanitize(bodyHtml);
  const cleanFaqs = (faqs || []).map(f => ({ q: sanitize(f.q), a: sanitize(f.a) }));

  const { html: bcHtml, jsonLd: bcJsonLd } = renderBreadcrumbs(breadcrumbs, baseUrl);

  const orgSchema = {
    '@type': 'EducationalOrganization',
    '@id': `${baseUrl}/#organization`,
    name: site.name,
    alternateName: site.nameArabic,
    url: `${baseUrl}/`,
    logo: `${baseUrl}/assets/og-cover.png`,
    telephone: '+91-63669-19122',
    email: displayEmail,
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
    graph.push(...schemaExtras);
  }

  const ldJson = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);

  const reviewBar = preview && scholarReviewNote
    ? `<div class="meta-review-bar">
         <span><strong>Last updated:</strong> <time datetime="${lastUpdatedIso}">${escapeHtml(lastUpdated)}</time></span>
         <span class="review-pill">${escapeHtml(scholarReviewNote)}</span>
       </div>`
    : `<div class="meta-review-bar">
         <span><strong>Last updated:</strong> <time datetime="${lastUpdatedIso}">${escapeHtml(lastUpdated)}</time></span>
         <span>Ahlus Sunnah wal Jama'ah • Maslak Aala Hazrat • Hanafi Fiqh</span>
       </div>`;

  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-3F754EQZGL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-3F754EQZGL');
</script>

<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<meta name="author" content="${escapeHtml(site.name)}">
<meta name="robots" content="${robots}">
<meta name="google-site-verification" content="M4oRZv-xIpbtOF2ljZ_id3zgZMfJuk9Yrakt2lxqq7Y">

<link rel="canonical" href="${fullCanonical}">

<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${escapeHtml(site.name)}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${fullCanonical}">
<meta property="og:image" content="${baseUrl}/assets/og-cover.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_IN">

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
<meta name="twitter:image" content="${baseUrl}/assets/og-cover.png">

<meta name="theme-color" content="#0B3D2E">
<link rel="manifest" href="/manifest.json">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='48' fill='%230B3D2E'/%3E%3Ctext x='50' y='62' font-size='50' text-anchor='middle' fill='%23C9A24B'%3E%D8%B3%3C/text%3E%3C/svg%3E">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;500;600;700&family=Amiri:wght@400;700&display=swap" rel="stylesheet">

<script type="application/ld+json">
${ldJson}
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
  --font-body:'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-arabic:'Amiri', serif;
}
*{box-sizing:border-box;margin:0;padding:0;}
body{
  font-family:var(--font-body);
  color:var(--charcoal);
  background:var(--ivory);
  line-height:1.72;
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
.topbar-notice a{color:var(--gold-light);text-decoration:underline;margin-left:8px;}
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
  gap:16px;
}
.brand{
  display:flex;
  align-items:center;
  gap:10px;
  text-decoration:none;
  color:var(--emerald-deep);
}
.brand-title{font-family:var(--font-display);font-weight:700;font-size:1.18rem;line-height:1.1;}
.brand-sub{font-size:0.72rem;color:var(--gold-accessible);font-weight:700;letter-spacing:0.06em;text-transform:uppercase;}
.nav-links{display:flex;gap:18px;align-items:center;flex-wrap:wrap;}
.nav-links a{text-decoration:none;color:var(--charcoal);font-size:0.88rem;font-weight:500;}
.nav-links a:hover,.nav-links a:focus-visible{color:var(--emerald);text-decoration:underline;}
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
  border-radius:20px;font-size:0.76rem;font-weight:600;
  color:var(--gold-light);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:12px;
}
.hero-arabic{font-family:var(--font-arabic);font-size:1.85rem;color:var(--gold-light);margin-bottom:8px;}
.hero h1{
  font-family:var(--font-display);
  font-size:clamp(2rem,4vw,2.9rem);
  font-weight:700;line-height:1.15;max-width:860px;margin:0 auto 12px;
}
.hero p.lead{max-width:740px;margin:0 auto;color:rgba(255,255,255,0.9);font-size:1.02rem;}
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
  font-family:var(--font-display);font-size:1.7rem;color:var(--emerald-deep);
  margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid var(--border-soft);
}
.content-card h3{font-size:1.12rem;color:var(--emerald-deep);margin:18px 0 8px;}
.content-card p{margin-bottom:14px;color:var(--charcoal);}
.content-card ul,.content-card ol{margin:8px 0 16px 22px;}
.content-card li{margin-bottom:8px;}
.arabic-callout{
  background:var(--ivory);border-right:4px solid var(--gold);border-left:4px solid var(--emerald);
  padding:16px 20px;border-radius:8px;margin:16px 0;text-align:center;
}
.arabic-callout .ar{font-family:var(--font-arabic);font-size:1.6rem;color:var(--emerald-deep);line-height:2;}
.arabic-callout .tr{font-size:0.9rem;color:var(--charcoal-soft);font-style:italic;margin-top:6px;}
.info-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin:16px 0;}
.info-box{background:var(--ivory);border:1px solid var(--border-gold);border-radius:10px;padding:16px;}
.info-box small{display:block;text-transform:uppercase;letter-spacing:0.06em;font-size:0.72rem;color:var(--gold-accessible);font-weight:700;margin-bottom:4px;}
.info-box strong{color:var(--emerald-deep);font-size:1rem;}
.table-wrap{overflow-x:auto;margin:14px 0;}
.data-table{width:100%;border-collapse:collapse;font-size:0.9rem;}
.data-table th{background:var(--emerald-deep);color:var(--white);padding:11px 12px;text-align:left;}
.data-table td{padding:11px 12px;border-bottom:1px solid var(--border-soft);vertical-align:top;}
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
.cta-banner h2{font-family:var(--font-display);font-size:1.85rem;margin-bottom:10px;color:var(--gold-light);border:none;}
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
<a href="#main-content" class="skip-link">Skip to main content</a>
<div class="topbar-notice">
  <strong>Admissions Open 2027</strong> • Exclusively for Girls &amp; Women • Maslak Aala Hazrat
  <a href="/admissions/">Apply / Free Demo</a>
  <a href="${waUrl}" target="_blank" rel="noopener">WhatsApp ${escapeHtml(site.contact.phoneDisplay)}</a>
</div>
<header class="site-header" role="banner">
  <div class="nav-inner">
    <a href="/" class="brand" aria-label="Madarsa Tus Salikat Lil Banat Home">
      <svg width="38" height="38" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="47" stroke="#0B3D2E" stroke-width="2"/>
        <circle cx="50" cy="50" r="38" fill="#0B3D2E"/>
        <rect x="42" y="42" width="16" height="16" stroke="#E2C77F" stroke-width="1.5"/>
        <circle cx="50" cy="50" r="3.5" fill="#E2C77F"/>
      </svg>
      <div>
        <div class="brand-title">Madarsa Tus Salikat</div>
        <div class="brand-sub">Lil Banat • Online Girls Madrasa</div>
      </div>
    </a>
    <nav class="nav-links" aria-label="Primary navigation">
      <a href="/">Home</a>
      <a href="/courses/">Courses</a>
      <a href="/ustadhas/">Ustadahs</a>
      <a href="/fees-and-timings/">Fees &amp; Timings</a>
      <a href="/admissions/">Admissions</a>
      <a href="/hajj-umrah-guide.html">Guides</a>
      <a href="/donate/">Donate</a>
      <a href="/contact/">Contact</a>
    </nav>
    <a href="${waUrl}?text=${encodeURIComponent('Assalamu Alaikum, I would like to inquire about 2027 admissions.')}" target="_blank" rel="noopener" class="btn-gold">WhatsApp Inquiry</a>
  </div>
</header>

<section class="hero">
  <span class="hero-tag">${escapeHtml(eyebrow)}</span>
  <div class="hero-arabic" lang="ar" dir="rtl">${escapeHtml(heroArabic)}</div>
  <h1>${escapeHtml(h1)}</h1>
  ${heroSubtitle ? `<p class="lead">${escapeHtml(heroSubtitle)}</p>` : ''}
</section>

<main id="main-content" class="container">
  ${bcHtml}
  ${reviewBar}
  ${cleanBodyHtml}
  ${renderFaqSection(cleanFaqs)}

  <section class="cta-banner" aria-label="Admissions Call to Action">
    <h2>Start Sacred Learning in a Safe, Girls-Only Environment</h2>
    <p>Admissions Open 2027 at Madarsa Tus Salikat Lil Banat — live online classes taught by female Ustadahs under Maslak Aala Hazrat &amp; Hanafi Fiqh. Book a free demo class today.</p>
    <div class="cta-actions">
      <a href="${waUrl}?text=${encodeURIComponent('Assalamu Alaikum, I would like to book a free demo class for 2027 admissions.')}" target="_blank" rel="noopener" class="btn-gold">💬 Book Free Demo on WhatsApp</a>
      <a href="/admissions/" style="border:1.5px solid #E2C77F;color:#FFFFFF;padding:9px 18px;border-radius:24px;text-decoration:none;font-weight:700;font-size:0.86rem;">Online Admission Form</a>
      <a href="/courses/" style="border:1.5px solid rgba(255,255,255,0.5);color:#FFFFFF;padding:9px 18px;border-radius:24px;text-decoration:none;font-weight:600;font-size:0.86rem;">View All 12 Courses</a>
    </div>
  </section>
</main>

<footer>
  <p>&copy; <span class="js-year">2027</span> ${escapeHtml(site.name)}. All Rights Reserved.</p>
  <p style="margin-top:6px;">Bannarbas Road, Hubli, Karnataka, India • Mon–Sat 10:00 AM–7:00 PM IST • WhatsApp: ${escapeHtml(site.contact.phoneDisplay)}</p>
  <p style="margin-top:10px;">
    <a href="/">Home</a> |
    <a href="/courses/">Courses</a> |
    <a href="/about/">About</a> |
    <a href="/ustadhas/">Ustadahs</a> |
    <a href="/fees-and-timings/">Fees &amp; Timings</a> |
    <a href="/faq/">FAQ</a> |
    <a href="/trust.html">Trust &amp; Governance</a> |
    <a href="/privacy-policy/">Privacy</a> |
    <a href="/terms/">Terms</a> |
    <a href="/donation-policy/">Donation Policy</a>
  </p>
</footer>

<script>
document.querySelectorAll('.js-year').forEach(function(e){e.textContent=String(Math.max(2027,new Date().getFullYear()));});
</script>
${extraScript}
<script src="/assets/pwa-install.js" defer></script>
</body>
</html>`;
}

module.exports = {
  loadSiteData,
  renderPage,
  escapeHtml,
  stripReviewMarkers
};
