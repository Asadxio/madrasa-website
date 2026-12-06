# Off-Page SEO, Distribution & 2027 Content Calendar (`OFFPAGE_CHECKLIST.md`)

**Institution:** Madarsa Tus Salikat Lil Banat  
**Primary Domain:** `https://mslb.nooreharam.com/`  
**Verified Contact:** `+91 63669 19122` · `madrastussalikatlilbanat@gmail.com`  
**Canonical Sitemap:** `https://mslb.nooreharam.com/sitemap.xml` (currently **18 indexable URLs**)

> [!NOTE]
> All 2027 Hijri / seasonal dates below are **approximate** and **subject to official moon sighting** in your region. Seasonal 2027 guide drafts (`/ramadan-2027-womens-guide/`, `/sadaqah-fitr-and-eid-guide/`, `/hajj-2027-womens-guide/`, `/islamic-new-year-1449-muharram-ashura/`) currently remain `noindex` until reviewed and approved by a qualified Ustadha (`[TODO-REVIEW-BY-USTADHA]`).

---

## 1. Search Engine Webmaster Setup & Monitoring

- [ ] **Google Search Console (`https://search.google.com/search-console`):**
  - Verify domain/URL-prefix property for `https://mslb.nooreharam.com/` (HTML verification meta tag `google-site-verification` and `google7ebfe9198d39d999.html` are already present).
  - Submit sitemap URL: `https://mslb.nooreharam.com/sitemap.xml`.
  - Inspect & request indexing for priority URLs: `/`, `/courses/`, `/courses/aalimah-darse-nizami-online/`, `/courses/qirat-tajweed-online-for-girls/`, `/courses/muballigha-course/`, `/admissions/`, `/fees-and-timings/`, `/about/`, `/faq/`, `/contact/`, plus all 8 standalone guides.
  - Monitor **Coverage / Pages** to confirm zero unintended indexing of utility pages (`/verify.html`, `/trust.html`) and verify clean canonical consolidation (non-www, HTTPS, trailing-slash rules via `netlify.toml`).
  - Monitor **Core Web Vitals (Mobile)** and **Enhancements** (`FAQPage`, `Course`, `BreadcrumbList`, `Article`).
- [ ] **Bing Webmaster Tools (`https://www.bing.com/webmasters`):**
  - Import property directly from Google Search Console or verify via meta tag / XML file.
  - Submit `https://mslb.nooreharam.com/sitemap.xml`.
  - Enable **IndexNow** if desired for rapid URL refresh after flipping `index: true` on reviewed pages.

---

## 2. Social Profiles & Bio Links with UTM Tracking

Use consistent UTM parameters across official channels so GA4 (`G-3F754EQZGL`) accurately attributes admissions leads (`generate_lead` & `whatsapp_click` events).

### Official Channel Links & UTM Templates
- **YouTube (`https://www.youtube.com/@Madrastussalikat`):**
  - Channel Banner / About Link (Main Website):  
    `https://mslb.nooreharam.com/?utm_source=youtube&utm_medium=channel_profile&utm_campaign=admissions_2027`
  - Video Description Block (Add to every Dars / Tajweed / Bayan upload):
    ```text
    Admissions Open 2027 — Madarsa Tus Salikat Lil Banat (Online Girls-Only Madrasa | Maslak Aala Hazrat, Hanafi Fiqh)
    • Explore All 12 Courses: https://mslb.nooreharam.com/courses/?utm_source=youtube&utm_medium=video_desc&utm_campaign=courses_2027
    • Online Aalimah (Darse Nizami 5-Year): https://mslb.nooreharam.com/courses/aalimah-darse-nizami-online/?utm_source=youtube&utm_medium=video_desc&utm_campaign=aalimah_2027
    • Qirat & Tajweed for Girls: https://mslb.nooreharam.com/courses/qirat-tajweed-online-for-girls/?utm_source=youtube&utm_medium=video_desc&utm_campaign=qirat_2027
    • Apply / Book Free Demo Class: https://mslb.nooreharam.com/admissions/?utm_source=youtube&utm_medium=video_desc&utm_campaign=admissions_2027
    • Women's Namaz Guide (Hanafi): https://mslb.nooreharam.com/womens-namaz-guide.html?utm_source=youtube&utm_medium=video_desc&utm_campaign=guides
    WhatsApp Desk: +91 63669 19122
    ```
- **Instagram (`https://www.instagram.com/madarsatussalikatlilbanat`):**
  - Bio Link (Admissions / Courses Hub):  
    `https://mslb.nooreharam.com/admissions/?utm_source=instagram&utm_medium=bio&utm_campaign=admissions_2027`
  - Story / Reel CTA Links (seasonal guides / courses):
    - Courses: `https://mslb.nooreharam.com/courses/?utm_source=instagram&utm_medium=story&utm_campaign=courses_2027`
    - Hajj & Umrah Guide: `https://mslb.nooreharam.com/hajj-umrah-guide.html?utm_source=instagram&utm_medium=story&utm_campaign=guides`
- **Telegram (`https://t.me/mtslb`):**
  - Channel Description & Pinned Message URL:  
    `https://mslb.nooreharam.com/courses/?utm_source=telegram&utm_medium=pinned_post&utm_campaign=admissions_2027`
  - Guide Share Links (e.g., Daily Duas, Namaz, Zakat Calculator):  
    `https://mslb.nooreharam.com/daily-duas.html?utm_source=telegram&utm_medium=channel_post&utm_campaign=guides`
- **WhatsApp Channel (`https://whatsapp.com/channel/0029VaNlc0LHltY8ps8ORa2r`):**
  - Share guide updates & admission reminders using `?utm_source=whatsapp&utm_medium=channel&utm_campaign=admissions_2027`.

---

## 3. Reputable Directory & Community Submissions

Submit only accurate institutional facts (name, Hubli, Karnataka location, girls-only Maslak Aala Hazrat identity, official Gmail `madrastussalikatlilbanat@gmail.com`, `+91 63669 19122`, and `https://mslb.nooreharam.com/`). Do **not** invent ratings, unverified registration numbers, or unconfirmed founding metrics.

- [ ] **Google Business Profile** (if operating verifiable office hours Mon–Sat 10:00 AM–7:00 PM IST from Hubli, Karnataka — verify exact physical address rules with `OWNER_TODO.md` before creating a local pin).
- [ ] **Curated Muslim Educational & Women's Learning Directories:**
  - Verified Indian Islamic education & madrasa directories (Ahlus Sunnah / Hanafi community portals).
  - Regional Karnataka / Hubli educational listings.
  - Wikidata / Knowledge Graph consistency (`EducationalOrganization` `sameAs` links already point to YouTube, Instagram, Telegram, WhatsApp Channel).
- [ ] **Digital Outreach to Alumni / Parents:** Invite verified enrolled families and guardians (with consent) to share honest feedback when parent/guardian testimonials are curated for `OWNER_TODO.md`.

---

## 4. 2027 Content & Outreach Calendar (All Hijri Dates Approximate)

> Every Islamic calendar milestone below is **expected around** the indicated Gregorian window and **dependent on official moon sighting**.

| Month (Approx. 2027) | Occasion / Theme | Target URL(s) & Content Action | Pre-Publish Checklist |
|---|---|---|---|
| **Jan – Feb 2027** *(Sha'ban – Ramadan)* | **Ramadan 1448 AH** *(expected around early Feb 2027, moon-sighting dependent)* | Promote Free Ramadan Tarbiyat & Women's Fasting/Taharah guides (`/womens-taharah-guide.html`, `/daily-duas.html`, `/zakat-calculator.html`). Once Ustadha review completes, flip `/ramadan-2027-womens-guide/` to `index: true`. | Confirm 2027 Ramadan Tarbiyat workshop timings & Ustadha approval for `/ramadan-2027-womens-guide/`. |
| **Mar 2027** *(Shawwal 1448 AH)* | **Eid-ul-Fitr & Sadaqah-ul-Fitr** *(expected around early–mid Mar 2027, moon-sighting dependent)* | Highlight `/zakat-calculator.html` (with live local Jeweller rates reminder) & `/womens-namaz-guide.html`. Flip `/sadaqah-fitr-and-eid-guide/` to `index: true` after Ustadha review. | Ustadha verification of Hanafi Fitrana wheat/barley weights & local market pricing note. |
| **May 2027** *(Dhul Hijjah 1448 AH)* | **Hajj & Eid-ul-Adha** *(expected around mid-late May 2027, moon-sighting dependent)* | Feature `/hajj-umrah-guide.html` (already indexed) across YouTube, Telegram, Instagram. Flip `/hajj-2027-womens-guide/` to `index: true` once Ustadha review completes. | Ustadha approval on women's Ihram/Qurbani masala notes on `/hajj-2027-womens-guide/`. |
| **Jun 2027** *(Muharram 1449 AH)* | **Islamic New Year 1449 AH & Ashura** *(expected around early–mid Jun 2027, moon-sighting dependent)* | Share `/daily-duas.html` & Ahl-e-Bayt / Karbala reflections across channels. Flip `/islamic-new-year-1449-muharram-ashura/` to `index: true` once Ustadha review completes. | Ustadha review of Ashura rulings & historical framing. |
| **Sep 2027** *(Rabi-ul-Awwal 1449 AH)* | **Rabi-ul-Awwal / Milad-un-Nabi ﷺ** *(expected around early–mid Sep 2027, moon-sighting dependent)* | Publish Seerat-un-Nabi ﷺ study highlights, Qirat & Naat recitation clips on YouTube (`@Madrastussalikat`), linking to `/courses/muballigha-course/` and `/courses/qirat-tajweed-online-for-girls/`. | Verify event timings & Qirat/Naat competition dates in `data/events.json` (`OWNER_TODO.md`). |
| **Oct – Dec 2027** *(Annual Review & 2028 Prep)* | **Annual Exams, Admissions & Year-End Audit** | Re-run Search Console indexing review, update `data/events.json` for 2028, and evaluate promoting verified Urdu (`/ur/`) & Hindi (`/hi/`) pages after `TRANSLATION_REVIEW.md` sign-off. | Native-speaker + Ustadha review sign-off for `/ur/` & `/hi/`. |
