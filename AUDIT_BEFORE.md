# Baseline Audit Report (AUDIT_BEFORE.md) — Madarsa Tus Salikat Lil Banat
**Date:** November 24, 2026  
**Auditor:** Senior Full-Stack Engineer, Technical SEO & Accessibility Auditor  
**Live Target:** `https://mslb.nooreharam.com/` (Netlify Global Edge CDN)  
**Parent Entity:** `https://nooreharam.com/` (Noor-e-Haram Tours & Travels Hubli)  

---

## 1. Stack, Hosting & Technical Architecture

| Component | Current Implementation | Observations / Risk |
|---|---|---|
| **Hosting & CDN** | Netlify Global Edge (`mslb-nooreharam.netlify.app`), custom domain `mslb.nooreharam.com` | Fast static hosting, automated SSL (Let's Encrypt), HTTP/2 enabled. |
| **Frontend Stack** | Pure Vanilla HTML5, CSS3, ES6+ JavaScript, Service Worker (`sw.js`, PWA) | Fast baseline execution, but heavy Three.js / 3D Canvas scripts run eagerly on main thread. |
| **Backend / DB** | None (Static Serverless Client) | Form submissions currently use Formspree/Web3Forms/WhatsApp links. No server-side certificate verification or payment webhook processing. |
| **Typography & Fonts** | Google Fonts (`Amiri`, `Noto Nastaliq Urdu`, `Inter`, `Outfit`) | Multiple web font weights loaded; need subsetting and strict `font-display: swap`. |
| **Multi-Language (i18n)** | Client-side DOM translation (`data-lang-show`, `data-i18n`, JS toggles for UR/Roman/EN/HI/AR/KN) | Client-side switching works, but lack of dedicated localized subpaths (`/ur/`, `/hi/`, `/ar/`, `/kn/`) limits international organic SEO indexing. |
| **Analytics & SEO** | Google Analytics 4 (`G-3F754EQZGL`), Schema.org JSON-LD | GA4 is present. Schema exists but contains unverified claims and static dates. |
| **Parent Domain Relation** | `mslb.nooreharam.com` is a subdomain of `nooreharam.com` | `nooreharam.com` is an Umrah & Hajj travel agency. There are zero back-links from the parent site to `mslb`. The madrasa requires clean brand separation and an eventual migration plan to its own standalone domain. |

---

## 2. Lighthouse Mobile Baseline (Slow 4G, Mid-Range Mobile Profile)

Audited via Lighthouse 13.6.0 on `https://mslb.nooreharam.com/`:

| Category | Score | Real-Device Measurement | Target |
|---|:---:|:---:|:---:|
| **Performance** | **36 / 100** 🔴 | High CPU blocking from 3D scripts & eager asset loading | **≥ 90 / 100** |
| **Accessibility** | **100 / 100** 🟢 | Axe WCAG 2.2 AA compliant on homepage | **100 / 100** |
| **Best Practices** | **100 / 100** 🟢 | Modern HTTPS, secure headers | **100 / 100** |
| **SEO** | **100 / 100** 🟢 | Crawlable, structured meta tags present | **100 / 100** |

### Core Web Vitals Breakdown (Mobile):
* **First Contentful Paint (FCP):** 1.8 s 🟠
* **Largest Contentful Paint (LCP):** 7.6 s 🔴 *(Target: < 2.5s)*
* **Total Blocking Time (TBT):** 9,190 ms 🔴 *(Target: < 200ms)*
* **Cumulative Layout Shift (CLS):** 0.005 🟢 *(Target: < 0.1)*
* **Speed Index:** 9.9 s 🔴

> **Root Cause of Performance 36:**  
> The 3D interactive globe and 3D prospectus canvas execute immediately upon initial script load, locking the mobile main thread for over 9 seconds. Deferring 3D initialization until viewport entry / user interaction, adding a 2D lightweight fallback, and code-splitting will instantly recover performance above 90.

---

## 3. Page-by-Page Comprehensive Inventory & Audit

### Summary Matrix of All 10 Routes:

| Route / File | Title Length | Meta Desc Length | H1 Count | Axe Violations | 360px Mobile Overflow | Key Findings & Anomalies |
|---|:---:|:---:|:---:|:---:|:---:|---|
| **`/` (`index.html`)** | 93 chars 🔴 | 258 chars 🔴 | 1 | 0 | 0px (No overflow) | Unsubstantiated claims (4.8★, 2000+ downloads, 500+ students, 5+ yrs, unregistered trust, generic staff names). Heavy 3D scripts. |
| **`/hajj-umrah-guide.html`** | 80 chars 🔴 | 206 chars 🔴 | 1 | 1 serious 🟠 | 0px | Contrast issue on `.brand-sub`. Needs scholar citations, last-reviewed date, and separation from travel sales. |
| **`/womens-namaz-guide.html`** | 84 chars 🔴 | 210 chars 🔴 | 1 | 1 serious 🟠 | 0px | Contrast issue on `.brand-sub`. Sourced from Hanafi fiqh but needs explicit book/volume/page references. |
| **`/womens-hijab-guide.html`** | 82 chars 🔴 | 218 chars 🔴 | 1 | 1 serious 🟠 | 0px | Contrast issue on `.brand-sub`. Interactive mahram checker functional, needs scholar sign-off flag. |
| **`/womens-taharah-guide.html`** | 84 chars 🔴 | 222 chars 🔴 | 1 | 1 serious 🟠 | 0px | Contrast issue on `.brand-sub`. Sensitive fiqhi guide for sisters; needs author/reviewer attribution. |
| **`/daily-duas.html`** | 85 chars 🔴 | 183 chars 🔴 | 1 | 1 serious 🟠 | 0px | Contrast issue on `.brand-sub`. Authentic duas; needs audio check & verified Uthmani script diacritics. |
| **`/zakat-calculator.html`** | 99 chars 🔴 | 215 chars 🔴 | 1 | 1 serious 🟠 | 0px | Contrast issue on `.brand-sub`. Gold/Silver rates hardcoded; needs live API with cache and manual override. |
| **`/islamic-quiz.html`** | 93 chars 🔴 | 190 chars 🔴 | 1 | 1 serious 🟠 | 0px | Contrast issue on `.brand-sub`. Client-side generates "Aalimah Sanad" without watermark. Answers in client script. |
| **`/tosha-khatam-qadria.html`** | 96 chars 🔴 | 229 chars 🔴 | 1 | 1 serious 🟠 | 0px | Contrast issue on `.brand-sub`. Bareilly Sharif 30-couplet edition; respectful tone, needs scholar review note. |
| **`/404.html`** | 46 chars 🟢 | Missing (0) 🔴 | 1 | 0 | 0px | Missing meta description; needs search and navigation links to new guide URLs. |

---

## 4. Trust, Claims & Consistency Audit (P0 Issues Identified)

1. **Android App & Google Play Claims:**
   - Homepage claims: `"4.8★"` rating and `"2,000+ downloads"`.
   - The button `"Get it on Google Play"` links to generic `https://play.google.com/store`.
   - *Action required:* Strip unverified rating and download counters unless proven. Display direct APK install guide with checksum, version (v1.0.13 Build 50), and size until a verified Play Store listing exists.
2. **Sanad & Certificate Generator Integrity:**
   - Any user can enter any name on `/islamic-quiz.html` and generate an official-looking `"Aalimah Sanad"`.
   - *Action required:* Apply prominent diagonal watermark `"DEMO — NOT AN OFFICIAL SANAD"`, rename feature to `"Preview Certificate (Demo)"`, and restrict real sanads to backend-issued credentials with unique IDs.
3. **Claims Audit:**
   - `"Maslak Aala Hazrat Certified Curriculum"` (certification body unverified).
   - Superlatives: `"World-class online madrasa"`, `"500+ students"`, `"5+ years"`.
   - `"Registered Educational Trust — Registration No. on Request"`.
   - *Action required:* Replace with verified facts or graceful placeholders `[[OWNER_TO_CONFIRM]]`. Move trust details to `/trust.html` or omit registration claim.
4. **Board & Staff Names:**
   - Principal `"Fatimah Rashida"` and Director `"Maulana Abdul Qadeer"` appear generic.
   - *Action required:* Add `[[OWNER_TO_CONFIRM: <real names, credentials, photos>]]`, log in `OWNER_TODO.md`, and hide unverified placeholder cards.
5. **Stale & Hard-Coded Information:**
   - Academic Year labeled `"2025–26"` rather than dynamic current cycle.
   - Campus tile named `"Our Campus"` on a 100% online institution.
   - Batch windows (7–9 AM, 2–4 PM, 6–8 PM IST) conflict with timetable slots (10:00 AM, 11:00 AM, etc.).
   - Gold and silver prices in Zakat Calculator are fixed static numbers.

---

## 5. Accessibility & Contrast Baseline

* **axe-core automated scan:**
  - `index.html`: 0 critical, 0 serious violations.
  - Guide pages (`hajj-umrah-guide.html`, etc.): 1 serious violation (`.brand-sub` text color contrast ratio fails WCAG AA 4.5:1 on gold/dark background).
* **Keyboard Navigation:**
  - Interactive elements focusable, but skip-to-content links and modal focus traps require full validation across all subpages.
* **Screen Reader / RTL:**
  - Root `dir="rtl"` applied for Urdu pages, but embedded Arabic Ayahs and English quotes require per-element `lang` and `dir` tags.

---

## 6. Sitemaps, Robots & Parent Domain Review

* **`robots.txt`:** Fully valid, points to `https://mslb.nooreharam.com/sitemap.xml`.
* **`sitemap.xml`:** Lists all 10 pages with `<lastmod>2026-10-10</lastmod>`. Needs update to include hreflang alternates and any new canonical paths.
* **Parent Site (`nooreharam.com`):** Active on Netlify. Promotes Hajj & Umrah pilgrimage packages. No direct linking or confusion with the madrasa; migration plan for independent madrasa domain prepared for Phase 4.
