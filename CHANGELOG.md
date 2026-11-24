# CHANGELOG (CHANGELOG.md)
All notable changes to the Madarsa Tus Salikat Lil Banat website will be documented in this file, structured strictly by phase.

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
