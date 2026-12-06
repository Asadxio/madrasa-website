# Final SEO Overhaul & 2027 Verification Report (`FINAL_REPORT.md`)

**Institution:** Madarsa Tus Salikat Lil Banat (`https://mslb.nooreharam.com/`)  
**Branch:** `seo-2027`  
**Audit & Release Date:** December 6, 2026 (preparing for 2027 academic cycle)  
**Build Commands:**
- Public Production Build: `npm run build` (`PREVIEW=0` — zero `TODO` strings anywhere in `dist/`)
- Internal Scholar Preview Build: `PREVIEW=1 npm run build` (renders `[TODO-REVIEW-BY-USTADHA]` & `TODO-CONFIRM` review callouts visibly)
- Full Verification Suite (63 routes): `node scripts/verify-phase2.js`
- Compressed Mobile Lighthouse Suite (Brotli/Gzip `dist/`): `node scripts/run-lighthouse-suite.js after`

---

## 1. Per-Phase Executive Summary (Phases 0–5)

- **Phase 0 — Pre-Edit Inventory & Baseline (`SEO_AUDIT.md`):** Catalogued all initial public routes (`/` + 8 standalone guides + utility `trust.html` & `verify.html`), identified ~15 non-indexable homepage `#anchor` sections, flagged stale 2025/2026 dates, Hijri/Zuhr dashboard bugs, unverified app metrics, and CSS/Three.js blocking issues.
- **Phase 1 — 2027 Update, `data/*.json` & Initial CWV Setup (`1208588`):** Updated academic year copy & copyright fallbacks to 2027; created `data/site.json`, `data/courses.json`, `data/teachers.json`, `data/events.json`, `data/zakat-rates.json`, and `netlify.toml`; restored `.app-store-row` and `.phone-wrap` in `#app`; removed fake Play Store/unverified rating strings; standardized Khamsa to `"Level 5 of 5 (Sanad)"`; fixed `initIslamicTimes()` (added **Zuhr**, targeted `#dashEventsList`); added `noindex` to `verify.html`; updated Zakat calculator defaults; lazy-loaded Three.js & Firebase SDKs.
- **Phase 2 & Cleanup Fixes (`dc80639`, `9a9197e`, `d65ab7a`):** Built data-driven multi-page generator (`src/templates/layout.js`, `src/build.js`, `src/content/*`), clean Netlify `dist/` build excluding `scripts/` and `data/`, restored original 12 course topics/descriptions from `git show 9be908c:index.html`, standardized `Level 1 of 5`..`Level 5 of 5 (Sanad)`, standardized official Gmail `madrastussalikatlilbanat@gmail.com`, kept Kids/Adult Deeniyat merged into Madani Qaida & Free Short Courses, enforced Zakat `Sample Defaults` with no `"as of"` date, aligned `FAQPage` JSON-LD strictly with visible FAQs, gated `[TODO-REVIEW-BY-USTADHA]` behind `PREVIEW=1` + `noindex`, and added `data/pages.json` controlling exact publish scope (**18** indexable URLs vs **45** `noindex` URLs).
- **Phase 3 — Urdu & Hindi Portal (`d65ab7a`):** Added **18** localized pages (`9` `/ur/` with `lang="ur" dir="rtl"`, `9` `/hi/` with `lang="hi" dir="ltr"`), enforced strict symmetric `hreflang` (`x-default`, `en`, `ur`, `hi`) across the 9 localized route sets, switched `UR`/`HI` language buttons to real navigation while preserving `AR`/`KN` on-page toggle, and kept all 18 `/ur/` & `/hi/` pages `noindex` + excluded from `sitemap.xml` pending native-speaker/Ustadha review (`TRANSLATION_REVIEW.md`).
- **Phases 4 & 5 — Confirmed Facts, Schedule Consolidation, Full 18-Page SEO/Schema Pass & Mobile CWV:**
  - Restored owner-confirmed leadership (**Ustadha Fatimah Rashida — Principal**, **Maulana Abdul Qadeer — Director of Studies**) and institutional stats (**5+ years**, **500+ students**) in `data/site.json`, `/about/`, `trust.html`, and `index.html`.
  - Removed the 3 general batch cards (`7–9 AM`, `2–4 PM`, `6–8 PM IST`) across `data/site.json`, `index.html`, `/fees-and-timings/`, `/ur/fees-and-timings/`, `/hi/fees-and-timings/`, and updated `#tzSelect` to convert all 12 per-course IST timetable rows directly.
  - Normalized `<head>` & schema across all **18** indexable URLs (`title <= 60`, `description` `140–160`, single `<h1>`, `og:locale="en_IN"`, zero `<meta name="keywords">`, `EducationalOrganization` + `BreadcrumbList` + `Course` + `Article` + visible `FAQPage`, fixed `#course-rabiya` JSON-LD bug in `src/build.js`, and confirmed **zero** `AggregateRating`, `Review`, or `SoftwareApplication` schema).
  - Optimized mobile Core Web Vitals on Brotli/Gzip-compressed `dist/` (`/` `69 → 87`, `/courses/` `73 → 88`, `/hajj-umrah-guide.html` `92 → 95`), created `OFFPAGE_CHECKLIST.md`, and verified zero `"TODO"` strings in public `dist/`.

---

## 2. Phase 4 / 5 Verification Table (All 18 Indexable Pages)

Verified automatically by `node scripts/verify-phase2.js` against built `dist/`:

| # | URL | Title Len (≤60) | Desc Len (140–160) | H1 | Canonical Matches `sitemap.xml` | `og:locale` + OG/Twitter | Meta Keywords | Bad Imgs (`alt`/`w`/`h`) | Valid JSON-LD Types |
|---:|---|---:|---:|---:|:---:|:---:|:---:|---:|---|
| 1 | `/` | 52 | 149 | 1 | Yes | `en_IN` (Pass) | None | 0 | `WebSite`, `EducationalOrganization`, `BreadcrumbList`, `FAQPage`, `Course` |
| 2 | `/courses/` | 53 | 144 | 1 | Yes | `en_IN` (Pass) | None | 0 | `EducationalOrganization`, `BreadcrumbList`, `FAQPage`, `Course` |
| 3 | `/courses/aalimah-darse-nizami-online/` | 52 | 145 | 1 | Yes | `en_IN` (Pass) | None | 0 | `EducationalOrganization`, `BreadcrumbList`, `FAQPage`, `Course` |
| 4 | `/courses/qirat-tajweed-online-for-girls/` | 46 | 147 | 1 | Yes | `en_IN` (Pass) | None | 0 | `EducationalOrganization`, `BreadcrumbList`, `FAQPage`, `Course` |
| 5 | `/courses/muballigha-course/` | 51 | 148 | 1 | Yes | `en_IN` (Pass) | None | 0 | `EducationalOrganization`, `BreadcrumbList`, `FAQPage`, `Course` |
| 6 | `/admissions/` | 45 | 149 | 1 | Yes | `en_IN` (Pass) | None | 0 | `EducationalOrganization`, `BreadcrumbList`, `FAQPage` |
| 7 | `/fees-and-timings/` | 45 | 148 | 1 | Yes | `en_IN` (Pass) | None | 0 | `EducationalOrganization`, `BreadcrumbList`, `FAQPage` |
| 8 | `/faq/` | 47 | 150 | 1 | Yes | `en_IN` (Pass) | None | 0 | `EducationalOrganization`, `BreadcrumbList`, `FAQPage` |
| 9 | `/contact/` | 48 | 149 | 1 | Yes | `en_IN` (Pass) | None | 0 | `EducationalOrganization`, `BreadcrumbList`, `FAQPage` |
| 10 | `/about/` | 51 | 145 | 1 | Yes | `en_IN` (Pass) | None | 0 | `EducationalOrganization`, `BreadcrumbList`, `FAQPage` |
| 11 | `/hajj-umrah-guide.html` | 50 | 146 | 1 | Yes | `en_IN` (Pass) | None | 0 | `BreadcrumbList`, `Article`, `EducationalOrganization`, `HowTo`, `FAQPage` |
| 12 | `/womens-namaz-guide.html` | 55 | 147 | 1 | Yes | `en_IN` (Pass) | None | 0 | `BreadcrumbList`, `Article`, `EducationalOrganization`, `HowTo`, `FAQPage` |
| 13 | `/womens-hijab-guide.html` | 52 | 144 | 1 | Yes | `en_IN` (Pass) | None | 0 | `Article`, `EducationalOrganization`, `BreadcrumbList`, `FAQPage` |
| 14 | `/womens-taharah-guide.html` | 53 | 144 | 1 | Yes | `en_IN` (Pass) | None | 0 | `Article`, `EducationalOrganization`, `HowTo`, `BreadcrumbList`, `FAQPage` |
| 15 | `/daily-duas.html` | 50 | 148 | 1 | Yes | `en_IN` (Pass) | None | 0 | `Article`, `EducationalOrganization`, `BreadcrumbList` |
| 16 | `/zakat-calculator.html` | 54 | 142 | 1 | Yes | `en_IN` (Pass) | None | 0 | `Article`, `EducationalOrganization`, `WebApplication`, `BreadcrumbList`, `FAQPage` |
| 17 | `/islamic-quiz.html` | 54 | 146 | 1 | Yes | `en_IN` (Pass) | None | 0 | `Article`, `EducationalOrganization`, `WebApplication`, `BreadcrumbList` |
| 18 | `/tosha-khatam-qadria.html` | 57 | 150 | 1 | Yes | `en_IN` (Pass) | None | 0 | `Article`, `EducationalOrganization`, `HowTo`, `BreadcrumbList`, `FAQPage` |

**Unverified Schema Check (All 63 Routes):** Confirmed `0` occurrences of `AggregateRating`, `"Review"`, or `SoftwareApplication` across all JSON-LD scripts in `dist/` (enforced in `scripts/verify-phase2.js`).

---

## 3. Compressed Mobile Lighthouse Results (`dist/` with Brotli/Gzip)

| Route | Before Perf | After Perf | FCP (Before → After) | LCP (Before → After) | TBT (Before → After) | CLS (Before → After) | A11y / BP / SEO (After) |
|---|---:|---:|---|---|---|---|---|
| `/` | `69` | **`87`** | `1.7 s` → `1.5 s` | `1.7 s` → `1.5 s` | `1,540 ms` → `480 ms` | `0.071` → `0.028` | `100` / `100` / `100` |
| `/courses/` | `73` | **`88`** | `1.7 s` → `0.6 s` | `1.7 s` → `0.6 s` | `1,420 ms` → `490 ms` | `0` → `0.031` | `98` / `100` / `100` |
| `/hajj-umrah-guide.html` | `92` | **`95`** | `1.9 s` → `0.8 s` | `1.9 s` → `0.8 s` | `290 ms` → `260 ms` | `0` → `0` | `100` / `100` / `100` |

**Key CWV Fixes Applied:** Deferred GA4 (`gtag.js`), deferred Service Worker registration, switched Google Fonts to non-blocking load (`display=optional` on `/`), hid `#loader` overlay cleanly on initial paint, removed sticky header `backdrop-filter: blur(10px)` & initial `onScroll` layout read & `#faq` `load` `max-height` reflow, deferred Feature #3/#5 setup & lazy particle canvas DOM attachment via `IntersectionObserver`, and extracted on-demand `assets/home-translations.js` (~35 KB) + deferred `assets/home-deferred.js` (~34 KB).

---

## 4. Remaining Owner Action & TODO Items (`TODO-CONFIRM` / Review Pending)

*(Resolved items: official email `madrastussalikatlilbanat@gmail.com`, merged Deeniyat model, Zakat `Sample Defaults`, leadership names `Ustadha Fatimah Rashida` / `Maulana Abdul Qadeer`, `5+ years` & `500+ students` stats, and per-course IST timetable ONLY.)*

| Item | Current Status in Repo / Config | Required Action from Owner / Scholar |
|---|---|---|
| **2027 Batch Start Date** | `data/site.json`: `"batchStartDate": "TODO-CONFIRM"` (`"To be announced"` in `dist/`) | Confirm exact 2027 batch start date (for admissions UI & `CourseInstance.startDate`). |
| **2027 Calendar Event Dates** | `data/events.json`: `Ramadan Intensive (~Feb 2027)`, `Annual Exams (Apr 2027)`, `Graduation Day (May 2027)`, `Qur'an Competition (Sept 2027)`, `Annual Jalsa (Dec 2027)` marked `"TODO-CONFIRM"` | Confirm exact Gregorian calendar dates as announced (retaining moon-sighting note for Islamic months). |
| **Trust / Wakf Registration No.** | `data/site.json`: `"registrationNo": "TODO-CONFIRM"` (`"Pending"` in `dist/`) | Provide legal Trust/Wakf Registration No. (or confirm `"pending"`). |
| **Google Play Store Listing URL** | `data/site.json`: `"playStoreUrl": "TODO-CONFIRM"` (hidden in `dist/`, showing GitHub APK v1.0.13) | Provide live Play Store URL or confirm `"none"`. |
| **App Rating, Downloads & APK SHA-256** | `data/site.json`: `"rating"`, `"downloads"`, `"sha256"` flagged `"TODO-CONFIRM"` (hidden from UI & schema) | Supply Play Console proof for rating/downloads (if desired) and real SHA-256 digest of `mslb-release-v50.apk`. |
| **Ustadha Profiles & Credentials** | `/ustadhas/` and 4 `/ustadhas/<slug>/` profiles carry `noindex` & `TODO-CONFIRM` bio note | Supply verified individual Ustadha qualifications (Sanad-issuing Jamia) & short approved bios. |
| **Legal, Policy & Donation Transparency** | `/privacy-policy/`, `/terms/`, `/donation-policy/`, `/donate/`, `/trust.html` (`noindex`) await legal/trust review | Complete legal, DPDP grievance officer, 80G tax status, UPI VPA & NEFT/IMPS bank review (`OWNER_TODO.md`). |
| **Vision 2030 Statuses & Curriculum Certifier** | `data/events.json` milestones marked `TODO-CONFIRM`; certifier jamia/mufti pending | Confirm status (`in-progress`/`planned`) per Vision 2030 milestone & curriculum accreditor wording. |
| **Parent/Student Testimonials & Consent** | First-name/city quotes on `index.html` (`FAQ`/`Review` schema omitted) | Obtain written consent + city/year before publishing expanded testimonial claims or `Review` schema. |
| **Seasonal 2027 Guides (`4` pages)** | Contain `[TODO-REVIEW-BY-USTADHA]` (`noindex`, hidden in `dist/`) | Have qualified Ustadha review Fiqh, Fitrana, Qurbani & Ashura sections using `PREVIEW=1 npm run build`. |
| **Urdu & Hindi Localization (`18` pages)** | All 9 `/ur/` + 9 `/hi/` pages marked `noindex` (12 contain `[TODO-REVIEW-BY-USTADHA]`) | Have native Urdu/Hindi speaker + Ustadha verify religious & institutional wording (`TRANSLATION_REVIEW.md`). |
| **Standalone Domain & Physical Address** | Currently on `mslb.nooreharam.com`; Hubli operational street noted | Confirm whether to keep subdomain or migrate to standalone domain; confirm postal/DPDP contact address. |

---

## 5. Non-Indexable (`noindex`) Pages Inventory & Unlock Criteria (45 URLs)

All **45** pages below output `<meta name="robots" content="noindex">` and are excluded from `sitemap.xml`:

### A. Additional Course Detail Pages (`10` URLs — `index: false` in `data/pages.json`)
- `/courses/rabiya-alimah-foundation/`
- `/courses/ula-alimah-year-1/`
- `/courses/aidadiya-alimah-year-2/`
- `/courses/salisa-alimah-year-3/`
- `/courses/khamsa-alimah-year-4-sanad/`
- `/courses/madani-qaida/`
- `/courses/nazara-quran/`
- `/courses/arabic-grammar-sarf-nahw/`
- `/courses/urdu-course/`
- `/courses/free-short-courses/`
- **What unlocks each:** Expand unique syllabus/booklist/learning-outcome copy per course (verified by owner/Ustadha, ensuring ≥600 non-boilerplate words with verified schedule & batch start date), then flip `index: true` in `data/pages.json`.

### B. Ustadha Directory & Profiles (`5` URLs — `index: false` in `data/pages.json`)
- `/ustadhas/`, `/ustadhas/sumra-fatma/`, `/ustadhas/firdous-banu/`, `/ustadhas/afnaz-razviya/`, `/ustadhas/anjum-razviya/`
- **What unlocks each:** Verified educational qualifications, Sanad details, and approved short biographies supplied by the institution (`OWNER_TODO.md`), then flip `index: true`.

### C. Institutional Utility, Legal & App Pages (`8` URLs — `index: false` in `data/pages.json`)
- `/mobile-app/` — Unlocks with confirmed `playStoreUrl` (or `"none"`), APK SHA-256 checksum, and verified release specs.
- `/donate/` & `/donation-policy/` — Unlock after owner confirms official UPI/bank details, operational transparency wording, Trust Registration No., and 80G tax status.
- `/vision-2030/` — Unlocks once real milestone statuses (`in-progress`/`planned`) and founding/roadmap dates are confirmed.
- `/privacy-policy/` & `/terms/` — Unlock after legal/owner review and confirmation of DPDP grievance officer contact (`OWNER_TODO.md`).
- `/trust.html` — Unlocks after Trust/Wakf Registration No. and formal governance/safeguarding review are confirmed.
- `/verify.html` — Utility certificate verification tool (should normally **stay `noindex`** permanently to prevent thin/parameter URL indexing).

### D. Seasonal 2027 Fiqh Guides (`4` URLs — `index: false` + `[TODO-REVIEW-BY-USTADHA]`)
- `/ramadan-2027-womens-guide/`
- `/sadaqah-fitr-and-eid-guide/`
- `/hajj-2027-womens-guide/`
- `/islamic-new-year-1449-muharram-ashura/`
- **What unlocks each:** Ustadha religious review via `PREVIEW=1 npm run build`, removal of all `TODO-REVIEW-BY-USTADHA` markers from `src/content/seasonal-2027.js` (note: `src/build.js` blocks indexing automatically if `TODO-REVIEW-BY-USTADHA` remains anywhere in the page content or `scholarReviewNote`), then flip `index: true` in `data/pages.json`.

### E. Localized Urdu & Hindi Pages (`18` URLs — `index: false`)
- **Urdu (`9` URLs):** `/ur/`, `/ur/courses/`, `/ur/courses/aalimah-darse-nizami-online/`, `/ur/courses/qirat-tajweed-online-for-girls/`, `/ur/courses/muballigha-course/`, `/ur/admissions/`, `/ur/fees-and-timings/`, `/ur/faq/`, `/ur/contact/`
- **Hindi (`9` URLs):** `/hi/`, `/hi/courses/`, `/hi/courses/aalimah-darse-nizami-online/`, `/hi/courses/qirat-tajweed-online-for-girls/`, `/hi/courses/muballigha-course/`, `/hi/admissions/`, `/hi/fees-and-timings/`, `/hi/faq/`, `/hi/contact/`
- **UR/HI Unlock & Review Note:** All 18 UR & HI pages were machine-assisted translations and intentionally remain `noindex` (`exclude from sitemap.xml`). Before indexing any UR or HI page, preview with `PREVIEW=1 npm run build`, have a native Urdu/Hindi speaker and qualified Ustadha review religious terminology (`Maslak`, `Fiqh`, `Sanad`, course summaries, FAQs; see `TRANSLATION_REVIEW.md`), remove any `scholarReviewNote` (`TODO-REVIEW-BY-USTADHA`) markers in `src/content/localized-pages.js`, and flip `index: true` per verified URL in `data/pages.json`.

---

## 6. Exact `"Flip to Index"` Procedure in `data/pages.json`

To publish any reviewed page into search engines and `sitemap.xml`:

1. **Preview Internal Markers First:**
   ```powershell
   $env:PREVIEW="1"; npm run build
   ```
   Open the generated HTML (or inspect `src/content/*.js`) to review any remaining `TODO-CONFIRM` or `[TODO-REVIEW-BY-USTADHA]` notices on that page.
2. **Resolve & Remove Review Markers:**
   - Replace `TODO-CONFIRM` values in `data/site.json`, `data/events.json`, or the page's source file with verified owner facts.
   - If the page has `scholarReviewNote: '... TODO-REVIEW-BY-USTADHA'` or inline `TODO-REVIEW-BY-USTADHA` in `src/content/*.js`, clear `scholarReviewNote` (`''`) and remove the marker once the Ustadha approves the text (`src/build.js` automatically forces `noindex` whenever `TODO-REVIEW-BY-USTADHA` appears anywhere in the page payload).
3. **Flip `"index": false` -> `"index": true` in `data/pages.json`:**
   - Locate the page entry inside `data/pages.json`, e.g.:
     ```json
     { "path": "/ramadan-2027-womens-guide/", "file": "ramadan-2027-womens-guide/index.html", "index": true, "lastUpdated": "2027-01-15", "lastUpdatedLabel": "January 15, 2027" }
     ```
   - Update `"index": true`, `"lastUpdated"` (`YYYY-MM-DD`), and `"lastUpdatedLabel"` to the verification date.
4. **Rebuild & Re-Verify Public `dist/`:**
   ```powershell
   Remove-Item Env:PREVIEW -ErrorAction SilentlyContinue
   npm run build
   node scripts/verify-phase2.js
   ```
   Wait — note `scripts/verify-phase2.js` expects `expectedIndexableUrls` dynamically from `data/pages.json` (`pagesMeta.pages.filter(p => p.index)`), so adding `index: true` automatically validates the updated `sitemap.xml`, `robots` meta, `title`/`description`/schema rules, and zero `TODO` strings in `dist/`.
5. **Commit & Submit Updated URL:** Commit changes, deploy `dist/`, and request indexing for the newly added URL in Google Search Console.
