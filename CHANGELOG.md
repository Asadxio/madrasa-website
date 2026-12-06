# CHANGELOG (CHANGELOG.md)
All notable changes to the Madarsa Tus Salikat Lil Banat website will be documented in this file, structured strictly by phase.

---

## [12 Unique Madrasa Interactive Features — `main` & `seo-2027`] — Domain-Specific Learning & Trust Experiences (2026-12-07)
### Added
- Created scoped, dark-mode- and reduced-motion-safe [assets/unique-features.css](assets/unique-features.css) and [assets/unique-features.js](assets/unique-features.js) wired across [index.html](index.html), [src/templates/layout.js](src/templates/layout.js), and all 8 standalone guides via [src/build.js](src/build.js):
  1. **Live Parda Shield Classroom Simulator (`#admissions` & `/admissions/`):** Interactive Mashrabiya camera-lock shutter showing audio-only + live Kitaab instruction.
  2. **Dual-Perspective Switch (`#admissions` & `/admissions/`):** `"Parent / Wali View"` vs `"Student View"` admissions comparison tabs.
  3. **Bead-by-Bead Silk Tasbeeh Ring (`daily-duas.html`, `tosha-khatam-qadria.html`):** Visual bead strand & glowing Imam bead synced with existing counters.
  4. **Rehal & Silk Bookmark Study Mode (`daily-duas.html`, `tosha-khatam-qadria.html`):** Parchment two-page Kitaab study styling + persistent per-device ribbon bookmarking.
  5. **Hifz Memory Blur-Peek Mode (`daily-duas.html`, `tosha-khatam-qadria.html`):** Optional Arabic memorization blur toggle with tap-to-peek reveal.
  6. **Tajweed Makhraj Sound Lab (`/courses/qirat-tajweed-online-for-girls/`):** Interactive Throat (*Halq*), Tongue (*Lisaan*), and Lips (*Shafataan*) SVG articulation lab.
  7. **Carved Wooden Kitaab Shelf (`#courses`, `/courses/`, `/courses/aalimah-darse-nizami-online/`):** Interactive Level 1–5 (Rabiya–Khamsa Sanad) syllabus drawer.
  8. **Golden Astrolabe Timezone Dial (`#timings-fees` & `/fees-and-timings/`):** Visual orbital dial synced cleanly with `#tzSelect`.
  9. **Traditional Golden Tarazu (`zakat-calculator.html`):** Live SVG balance scale tilting against Hanafi Nisab (`Sample Defaults` intact).
  10. **Wudu & Ghusl Water-Ripple Checker (`womens-taharah-guide.html`):** Compulsory Faraidh practice verification bar & ripple toggles.
  11. **Qalam Ink-Stroke Calligraphy Crest (`#home` & `/about/`):** Animated reed-pen stroke reveal above the Arabic institutional seal (`CLS = 0`).
  12. **My Study Pocket (`daily-duas.html`, `womens-namaz-guide.html`, `womens-hijab-guide.html`, `womens-taharah-guide.html`, `tosha-khatam-qadria.html`):** Cross-guide note clipping drawer with Print & WhatsApp revision sheet export.

---

## [Interactive Native-Style Animations — `main` & `seo-2027`] — 5 Best-Fit Web Interactions (2026-12-06)
### Added
- Created [assets/native-animations.css](assets/native-animations.css) and [assets/native-animations.js](assets/native-animations.js) implementing 4 sitewide/flow interactions with `prefers-reduced-motion` fallbacks, keyboard accessibility, and optional subtle `navigator.vibrate` haptics:
  1. **Light Switch (`#1`):** Tactile pull-cord knob + accessible `☾ Night / ☀ Light` toggle (`#mslbThemeDock`) switching Light and Night Reading mode via CSS design tokens and `localStorage`.
  2. **Receipt Print (`#2`):** Top-printer unrolling **Admission Inquiry Slip** (`window.mslbShowInquiryReceipt`) triggered exclusively after genuine `#admissionForm` submission succeeds, showing only real submitted fields (`student_name`, `student_age`, `parent_name`, `course`, `whatsapp_number`, timestamp).
  3. **Ticket Tear (`#5`):** Perforated **Free Demo Class Inquiry Pass** in `#admissions` supporting horizontal swipe (`touch-action: pan-y`) and `"Tear & Open Demo Pass"` button fallback revealing the direct WhatsApp trial scheduling CTA.
  4. **Sticker Peel (`#6`):** Interactive foil peel milestone badges (`window.mslbShowStickerPeel`) triggered upon real Tasbeeh target completion in [daily-duas.html](daily-duas.html) and Quiz completion in [islamic-quiz.html](islamic-quiz.html).
- Replaced Feature #2 in [assets/home-deferred.js](assets/home-deferred.js) with **Map-to-Globe Zoom (`#10`)**: lightweight 2D SVG student-hub map transitioning smoothly into the lazy-loaded Three.js 3D globe via pinch-zoom, `+`/`−` controls, or the `3D Globe / 2D Map` toggle.
- Linked [assets/native-animations.css](assets/native-animations.css) and [assets/native-animations.js](assets/native-animations.js) across [index.html](index.html), [src/templates/layout.js](src/templates/layout.js), and all 8 standalone guides via [src/build.js](src/build.js).

---

## [Phase 4/5 Finalization & Verification — Branch `seo-2027`] — Confirmed Facts, Schedule Consolidation, Full SEO/Schema Audit & CWV Optimization (2026-12-06)
### Added
- Created [OFFPAGE_CHECKLIST.md](OFFPAGE_CHECKLIST.md) (Google Search Console, Bing Webmaster Tools, YouTube/Instagram/Telegram/WhatsApp UTM templates, curated directory checklist, and approximate moon-sighting-dependent 2027 Islamic calendar).
- Created [FINAL_REPORT.md](FINAL_REPORT.md) with complete Phases 0–5 summary, owner TODO register, 45 `noindex` unlock criteria, `"flip to index"` runbook, compressed Lighthouse before/after table, and 18-page SEO verification matrix.
- Extracted on-demand [assets/home-translations.js](assets/home-translations.js) (loaded only when AR/KN toggle is triggered) and deferred non-critical homepage feature scripts to [assets/home-deferred.js](assets/home-deferred.js) (`defer`).

### Changed
- **Confirmed Leadership & Institutional Stats Restored:** Restored verified leadership names (`Ustadha Fatimah Rashida` — Principal, `Maulana Abdul Qadeer` — Director of Studies) and confirmed metrics (`5+ years`, `500+ students`) across [data/site.json](data/site.json), `/about/`, [trust.html](trust.html), and [index.html](index.html).
- **Per-Course IST Timetable Only:** Removed the 3 general batch cards (`7–9 AM`, `2–4 PM`, `6–8 PM IST`) across [data/site.json](data/site.json), [index.html](index.html), `/fees-and-timings/`, `/ur/fees-and-timings/`, and `/hi/fees-and-timings/`, keeping per-course IST timetable rows only with `#tzSelect` converting `.tt-schedule` slots dynamically.
- **Full 18-Page Head, OG/Twitter & JSON-LD Normalization:** Updated [index.html](index.html), [src/templates/layout.js](src/templates/layout.js), [src/content/course-guides.js](src/content/course-guides.js), [src/content/info-pages.js](src/content/info-pages.js), and all 8 standalone guides so every indexable page satisfies: `<title>` ≤ 60 chars, `<meta name="description">` 140–160 chars, single `<h1>`, `og:locale="en_IN"`, zero `<meta name="keywords">`, valid `EducationalOrganization`/`BreadcrumbList`/`Article`/`Course`/`FAQPage` (visible only), and zero unverified `AggregateRating`/`Review`/`SoftwareApplication`. Also fixed the `#course-rabiya` JSON-LD replacement bug in [src/build.js](src/build.js).
- **Core Web Vitals (Mobile Compressed `dist/`):** Deferred GA4 (`gtag.js`), Service Worker registration, and below-the-fold Feature #3/#5 scripts; made Google Fonts stylesheet non-blocking; removed sticky header `backdrop-filter`, `#faq` `load` reflow (`openItem.scrollHeight`), and non-blocking `#loader` overlay — raising compressed mobile Lighthouse Performance from `69 → 87` (`/`), `73 → 88` (`/courses/`), and `92 → 95` (`/hajj-umrah-guide.html`).

---

## [Phase 3 & Cleanup Fixes — Branch `seo-2027`] — Public `TODO`-Free Build, Restored Original Course Copy, `Level 1–5` Standardization & Urdu/Hindi Portal (2026-12-06)
### Added
- **18 Localized Phase 3 Pages** ([src/content/localized-pages.js](src/content/localized-pages.js), `index: false` / `noindex` + excluded from `sitemap.xml` pending native-speaker/Ustadha review):
  - **Urdu (`/ur/`, `lang="ur" dir="rtl"`):** `/ur/`, `/ur/courses/`, `/ur/courses/aalimah-darse-nizami-online/`, `/ur/courses/qirat-tajweed-online-for-girls/`, `/ur/courses/muballigha-course/`, `/ur/admissions/`, `/ur/fees-and-timings/`, `/ur/faq/`, `/ur/contact/`.
  - **Hindi (`/hi/`, `lang="hi" dir="ltr"`):** `/hi/`, `/hi/courses/`, `/hi/courses/aalimah-darse-nizami-online/`, `/hi/courses/qirat-tajweed-online-for-girls/`, `/hi/courses/muballigha-course/`, `/hi/admissions/`, `/hi/fees-and-timings/`, `/hi/faq/`, `/hi/contact/`.
- Updated [TRANSLATION_REVIEW.md](TRANSLATION_REVIEW.md) indexing all 18 `/ur/` & `/hi/` routes and review string groups.

### Changed
- **Zero Public `TODO` Strings in `dist/`:** Wrapped internal review blocks in `data-preview-only` (shown only when `PREVIEW=1`), stripped all `TODO` comments/labels/attributes across `dist/` HTML/XML/JS in public builds, and added a recursive `dist/` scan to [scripts/verify-phase2.js](scripts/verify-phase2.js).
- **Restored Original Course Copy & Topics (`git show 9be908c:index.html`):** Restored original 12 descriptions and bullet topics in [data/courses.json](data/courses.json), [index.html](index.html), and [src/content/course-guides.js](src/content/course-guides.js); documented every removed Phase 2 addition in [CONTENT_CLAIMS_REVIEW.md](CONTENT_CLAIMS_REVIEW.md).
- **Consistent `Level N of 5` Numbering:** Applied `Level 1 of 5` (Rabiya) through `Level 5 of 5 (Sanad)` (Khamsa) uniformly across `data/courses.json`, `index.html`, `#courseSelect`, JSON-LD, course subpages, `/ur/`, and `/hi/`.
- **Reverted Batch Windows & `tzSelect`:** Restored original `7:00 AM – 9:00 AM`, `2:00 PM – 4:00 PM`, and `6:00 PM – 8:00 PM IST` batch cards and `tzSelect` timings in `data/site.json`, `index.html`, `/fees-and-timings/`, `/ur/`, and `/hi/`; removed `"international time zones"` from Afternoon Batch; logged timetable discrepancy in [OWNER_TODO.md](OWNER_TODO.md).
- **Confirmed Decisions Applied:** Standardized email to `madrastussalikatlilbanat@gmail.com` in [data/site.json](data/site.json) and across all pages; kept Kids/Adult Deeniyat merged into Madani Qaida & Free Short Courses; kept Zakat on editable `Sample Defaults` with no `"as of"` date ([data/zakat-rates.json](data/zakat-rates.json) & [zakat-calculator.html](zakat-calculator.html)).
- **`hreflang` & Language Toggle Routing:** Configured `hreflang` (`x-default`, `en`, `ur`, `hi`) strictly across the 9 localized page triples (zero `hreflang` on pages without UR/HI counterparts); updated [index.html](index.html) and [layout.js](src/templates/layout.js) language toggles so `UR`/`HI` navigate to real URLs while `AR`/`KN` retain instant on-page toggling; added `/ur/*` and `/hi/*` canonical `301`s to [netlify.toml](netlify.toml).

---

## [Phase 2 Cleanup — Branch `seo-2027`] — Claims Audit, Data-Driven Indexability, Preview Gating & Canonical Alignment (2026-12-06)
### Added
- Created [CONTENT_CLAIMS_REVIEW.md](CONTENT_CLAIMS_REVIEW.md) documenting every removed/rewritten unverified claim across Phase 2 pages and the `TODO-CONFIRM` replacements.
- Created [data/pages.json](data/pages.json) as the centralized registry for per-page `index: true/false` publish flags and data-driven `lastUpdated` dates (no build-date fallback).

### Changed
- **Strict Claim Cleanup & Ustadha Profiles:** Removed invented session durations, study hours, cohort sizes, exam cadences, regional enrolment claims, and unverified leadership names (`Ustadha Fatimah Rashida`, `Maulana Abdul Qadeer`) from Phase 2 pages (`about/`, `courses/*`, `admissions/`, `contact/`, `mobile-app/`, `donate/`, `vision-2030/`, `trust.html`). Reduced `/ustadhas/` and all 4 Ustadha profiles (`/ustadhas/<slug>/`) to name, role, subjects, and assigned courses + `TODO-CONFIRM`, marked `noindex` and excluded from `sitemap.xml`.
- **Policy Pages Aligned:** Rewrote `/privacy-policy/`, `/terms/`, and `/donation-policy/` closely to `index.html#legal` statements, removed invented data-handling/legal rules, marked for legal/owner review (`TODO-CONFIRM`), and set `noindex`.
- **Rebuilt Distinct Course Pages:** Rewrote all 12 individual course pages strictly from `data/courses.json` (`program`, `duration`, `yearInProgram`, `schedule`, `batchSlot`, `eligibility`, `description.en`, `keyTopics`, `monthlyFee`, `admissionFee`, `instructorName`) with zero filler.
- **`PREVIEW=1` Gating & `noindex` Enforcement:** Updated [src/templates/layout.js](src/templates/layout.js) and [src/build.js](src/build.js) so any page containing `[TODO-REVIEW-BY-USTADHA]` automatically outputs `<meta name="robots" content="noindex">`, is excluded from `sitemap.xml`, shows `[TODO-REVIEW-BY-USTADHA]` markers only when `PREVIEW=1`, and hides them cleanly from public builds.
- **Canonical / Sitemap / Trailing Slash 301s & Published Scope:** Fixed `<link rel="canonical">` and `og:url` in [layout.js](src/templates/layout.js); added 301 canonical redirects in [netlify.toml](netlify.toml); restricted `sitemap.xml` strictly to the **18** `index: true` URLs (`/`, `/courses/`, `/courses/aalimah-darse-nizami-online/`, `/courses/qirat-tajweed-online-for-girls/`, `/courses/muballigha-course/`, `/admissions/`, `/fees-and-timings/`, `/faq/`, `/contact/`, `/about/`, and 8 existing guides) using per-page `lastUpdated` from `data/pages.json`.
- **Visible `FAQPage` Parity:** Aligned `index.html` FAQPage JSON-LD #8/#1 with visible `#faq` questions, and rendered pre-existing `FAQPage` Q&As visibly on the 6 standalone guides that emit `FAQPage` schema while stripping unreviewed Phase 2 fiqh blocks from `existing-guides-refresh.js`.

---

## [Phase 2 — Branch `seo-2027`] — Indexable Information Architecture, Shared Templates & 2027 Content Expansion (2026-12-06)
### Added
- **Shared Build & Template System:**
  - Created [src/templates/layout.js](src/templates/layout.js) generating consistent semantic HTML5 layout, `BreadcrumbList` + `EducationalOrganization` + `FAQPage` JSON-LD schemas, accessible styles, `Last updated: December 6, 2026` stamps, `[TODO-REVIEW-BY-USTADHA]` notices, and dynamic `2027` copyright footers driven by `data/*.json`.
  - Created [src/build.js](src/build.js) (`npm run build`) to compile all 34 new clean-URL pages, refresh all 8 existing guides idempotently, update internal links inside `index.html`, generate the 44-URL `sitemap.xml`, and emit a clean `dist/` Netlify publish folder with `scripts/` and `data/` excluded.
- **14 Indexable Course Pages** ([src/content/course-guides.js](src/content/course-guides.js), 653–1,395 words each):
  - `/courses/` (1,395 words), `/courses/aalimah-darse-nizami-online/` (883 words), `/courses/rabiya-alimah-foundation/` (754 words), `/courses/ula-alimah-year-1/` (677 words), `/courses/aidadiya-alimah-year-2/` (664 words), `/courses/salisa-alimah-year-3/` (653 words), `/courses/khamsa-alimah-year-4-sanad/` (`Level 5 of 5 (Sanad)`, 699 words), `/courses/muballigha-course/` (700 words), `/courses/madani-qaida/` (675 words), `/courses/nazara-quran/` (667 words), `/courses/qirat-tajweed-online-for-girls/` (661 words), `/courses/arabic-grammar-sarf-nahw/` (657 words), `/courses/urdu-course/` (679 words), `/courses/free-short-courses/` (665 words).
- **16 Info, Ustadha Profile & Policy Pages** ([src/content/info-pages.js](src/content/info-pages.js), 602–713 words each):
  - `/about/` (606), `/ustadhas/` (657), `/ustadhas/sumra-fatma/` (713), `/ustadhas/firdous-banu/` (676), `/ustadhas/afnaz-razviya/` (688), `/ustadhas/anjum-razviya/` (670), `/admissions/` (638), `/fees-and-timings/` (694), `/faq/` (665), `/contact/` (608), `/mobile-app/` (610), `/donate/` (602), `/vision-2030/` (614), `/privacy-policy/` (659), `/terms/` (621), `/donation-policy/` (614).
- **4 Seasonal 2027 Guide Pages** ([src/content/seasonal-2027.js](src/content/seasonal-2027.js), ≥1,000 words each with moon-sighting `"expected around"` phrasing & `[TODO-REVIEW-BY-USTADHA]` markers):
  - `/ramadan-2027-womens-guide/` (1,176), `/sadaqah-fitr-and-eid-guide/` (1,027), `/hajj-2027-womens-guide/` (1,012), `/islamic-new-year-1449-muharram-ashura/` (1,000).
- **Verification Script:** Added [scripts/verify-phase2.js](scripts/verify-phase2.js) checking clean `dist/` exclusion of `scripts/` & `data/`, all 44 sitemap URLs (HTTP 200, single `<h1>`, valid JSON-LD, 0 page JS errors), homepage `<main>` link coverage, and interactive guide selectors.

### Changed
- **Refreshed 8 Existing Guide Pages** ([src/content/existing-guides-refresh.js](src/content/existing-guides-refresh.js)) with unique study sections, FAQs, internal course links, and `[TODO-REVIEW-BY-USTADHA]` notices while keeping all 8 URLs unchanged (`1,003–8,264` words). Relabeled Zakat calculator defaults in `zakat-calculator.html` to `Sample Defaults (TODO-CONFIRM)`.
- **Updated [trust.html](trust.html)** (611 words) with `EducationalOrganization` + `WebPage` + `BreadcrumbList` JSON-LD, Hubli address, Mon–Sat 10:00 AM–7:00 PM IST office hours, safeguarding/minor consent section, `TODO-CONFIRM` email & registration placeholders, and internal governance links.
- **Updated [index.html](index.html), [sitemap.xml](sitemap.xml), [netlify.toml](netlify.toml), [package.json](package.json), [.gitignore](.gitignore):** Added `#guides-directory` + course/profile links inside `<main>` so all 43 non-home sitemap URLs are linked directly from the homepage body; expanded `sitemap.xml` to 44 URLs (`lastmod: 2026-12-06`); configured Netlify build (`npm run build`, publish `dist`) and gitignored `dist/`.

---

## [Phase 1 — Branch `seo-2027`] — 2027 Update, Central Config & Initial CWV Lazy-Loading (2026-12-06)
### Added
- Created [SEO_AUDIT.md](SEO_AUDIT.md) with complete pre-edit page inventory, word counts, stale reference line audit, inconsistencies, and Lighthouse baseline.
- Created [netlify.toml](netlify.toml) for Netlify canonical HTTPS/non-www 301 redirects and security/cache headers.
- Created [data/zakat-rates.json](data/zakat-rates.json) for dated, configurable Zakat gold/silver default rates.
- Added [scripts/apply-phase1-seo2027.js](scripts/apply-phase1-seo2027.js) and [scripts/verify-phase1.js](scripts/verify-phase1.js).

### Changed
- **2027 Academic Cycle & Copyrights:** Updated `Admissions Open 2026–27` / `Academic Year 2026–2027` to `2027` across `index.html` (topbar, hero, admissions, prospectus, OG/Twitter, multilingual `TRANSLATIONS`) and `data/site.json`. Updated copyright notices across all 12 HTML pages to `2027` static fallback with dynamic `Math.max(2027, new Date().getFullYear())` JS updater. Kept historical `5+ years` / `for more than five years` statements intact. Kept `data/site.json` email untouched per owner rule.
- **Restored `#app` Section & Fixed App Claims:** Restored `.app-store-row` and `.phone-wrap`/`.phone-mock` inside `#app` cleanly from `HEAD`. Removed generic `play.google.com/store` link (`Android APK` button only + iOS Coming Soon badge), synced version (`v1.0.13`, Build 50) from `data/site.json`, fixed Qirat instructor to Ustadha Afnaz Razviya and `"Madani Qaida"`, and flagged unverified Play Store/rating/download metrics `TODO-CONFIRM`.
- **Khamsa & Deeniyat Nomenclature:** Standardized Khamsa label everywhere to `"Level 5 of 5 (Sanad)"` across `data/courses.json`, course cards, schedule table, form dropdowns, Ustadha card, prospectus, and JSON-LD. Aligned stray `"Kids Deeniyat"` references with the 12 official courses (`TODO-CONFIRM`).
- **Islamic Dashboard Fixes:** Removed stale `"8 Muharram, 1448 AH"` static text; added language-aware Hijri calculation (`Intl.DateTimeFormat` with `en`/`ur`/`hi`/`ar`/`kn` locales and `-1` India offset); fixed `computePrayerTimes()` (Karachi 18° method, Hanafi Asr) to include **Zuhr**, render optional browser geolocation button, and sync phone mockup; added explicit `#dashEventsList` ID so 2027 events render into the Events card instead of the Quote card; updated `tzSelect` batch windows to match reconciled timetable (`7:30–11:45 AM`, `12:00–3:00 PM`, `3:30–6:00 PM`).
- **Counters, Vision 2030, Zakat & Verify:** Made stat counters progressively enhance from `75%` -> `100%` without flashing `0`; added `status` (`in-progress`/`planned` + `TODO-CONFIRM`) badges on Vision 2030 cards; added visible `"as of 2026-12-06 (TODO-CONFIRM)"` label and config-driven editable inputs on `zakat-calculator.html`; added `<meta name="robots" content="noindex, nofollow">` and replaced `MTSLB-2026-XXXX` with `MTSLB-CERT-SAMPLE` on `verify.html`; fixed unclosed `div#topbar`, focusable links inside `aria-hidden` ticker duplicate, and missing schedule table 6th `<th>` column.
- **Performance (Three.js & Firebase Lazy Loading):** Removed eager Three.js from `<head>`, replaced with viewport/interaction lazy-loader `window.__ensureThreeJS()` (with lightweight SVG placeholder for `#globe-3d-wrap` and rAF pause when offscreen), deferred/on-demand loaded Firebase SDKs on form focus/submit, enabled immediate `#home .reveal` visibility + `content-visibility: auto`, and deferred DOM style injection in `assets/pwa-install.js`. Lighthouse Mobile Accessibility restored to `100/100` and Performance improved (`36 -> 47`, TBT `9,190ms -> 3,620ms`, LCP `7.6s -> 3.8s`).

---

## [Phase 2] — Content Consistency & Single Source of Truth (2026-11-24)
### Added
- **Single Source of Truth JSON Architecture:**
  - Created `data/site.json` containing verified institutional metadata, contact numbers, social channels, official APK release specs, and batch window definitions.
  - Created `data/teachers.json` defining the 4 qualified female ustadahs (Ustadha Salika Sumra Fatma, Ustadha Salika Firdous Banu, Ustadha Afnaz Razviya, Ustadha Anjum Razviya) with roles, qualifications, and assigned courses.
  - Created `data/courses.json` containing complete structured definitions for all 12 authoritative courses (slugs, programs, levels, durations, fees, schedules, instructors, multi-lingual descriptions, key topics, and WhatsApp prefilled strings).
  - Created `data/events.json` defining data-driven academic calendar events and Vision 2030 development milestones.
- **Automated Component Generators:**
  - Implemented `scripts/generate-html-components.js` and `scripts/apply-phase2.js` to compile course cards, schedule tables, dropdowns, and JSON-LD schemas programmatically.

### Changed
- **Batch Windows & Timetable Reconciliation:**
  - Derived the 3 main daily batch windows directly from the authoritative timetable:
    - *Morning Batch:* 7:30 AM – 11:45 AM IST (Madani Qaida, Qirat, Nazara, Muballigha, Rabiya, Ula, Short Courses)
    - *Midday & Afternoon Batch:* 12:00 PM – 3:00 PM IST (Urdu, Arabic Grammar, Aidadiya)
    - *Late Afternoon & Evening Batch:* 3:30 PM – 6:00 PM IST (Salisa, Khamsa, Flexible/Global slots)
  - Regenerated the full 12-course schedule table in `#timings-fees` with exact IST timings, assigned ustadahs, and demo class links.
- **Unified Fee Policy Messaging:**
  - Resolved conflict between fixed fee table and consultation message: Standardized on transparent subsidized monthly tuition (₹100 to ₹500/month, Short Courses 100% Free), with exact fees and scholarship eligibility confirmed during consultation.
- **Course Catalog & Copywriting (No Hinglish):**
  - Replaced colloquial Roman Urdu/Hinglish in English course blurbs with dignified, high-standard English descriptions.
  - Recorded professional multilingual translations (EN, UR, HI, AR, KN) in `TRANSLATION_REVIEW.md`.
- **Dars-e-Nizami & Deeniyat Consistency:**
  - Fixed numbering discrepancy: Clarified 5-year Dars-e-Nizami progression (Rabiya Foundation -> Ula Yr 1 -> Aidadiya Yr 2 -> Salisa Yr 3 -> Khamsa Senior Year leading to Alimah Sanad).
  - Clarified Kids & Adult Deeniyat foundational curriculum across FAQ, prospectus, and Sanad generator form.
- **Nomenclature & Wording Standardization:**
  - Standardized spelling to "Madani Qaida" across all site pages and scripts.
  - Unified trial wording to "Free Demo Class" across all cards, modals, and FAQs.
- **Accessibility & SSR Counter Pre-rendering:**
  - Fixed topbar announcement ticker by enclosing visual duplicate scroll items in `<div class="topbar-duplicate" aria-hidden="true">` to prevent screen reader redundancy.
  - Pre-rendered actual values inside all stat counters (`12` courses, `4` faculty, `5+` years, `500+` students, `100%` satisfaction) so no-JS and initial page renders never flash "0".
- **Schema & SEO:**
  - Expanded JSON-LD `@graph` from 4 sample courses to all 12 authoritative courses with complete `Course`, `CourseInstance`, and `Offer` metadata.

---

## [Phase 1] — Trust & Truth Fixes (2026-11-24)
### Changed
- **Android App & Store:** Stripped unverified "4.8★" rating and "2,000+ downloads" counters. Replaced generic Google Play link with direct Android APK install guidance (v1.0.13 Build 50, ~52.8 MB, Play Protect safe). Updated FAQ to reflect direct APK availability while Play Store listing is in review.
- **Certificate & Sanad Integrity:** Renamed `/islamic-quiz.html` certificate generator to "Preview Certificate (Demo) / نمونہ سند". Added prominent diagonal watermark `DEMO — NOT AN OFFICIAL SANAD` and explicit disclaimer on canvas.
- **Board & Leadership:** Replaced generic placeholder cards (Principal "Fatimah Rashida", Director "Maulana Abdul Qadeer") with dignified institutional faculty notice; logged real photo/credential verification in `OWNER_TODO.md`.
- **Claims & Trust:** Softened superlative claims ("500+ students", "5+ years", "Certified Curriculum"); updated academic year references across all 5 languages to 2026–27.
- **Dynamic Islamic Calendar & Prayer Times:** Replaced static hardcoded times with astronomical solar calculation engine for Hubli, Karnataka (Hanafi Asr rule) and dynamic Hijri calculation with local moon-sighting offset.
- **Gallery:** Renamed "Our Campus" image tile to "Online Classroom" to reflect online delivery model accurately.
- **Mockup Correction:** Updated in-app mockup course listing from "Ustadha Firdous" to "Ustadha Afnaz Razviya" for Qirat course.
- **Accessibility:** Resolved color contrast failure on `.brand-sub` across all 8 guide pages, achieving 0 serious violations.

### Added
- Created `/trust.html` outlining institutional governance, scholarly oversight, and transparency.
- Created `/verify.html` for public credential and sanad verification.
- Implemented `scripts/apply-phase1.js` for automated verification of truth and trust updates.

---

## [Phase 0] — Discovery & Baseline Audit (2026-11-24)
### Added
- Created `AUDIT_BEFORE.md` documenting architecture, hosting, Lighthouse mobile baseline (Performance: 36, Accessibility: 100, Best Practices: 100, SEO: 100), full matrix of all 10 pages, axe violations, and broken claims.
- Created `OWNER_TODO.md` registering missing owner verifications (registration numbers, real trustee names, real photos, official Play Store link, voice phone).
- Created `SCHOLAR_REVIEW.md` logging fiqh questions (Zakat calculator Nisab, women's prayer posture citations, mahram travel rules, quiz sanad reclassification).
- Created `TRANSLATION_REVIEW.md` for native language string tracking across EN, UR, HI, AR, KN.
- Implemented `scripts/run-full-audit.js` for automated multi-page crawling, mobile layout measurement, and axe-core analysis.
- Captured Lighthouse mobile baseline metrics (LCP: 7.6s, TBT: 9,190ms, CLS: 0.005).
