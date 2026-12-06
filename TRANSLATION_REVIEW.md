# TRANSLATION REVIEW REGISTER (`TRANSLATION_REVIEW.md`)

**Institution:** Madarsa Tus Salikat Lil Banat  
**Phase 3 Localized Subtrees:** Urdu (`/ur/`, `lang="ur" dir="rtl"`) & Hindi (`/hi/`, `lang="hi" dir="ltr"`)  
**Current Indexability Status:** All 18 UR & HI pages are marked `"index": false` (`<meta name="robots" content="noindex">`) and excluded from `sitemap.xml` until approved by a native speaker and senior Ustadha in `data/pages.json`.  
**Preview Command:** Run `PREVIEW=1 npm run build` to inspect visible `[TODO-REVIEW-BY-USTADHA]` badges on religious sections.

---

## 1. Phase 3 Pages Requiring Native-Speaker & Ustadha Review (18 URLs)

### Urdu (`/ur/` — RTL)
| # | URL | File Path | Index Status | Has `[TODO-REVIEW-BY-USTADHA]`? | String Groups to Review |
|---:|---|---|---:|:---:|---|
| 1 | `/ur/` | `ur/index.html` | `noindex` | Yes | Topbar/Nav chrome, Hero intro & Maslak statement, 6 featured course summaries, 3 visible FAQs |
| 2 | `/ur/courses/` | `ur/courses/index.html` | `noindex` | Yes | 12 course table descriptions, `Level 1–5 (Sanad)` naming, fee policy sentence, 2 FAQs |
| 3 | `/ur/courses/aalimah-darse-nizami-online/` | `ur/courses/aalimah-darse-nizami-online/index.html` | `noindex` | Yes | Dars-e-Nizami `Level 1–5 (Sanad)` table, level summaries, Maslak & Fiqh terms, 2 FAQs |
| 4 | `/ur/courses/qirat-tajweed-online-for-girls/` | `ur/courses/qirat-tajweed-online-for-girls/index.html` | `noindex` | Yes | Tajweed/Madd/Ghunnah/Ikhfa terminology, instructor & schedule strings, 2 FAQs |
| 5 | `/ur/courses/muballigha-course/` | `ur/courses/muballigha-course/index.html` | `noindex` | Yes | Dawah/Bayan/domestic fiqh bullet list, Sanad-e-Muballigha string, 2 FAQs |
| 6 | `/ur/admissions/` | `ur/admissions/index.html` | `noindex` | No | 3-step admission process, WhatsApp CTA, trial class FAQ |
| 7 | `/ur/fees-and-timings/` | `ur/fees-and-timings/index.html` | `noindex` | No | 3 general batch windows (`7–9 AM`, `2–4 PM`, `6–8 PM IST`), 12-course schedule table, 2 fee/waiver FAQs |
| 8 | `/ur/faq/` | `ur/faq/index.html` | `noindex` | Yes | 5 FAQs covering girls-only scope, Level 1–5 Aalimah order, Maslak/Fiqh, merged Deeniyat, demo quiz Sanad notice |
| 9 | `/ur/contact/` | `ur/contact/index.html` | `noindex` | No | Hubli address in Urdu, Mon–Sat 10 AM–7 PM IST hours, WhatsApp & email card |

### Hindi (`/hi/` — LTR)
| # | URL | File Path | Index Status | Has `[TODO-REVIEW-BY-USTADHA]`? | String Groups to Review |
|---:|---|---|---:|:---:|---|
| 10 | `/hi/` | `hi/index.html` | `noindex` | Yes | Devanagari header/nav, Maslak-e-Aala Hazrat / Fiqh Hanafi intro, 6 course cards, 3 visible FAQs |
| 11 | `/hi/courses/` | `hi/courses/index.html` | `noindex` | Yes | 12 course table descriptions, `Level 1–5` terminology, nominal fee summary, 2 FAQs |
| 12 | `/hi/courses/aalimah-darse-nizami-online/` | `hi/courses/aalimah-darse-nizami-online/index.html` | `noindex` | Yes | 5-level `Rabiya..Khamsa` Devanagari table, Sanad wording, 2 FAQs |
| 13 | `/hi/courses/qirat-tajweed-online-for-girls/` | `hi/courses/qirat-tajweed-online-for-girls/index.html` | `noindex` | Yes | Makharij/Madd/Ghunnah/Ikhfa Devanagari nukta consistency, 2 FAQs |
| 14 | `/hi/courses/muballigha-course/` | `hi/courses/muballigha-course/index.html` | `noindex` | Yes | Dawah/Bayan/family guidance terms, schedule & duration, 2 FAQs |
| 15 | `/hi/admissions/` | `hi/admissions/index.html` | `noindex` | No | 3-step admission prose, office hours, trial class FAQ |
| 16 | `/hi/fees-and-timings/` | `hi/fees-and-timings/index.html` | `noindex` | No | 3 general batch windows (`7–9 AM`, `2–4 PM`, `6–8 PM IST`), 12-course schedule table, 2 fee/scholarship FAQs |
| 17 | `/hi/faq/` | `hi/faq/index.html` | `noindex` | Yes | 5 FAQs covering girls-only scope, `Level 1–5 (Sanad)` progression, Maslak/Fiqh, merged Deeniyat, demo certificate notice |
| 18 | `/hi/contact/` | `hi/contact/index.html` | `noindex` | No | Hubli address in Hindi, office hours, official email & WhatsApp card |

---

## 2. Core Religious Terminology Consistency Checklist

- **Institution:** `مدرسۃ السالکات للبنات` (UR) / `मदरसा-तुस-सालिकात लिल-बनात` (HI)
- **Aqeedah / Maslak:** `اہلسنت و الجماعت • مسلکِ اعلیٰ حضرت • فقہِ حنفی` (UR) / `अहलुस सुन्नत वल जमात • मसलक-ए-आला हज़रत • फ़िक़्ह हनफ़ी` (HI)
- **Aalimah Levels:** `رابعہ (درجہ 1 از 5)` through `خامسہ (درجہ 5 از 5 — سند)` (UR) / `राबिया (स्तर 1/5)` through `ख़म्सा (स्तर 5/5 — सनद)` (HI)
- **Arabic & Kannada (unchanged):** Kept as existing on-page toggle (`TRANSLATIONS` in `index.html`) without standalone `/ar/` or `/kn/` pages or `hreflang` links.
