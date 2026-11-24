# CHANGELOG (CHANGELOG.md)
All notable changes to the Madarsa Tus Salikat Lil Banat website will be documented in this file, structured strictly by phase.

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
