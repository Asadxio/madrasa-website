# SEO & Technical Overhaul Audit (`SEO_AUDIT.md`)

**Target Site:** `https://mslb.nooreharam.com/` (Madarsa Tus Salikat Lil Banat)  
**Audit Date:** December 6, 2026  
**Scope:** Complete pre-edit baseline audit (Phase 0) covering page inventory, thin content, hard-coded values (years, Hijri dates, prayer times, Zakat rates, counters, contacts, courses), content inconsistencies, Core Web Vitals / Lighthouse metrics, and technical SEO gaps.

---

## 1. Executive Summary & Page Counts

* **Total `.html` files in repository root:** `13`
  * **Publicly reachable content pages:** `11` (`/` homepage + `8` guide/tool pages + `trust.html` + `verify.html` added in commit `a9b31a2`)
  * **Utility / verification files:** `2` (`404.html`, `google7ebfe9198d39d999.html`)
* **Thin content pages (`< 400` rendered body words):** `2` content pages + `1` utility page:
  * `/islamic-quiz.html` (`233` words)
  * `/verify.html` (`124` words)
  * `/404.html` (`42` words — error page)
* **Pages requiring SEO / 2027 remediation:** **12 of 12** content/error pages (`11` content pages + `404.html`). Every guide and homepage exceeds `<title>` (60 chars) and/or `<meta name="description">` (160 chars) limits, retains deprecated `<meta name="keywords">`, lacks standalone indexable language trees (`/ur/`, `/hi/`, `/ar/`, `/kn/`), or holds stale `2026` dates.
* **Single-page anchor sections (NOT separately indexable):** `index.html` currently embeds `16` `<section id="...">` blocks (`#home`, `#about`, `#leadership`, `#courses`, `#timings-fees`, `#ustadahs`, `#app`, `#admissions`, `#studentlife`, `#achievements`, `#gallery`, `#donate`, `#vision2030`, `#faq`, `#contact`, `#legal`) plus `3` nested policy anchors (`#privacy-policy`, `#terms-of-service`, `#donation-policy`). None of these have standalone URLs.
* **Working-tree note (important):** Before this audit, uncommitted edits in the local working tree (`scripts/apply-phase2.js`) updated `index.html` course cards and JSON-LD, created `data/*.json`, and **accidentally stripped** the `.app-store-row` APK button and `.phone-mockup` markup inside `#app` (`index.html:4394-4405`). This must be cleanly restored and fixed in Phase 1.

---

## 2. Complete Page Inventory

*Word counts measure stripped visible text (excluding `<script>`, `<style>`, `<svg>`, HTML tags).*

| Route / File | Full URL | `<title>` (Chars) | Meta Description (Chars) | H1 | Approx. Words | In `sitemap.xml`? |
|---|---|---|---|---|---:|:---:|
| `/` (`index.html`) | `https://mslb.nooreharam.com/` | `Madarsa Tus Salikat Lil Banat — Online Islamic Girls Madrasa \| Darse Nizami & Islamic Studies` (`97` — too long) | `Official website of Madarsa Tus Salikat Lil Banat...` (`262` — too long) | `Madarsa Tus Salikat Lil Banat` (`1`) | ~4,838 | Yes |
| `/hajj-umrah-guide.html` | `https://mslb.nooreharam.com/hajj-umrah-guide.html` | `Complete Umrah & Hajj Guide for Women & Families \| Madarsa Tus Salikat Lil Banat` (`88` — too long) | `...` (`206` — too long) | `The Complete Umrah & Hajj Guide for Women & Families` (`1`) | ~838 | Yes |
| `/womens-namaz-guide.html` | `https://mslb.nooreharam.com/womens-namaz-guide.html` | `Complete Step-by-Step Namaz Guide for Women (Hanafi) \| Madarsa Tus Salikat Lil Banat` (`84` — too long) | `...` (`210` — too long) | `Complete Step-by-Step Namaz Guide for Women` (`1`) | ~1,142 | Yes |
| `/womens-hijab-guide.html` | `https://mslb.nooreharam.com/womens-hijab-guide.html` | `Women's Shar'i Hijab & Mahram Guide (شرعی پردہ و محرم گائیڈ) \| Madarsa Tus Salikat` (`86` — too long) | `...` (`218` — too long) | `Women's Shar'i Hijab, Satr & Mahram Guide` (`1`) | ~1,019 | Yes |
| `/womens-taharah-guide.html` | `https://mslb.nooreharam.com/womens-taharah-guide.html` | `Women's Taharah, Haiz & Ghusl Guide (طہارت و غسل برائے خواتین) \| Madarsa Tus Salikat` (`88` — too long) | `...` (`222` — too long) | `Women's Taharah, Haiz & Ghusl Guide` (`1`) | ~1,125 | Yes |
| `/daily-duas.html` | `https://mslb.nooreharam.com/daily-duas.html` | `Daily Masnoon Duas & Morning/Evening Azkar (صبح و شام کے اذکار) \| Madarsa Tus Salikat` (`89` — too long) | `...` (`187` — too long) | `Daily Masnoon Duas & Morning/Evening Azkar` (`1`) | ~845 | Yes |
| `/zakat-calculator.html` | `https://mslb.nooreharam.com/zakat-calculator.html` | `Interactive Gold & Silver Zakat Calculator for Women (خواتین زکوٰۃ کیلکولیٹر) \| Madarsa Tus Salikat` (`103` — too long) | `...` (`219` — too long) | `Interactive Gold & Silver Zakat Calculator for Women` (`1`) | ~1,080 | Yes |
| `/islamic-quiz.html` | `https://mslb.nooreharam.com/islamic-quiz.html` | `Islamic Knowledge Quiz & Demo Certificate \| Madarsa Tus Salikat` (`67` — slightly long) | `...` (`122` — slightly short) | `Interactive Islamic Quiz & Certificate` (`1`) | ~233 (**Thin**) | Yes |
| `/tosha-khatam-qadria.html` | `https://mslb.nooreharam.com/tosha-khatam-qadria.html` | `توشہ کی فاتحہ کا طریقہ و ختم گیارہویں شریف (Khatam-e-Qadria & Tosha Guide) \| Madarsa Tus Salikat` (`100` — too long) | `...` (`229` — too long) | `توشہ کی فاتحہ کا طریقہ و ختم گیارہویں شریف Tosha ki Fatiha ka Tarika...` (`1` — overly verbose multi-script H1) | ~8,142 | Yes |
| `/trust.html` | `https://mslb.nooreharam.com/trust.html` | `Institutional Governance & Trust Information \| Madarsa Tus Salikat` (`66` — slightly long) | `...` (`157` — good) | `Trust, Scholarly Supervision & Transparency` (`1`) | ~409 | **No** |
| `/verify.html` | `https://mslb.nooreharam.com/verify.html` | `Credential & Certificate Verification \| Madarsa Tus Salikat` (`59` — good) | `...` (`108` — short) | `Certificate & Sanad Verification Portal` (`1`) | ~124 (**Thin**) | **No** |
| `/404.html` | `https://mslb.nooreharam.com/404.html` | `Page Not Found — Madarsa Tus Salikat Lil Banat` (`46`) | `(missing)` (`0`) | `This page could not be found` (`1`) | ~42 | No (expected) |
| `/google7ebfe9198d39d999.html` | `https://mslb.nooreharam.com/google7ebfe9198d39d999.html` | `(missing)` (`Google verification file`) | `(missing)` | `0` | ~2 | No (expected) |

---

## 3. Hard-Coded & Stale Content Inventory (File + Line)

### A. Years (`2024`, `2025`, `2026`, `2025–26`, `2026–27`, `2026–2027`, `© 2026`)
* **Topbar / Hero / Admissions (`2026–27` cycle needs 2027 alignment):**
  * `index.html:3300` — `Admissions Open 2026–27`
  * `index.html:3316` — `Admissions Open 2026–27` (duplicate ticker)
  * `index.html:4415` — `Admissions Open — 2026–27`
  * `index.html:6001` — `TRANSLATIONS.topbar_admissions` (`2026–27` across EN/UR/HI/AR/KN)
  * `index.html:6055` — `TRANSLATIONS.adm_h2` (`2026–27` across EN/UR/HI/AR/KN)
  * `index.html:6507` — Prospectus modal `Academic Year 2026–2027`
  * `data/site.json:8` — `"academicYear": "2026–27"`
* **Vision 2030 Phase Labels:**
  * `index.html:4835, 4845` — `Phase 1 · 2026–2027`
  * `index.html:4853, 4863` — `Phase 2 · 2027–2028`
  * `index.html:4871, 4881` — `Phase 3 · 2028–2030`
  * `index.html:6108-6110` — `TRANSLATIONS.vision_phase1/2/3`
  * `data/events.json:47, 55` — `"period": "2026–2027"`
* **Static Copyright `&copy; 2026` / `© 2026`:**
  * `index.html:5223` (`© 2026 Madarsa Tus Salikat Lil Banat`) and `index.html:6157` (`TRANSLATIONS.footer_copyright`)
  * `hajj-umrah-guide.html:509`
  * `womens-namaz-guide.html:608`
  * `womens-hijab-guide.html:746`
  * `womens-taharah-guide.html:753`
  * `daily-duas.html:601`
  * `zakat-calculator.html:1073`
  * `islamic-quiz.html:560`
  * `tosha-khatam-qadria.html:2230`
  * `trust.html:150`
  * `verify.html:107`
* **Dates / Placeholders / Schema / Sitemap:**
  * Guide JSON-LD `"datePublished": "2026-10-04"`, `"dateModified": "2026-10-04"` in `hajj-umrah-guide.html:75-76`, `womens-namaz-guide.html:75-76`, `womens-hijab-guide.html:75-76`, `womens-taharah-guide.html:75-76`, `daily-duas.html:75-76`, `tosha-khatam-qadria.html:75-76` (note: `zakat-calculator.html` and `islamic-quiz.html` lack Article/WebApplication `dateModified`).
  * `sitemap.xml:11,24,32,40,48,56,64,72,80` — `<lastmod>2026-10-10</lastmod>`
  * `verify.html:91` — placeholder `MTSLB-2026-XXXX`
  * Historical scripts (`scripts/apply-phase1.js:179,354`, `scripts/apply-phase2.js:208`, `scripts/run-full-audit.js:143`) mention `2025-26` / `2025–2026`.

### B. Hijri Date Strings
* `index.html:4689` — Static HTML fallback reads `<p class="dash-main" id="hijriDate">8 Muharram, 1448 AH</p>`.
* `index.html:5879-5898` — Two competing JS blocks touch `#hijriDate`: first `en-TN-u-ca-islamic` (`5881`), then `initIslamicTimes()` (`5895`) using `en-TN-u-ca-islamic-umalqura` with `-1` offset. Neither localises to `ur`/`hi`/`ar`/`kn` when the language toggle switches.

### C. Prayer Times & Event Months
* **Hard-coded static HTML prayer times (`index.html:4695-4699`):** `Fajr 5:12 AM`, `Zuhr 12:34 PM`, `Asr 4:42 PM`, `Maghrib 6:58 PM`, `Isha 8:15 PM`.
* **Runtime JS bug (`index.html:5902-5955`):** Calculates solar times for Hubli (`15.3647° N, 75.1240° E`) using Hanafi `2x` shadow Asr, **but drops Zuhr completely** in the returned object and rendered HTML! Also does not support geolocation opt-in or formal University of Islamic Sciences Karachi method parameters clearly labelled.
* **Hard-coded events & buggy JS selector:**
  * `index.html:4710-4713` — `Annual Qur'an & Tajweed Competition (September)`, `Special Ramadan Tarbiyat Intensive (Shaban / Ramadan)`, `Annual Academic Examinations (April)`, `Annual Jalsa & Sanad Ceremony (May)` (updated from `Sept/Dec/May`, without `2027` year labels or `TODO-CONFIRM` dates).
  * `index.html:5963` — JS writes future events to `document.querySelectorAll('.dash-card')[2]` (which is the **Islamic Quote** card, not the Events card `[3]`!).
  * `data/events.json:6-36` — Lists month names without `2027` target dates or `TODO-CONFIRM`.

### D. Animated Counters
* `index.html:3459-3473` (Hero stats: `500+`, `12`, `5+`, `Global`) and `index.html:4602-4623` (Achievements: `500+`, `5+`, `100%`, `12`, `Growing`, `120+`).
* HTML currently contains pre-rendered target strings (`500+`, `12`, etc.), **however** `animateCounter()` (`index.html:5409-5424`) resets `el.textContent` down to `0` (`eased * target`) as soon as `IntersectionObserver` triggers (`40%` threshold), and relies on `data-count` attributes rather than reading cleanly as progressive enhancement from a central config.

### E. Zakat Calculator Defaults, Nisab & Currency Estimator
* `zakat-calculator.html:760, 769` — `<input id="gold24Rate" value="7200">` and `<input id="silverRate" value="90">` have **no visible `"as of <date>"` label** and are outdated 2024/early-rate INR figures.
* `zakat-calculator.html:1134, 1136` — `resetCalculator()` hardcodes `7200`/`84000` (Gold) and `90`/`1050` (Silver) in JS with no date or config object.
* `zakat-calculator.html:775, 1084-1085` — Nisab weights `87.48g` gold (`7.5` tola) and `612.36g` silver (`52.5` tola) are accurate for Hanafi fiqh; mixed-asset default selects Silver Nisab (`1212`).
* `index.html:4121-4124` & `6215-6217` — Fee Currency Estimator shows hard-coded conversions (`SAR: 5–25`, `AED: 5–25`, `USD: $1.5–$6`) without an `"approximate / as of"` note.

### F. App Version Strings, Links & Claims
* `index.html:3395, 3410, 3445, 5163` — Links to `https://github.com/Asadxio/msdl/releases/download/v1.0.13/mslb-release-v50.apk` (`v1.0.13`, `Build 50`).
* `index.html:4983` — FAQ answer mentions `v1.0.13` and `"Google Play release in progress"`.
* `index.html:4394-4405` (`#app` section) — Current working tree lost the download button row and `.phone-mockup` due to an uncommitted regex bug; `git HEAD` previously had a disabled Google Play badge alongside the APK button.
* Version/build numbers are duplicated across 5 places in HTML + FAQ translations + `data/site.json:50-52` rather than one JS/JSON constant.

### G. Contact, Address & Social URLs
* `index.html`: Phone `+91 63669 19122` (`916366919122`), Email `madrastussalikatlilbanat@gmail.com` (`97, 5026, 5156, 5203`), Address `Bannarbas Road, Hubli, Karnataka, India` (`101, 5030`), Office Hours `Mon – Sat, 10:00 AM – 7:00 PM IST` (`5034`).
* Socials: Telegram `@mtslb`, YouTube `@Madrastussalikat`, Instagram `@madarsatussalikatlilbanat?rpxt=bGE5aTMwY3p6cWVs`, WhatsApp Channel `0029VaNlc0LHltY8ps8ORa2r`.
* **Conflict found:** `data/site.json:24` has `"email": "admissions@nooreharam.com"`, which conflicts with `madrastussalikatlilbanat@gmail.com` used everywhere in HTML and confirmed in "Known facts".

### H. Courses, Fees, Instructors, Management & Testimonials
* **12 Courses (Cards vs Timetable vs Dropdown vs Prospectus vs JSON-LD):**
  * Cards (`index.html:3675-4045`), Timetable (`4130-4295`), Enquiry Dropdown (`4500-4515`), JSON-LD (`145-530`) now reflect all 12 courses (`Rabiya`, `Ula`, `Aidadiya`, `Salisa`, `Khamsa`, `Mubaligha Course`, `Madani Qaida`, `Nazara`, `Qirat Course`, `Arabic Grammar`, `Urdu Course`, `Short Courses`).
  * **Naming / Year Numbering Inconsistency:**
    * Course Card #5 (`3804-3835`) & `data/courses.json` label `Khamsa` as `(Final Year 5 of 5 — Sanad)`, while FAQ/Ustadha card (`4337`) and `Khamsa`'s planned Phase 2 slug (`/courses/khamsa-alimah-year-4-sanad`) say `Alimah Year 4` (because Rabiya is Foundation + Ula Yr 1 + Aidadiya Yr 2 + Salisa Yr 3 + Khamsa Yr 4 = 5 total years). Needs consistent explanation (`5-year curriculum: Foundation [Rabiya] + Years 1–4 [Ula, Aidadiya, Salisa, Khamsa]`).
  * **Deeniyat Inconsistency:**
    * `index.html:4920` (FAQ #1), `6122` (`faq_a1` JS dictionary), `6527` (Prospectus modal `Kids & Adult Deeniyat`), `womens-namaz-guide.html:594`, `islamic-quiz.html:549` still reference `"Kids Deeniyat"` / `"Adult Deeniyat"`, which are not separate courses in the 12-course catalog.
  * **Fee Messaging:**
    * `index.html:4058` says `"exact monthly fees and scholarship eligibility confirmed during your free consultation"` while listing fixed fees (`₹100–₹500/mo`, admission `₹100`, Free Short Courses) in cards and `4110-4116`.
  * **Management & Instructors:**
    * `index.html:3624-3632` shows `Ustadha Fatimah Rashida` (Principal) and `Maulana Abdul Qadeer` (Director of Studies).
    * `index.html:4314-4364` shows the 4 Ustadahs (`Salika Sumra Fatma`, `Salika Firdous Banu`, `Afnaz Razviya`, `Anjum Razviya`).
  * **Testimonials (`index.html:4642-4665`):** `Ruqayyah` (Qirat Course · Bengaluru, Karnataka), `Safia` (Muballigha Course · Hyderabad, Telangana), `Haji Farooq Sahib` (Parent · Mangaluru, Karnataka). Consent not documented in repo -> requires `TODO-CONFIRM` tag.
  * **Header Duplication (`index.html`):**
    * Topbar ticker (`3315-3326`) duplicates announcement items visually (currently wrapped in `.topbar-duplicate` with `aria-hidden="true"`).
    * Nav action controls (`.lang-switch`, `Android App`, `Apply Now`) are duplicated in DOM for mobile (`3388-3399`) and desktop (`3403-3414`).

---

## 4. Technical SEO & Performance Audit

| Check | Current State | Issues & Gaps |
|---|---|---|
| **`robots.txt`** | Present (`robots.txt`) | Allows `/`, disallows `/tests/` and `/test-results/`. Should also disallow `/scripts/`, `/data/*.json` (optional) or raw `audit` artifacts if deployed, and keep `Sitemap: https://mslb.nooreharam.com/sitemap.xml`. |
| **`sitemap.xml`** | Present (`sitemap.xml`) | Only `9` URLs (`/` + 8 guides). Missing `trust.html`, `verify.html`, all future course/info pages, and all `/ur/`, `/hi/`, `/ar/`, `/kn/` language routes. `lastmod` stale at `2026-10-10`. Homepage hreflang uses `?lang=` query strings instead of real localized URLs. |
| **Canonical Tags** | Present on 10 pages | Self-referencing canonicals exist on `/` and the 8 guides + `trust.html`/`verify.html`, missing on `404.html`. All guides have `.html` extension; consistency rule needed across clean directory URLs vs `.html`. |
| **Multilingual / `hreflang` / `lang` & `dir`** | Client-side JS (`index.html`) | `index.html` swaps text in-place via `TRANSLATIONS` dictionary + `document.documentElement.dir`. Googlebot cannot index `/ur/`, `/hi/`, `/ar/`, `/kn/` separately. Guide pages lack `hreflang` completely. |
| **Meta Tags (`<title>`, `<meta>`, OG/Twitter)** | Present on most pages | `<title>` > 60 chars on 9/11 pages; `<meta name="description">` > 160 chars on 8/11 pages; `<meta name="keywords">` present on homepage + 8 guides (includes `"karnataka online madrasa"`). `og:locale` is `en_US` (`index.html:41`) instead of `en_IN`. `og:image` is `assets/og-cover.png` (`1200×630`, shared across all pages). `verify.html` & `404.html` missing OG/Twitter tags. |
| **Google Verification & GA4** | Present | `<meta name="google-site-verification" content="M4oRZv-xIpbtOF2ljZ_id3zgZMfJuk9Yrakt2lxqq7Y">` (`index.html:22`) + `/google7ebfe9198d39d999.html`. GA4 `G-3F754EQZGL` on all pages. **Preserve unchanged.** |
| **Structured Data (`JSON-LD`)** | Present on `/` + 8 guides | `index.html` has `WebSite`, `EducationalOrganization`, 12 `Course` items (no `startDate`), `BreadcrumbList`, `FAQPage`. Missing `SoftwareApplication` for Android APK. `seo-head-snippets.html` is **not** present in repo. `verify.html` & `trust.html` lack JSON-LD. |
| **Images & Media** | `0` `<img>` tags in HTML; `assets/og-cover.png` (`378.7 KB`) | Gallery and icons use inline SVGs / CSS gradients. No WebP/AVIF assets exist yet. `og-cover.png` is `378 KB` (uncompressed PNG). |
| **Render-blocking / Heavy 3D JS** | Three.js `r128` + Firebase `10.13.2` + inline Canvas | `firebase-app-compat.js` & `firebase-firestore-compat.js` (`index.html:5247-5248`) load synchronously without `defer`. Three.js Globe (`index.html:6269+`) and 3D Prospectus (`6500+`) + 3D Sanad (`6741+`) execute eagerly on load. |
| **SSR vs CSR Rendering** | Mostly static HTML, critical dynamic parts CSR | All translations (`UR/HI/AR/KN`), live prayer times, Hijri date, and countdowns rely on JS. Main English HTML exists in source. |
| **`404.html` & Hosting Redirects / Security Headers** | Hosted on Netlify (`mslb.nooreharam.com`) | No `_redirects`, `_headers`, or `netlify.toml` in repo root (only `.netlify/netlify.toml` with empty `headers = []`, `redirects = []`). Security headers (`X-Frame-Options`, `CSP`, `X-Content-Type-Options`) and `www` -> apex 301 rules should be formalized in `netlify.toml` / `_headers` / `_redirects`. `404.html` has no meta description and minimal internal links. |

---

## 5. Lighthouse Mobile Baseline (`lighthouse-before.json`)

Measured against `https://mslb.nooreharam.com/` (Mobile Slow 4G profile, Lighthouse `13.6.0`, captured `2026-11-24`):

| Metric / Category | Baseline Score / Value | Target (Phase 6) | Status |
|---|---:|---:|:---:|
| **Performance** | **36 / 100** | ≥ 90 / 100 | 🔴 Critical |
| **Accessibility** | **100 / 100** | 100 / 100 | 🟢 Pass |
| **Best Practices** | **100 / 100** | 100 / 100 | 🟢 Pass |
| **SEO** | **100 / 100** | 100 / 100 | 🟢 Pass |
| **First Contentful Paint (FCP)** | **1.8 s** | < 1.8 s | 🟠 Needs work |
| **Largest Contentful Paint (LCP)** | **7.6 s** | < 2.5 s | 🔴 Critical |
| **Total Blocking Time (TBT)** | **9,190 ms** | < 200 ms | 🔴 Critical |
| **Cumulative Layout Shift (CLS)** | **0.005** | < 0.1 | 🟢 Good |
| **Speed Index** | **9.9 s** | < 3.4 s | 🔴 Critical |
| **Time to Interactive (TTI)** | **13.5 s** | < 3.8 s | 🔴 Critical |

*Primary cause of 36 Performance / 9.19s TBT:* Immediate initialization of Three.js WebGL 3D Globe, synchronous Firebase SDKs, and Three.js script parsing on initial load before user interaction.
