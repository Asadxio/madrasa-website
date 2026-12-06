# OWNER TODO LIST (OWNER_TODO.md)
**Institution:** Madarsa Tus Salikat Lil Banat (`mslb.nooreharam.com`)  
**Branch:** `seo-2027`  
**Strict Policy:** Never invent facts. Every missing confirmed value is flagged `TODO-CONFIRM` in config/code and tracked here.

---

## 🔑 Phase 0 & Phase 1 Decisions Pending (`TODO-CONFIRM`)

| Item | Current Code / Config Value | Owner Action Needed |
|---|---|---|
| **Official Email (RESOLVED)** | Standardized to `madrastussalikatlilbanat@gmail.com` across `data/site.json`, HTML, JSON-LD, `/ur/`, `/hi/`, and `trust.html` | Confirmed & applied everywhere |
| **Kids / Adult Deeniyat (RESOLVED)** | Kept merged inside **Madani Qaida** and **100% Free Short Courses** across site, prospectus, FAQs, `/ur/`, `/hi/` | Confirmed & applied |
| **Zakat Calculator Rates (RESOLVED)** | Uses `Sample Defaults` (`7200`/`90`) with editable inputs and NO `"as of"` date | Confirmed & applied |
| **Batch Windows vs Per-Course Timetable (Inconsistency Logged)** | General `#timings-fees` cards & `tzSelect` list `Morning: 7:00 AM–9:00 AM`, `Afternoon: 2:00 PM–4:00 PM`, `Evening: 6:00 PM–8:00 PM IST`; meanwhile individual course IST timings in the table span `7:30 AM` (Madani Qaida), `8:00 AM` (Qirat), `8:30 AM` (Nazara), `9:00 AM` (Muballigha), `10:00 AM` (Rabiya), `11:00 AM` (Ula & Short Courses), `12:00 PM` (Urdu), `1:00 PM` (Arabic Grammar), `2:00 PM` (Aidadiya), `3:30 PM` (Salisa), and `4:30 PM` (Khamsa) | Confirm whether the 3 general batch cards (`7–9 AM`, `2–4 PM`, `6–8 PM IST`) remain general availability windows alongside distinct live class slots, or if timings should be updated |
| **Phase 3 (`/ur/` & `/hi/` Review)** | All 18 `/ur/` & `/hi/` pages are built with `noindex` & excluded from `sitemap.xml` (see `TRANSLATION_REVIEW.md`) | Have native Urdu/Hindi speaker + Ustadha review (`PREVIEW=1 npm run build`) before flipping `index: true` in `data/pages.json` |
| **Ustadha Profiles & Leadership** | `/ustadhas/` and 4 `/ustadhas/<slug>/` profiles reduced to name/subjects/courses taught (`noindex`); leadership names flagged `TODO-CONFIRM` in `/about/`, `trust.html`, `CONTENT_CLAIMS_REVIEW.md` | Supply verified Ustadha bios/credentials & leadership names before enabling indexing in `data/pages.json` |
| **Legal / Policy Pages Review** | `/privacy-policy/`, `/terms/`, `/donation-policy/` aligned with `index.html#legal` and marked `noindex` | Complete legal/owner review before setting `index: true` in `data/pages.json` |
| **2027 Batch Start Date** | `data/site.json`: `"batchStartDate": "TODO-CONFIRM"` (`TBA` in banner) | Provide exact 2027 batch commencement date (for UI + `CourseInstance.startDate`) |
| **2027 Event Dates** | `data/events.json`: Ramadan Intensive (~Feb 2027), Annual Exams (Apr 2027), Graduation Day (May 2027), Qur'an Competition (Sept 2027), Annual Jalsa (Dec 2027) | Confirm exact calendar dates (keeping moon-sighting note on Hijri/Ramadan) |
| **Trust Registration No.** | Footer comment + `data/site.json`: `"registrationNo": "TODO-CONFIRM"` | Provide Trust / Wakf Registration No. (or confirm `"pending"`) |
| **Google Play Store URL** | `data/site.json`: `"playStoreUrl": "TODO-CONFIRM"` (fake `play.google.com/store` removed; showing Android APK direct download) | Provide live Play Store listing URL or confirm `"none"` |
| **App Rating & Downloads** | `data/site.json`: `"rating": "TODO-CONFIRM"`, `"downloads": "TODO-CONFIRM"` (unverified `4.8★ / 2,000+` hidden from UI & schema) | Provide Play Console / analytics proof or keep hidden |
| **APK SHA-256 Checksum** | `data/site.json`: `"sha256": "TODO-CONFIRM: SHA-256 APK Checksum"` | Confirm SHA-256 hash of `mslb-release-v50.apk` (`v1.0.13` Build 50) |
| **Kids / Adult Deeniyat** | Aligned FAQ/Prospectus/subpages with the 12 official courses (`Foundational Deeniyat & Madani Qaida`) | Confirm whether to keep merged into Short Courses & Madani Qaida or add as standalone course(s) |
| **Zakat Reference Rates** | `data/zakat-rates.json`: Gold ₹7,200/g, Silver ₹90/g (`asOfDate: "2026-12-06"`) | Confirm or update reference INR market rates |
| **Vision 2030 Statuses** | `data/events.json`: `in-progress` / `planned` tagged `TODO-CONFIRM` | Confirm real progress status per milestone |
| **Testimonials Consent** | `index.html`: Ruqayyah (Bengaluru), Safia (Hyderabad), Haji Farooq Sahib (Mangaluru) | Confirm written consent & city details for E-E-A-T / Review schema |
| **Web Hosting Config** | Detected Netlify (`.netlify/state.json`, `data-netlify="true"`); created root `netlify.toml` | Confirm Netlify hosting or notify if CDN/host differs |

---

## 🚨 P0 Trust & Truth Verification (Phase 1)

- [ ] **Android App Play Store Listing:**
  - *Current Status:* "Get it on Google Play" button pointed to generic `play.google.com/store`.
  - *Owner Action:* Provide the real Google Play Store package link (e.g. `https://play.google.com/store/apps/details?id=...`). If not yet published, we will display direct APK installation with SHA-256 checksum and version v1.0.13.
- [ ] **App Rating & Downloads:**
  - *Current Status:* Site claimed `4.8★` and `2,000+ downloads`.
  - *Owner Action:* Confirm if real analytics proof exists; otherwise these numbers remain removed.
- [ ] **Trust Legal Registration & Documentation:**
  - *Current Status:* Claimed `Registered Educational Trust — Registration No. on Request`.
  - *Owner Action:* Provide Registered Trust Name, Registration Number, Darpan ID / Trust Deed reference, PAN, and registered address for public `/trust` page. If not legally registered, the word "Registered" must be removed.
- [ ] **Curriculum Certification:**
  - *Current Status:* Claimed `Maslak Aala Hazrat Certified Curriculum`.
  - *Owner Action:* Specify which recognized Islamic body, Jamia, or Mufti certified the syllabus (e.g. Manzar-e-Islam Bareilly, Jamiatur Raza, etc.), or state `Syllabus formulated under authentic Sunni Hanafi scholars of Maslak Aala Hazrat`.
- [ ] **Student & Experience Stats:**
  - *Current Status:* Claims `500+ students`, `5+ years`, `98% completion rate`.
  - *Owner Action:* Provide verifiable student counts and operational founding year, or leave counters hidden.
- [ ] **Board Members, Leadership & Ustadahs:**
  - *Current Status:* Principal named `Fatimah Rashida`, Director named `Maulana Abdul Qadeer`.
  - *Owner Action:* Provide real names, verified qualifications (Dars-e-Nizami / Alimah sanad issuing seminary), city, and consented photos for leadership. Unverified generic placeholder cards are hidden.
- [ ] **Student & Parent Testimonials:**
  - *Current Status:* First names only without city or written permission.
  - *Owner Action:* Supply 3–5 real student/parent testimonials with signed/written consent and city/year.

---

## 💳 Payments, Banking & Donations (Phase 3)

- [ ] **UPI ID & QR Code:**
  - *Owner Action:* Provide official institution UPI VPA (e.g. `madrasa@upi` or bank VPA).
- [ ] **Bank Account Details for Direct NEFT/IMPS:**
  - *Owner Action:* Account Name, Account Number, Bank Name, Branch, IFSC Code.
- [ ] **Donation Transparency:**
  - *Current Status:* "100% of donations go to operations".
  - *Owner Action:* Confirm operational expenditure breakdown or provide annual transparency report PDF.
- [ ] **80G Tax Exemption:**
  - *Owner Action:* Confirm if 80G tax exemption certificate is held. If not, explicitly state: *"Donations are Lillah/Zakat/Sadaqah; 80G tax rebate is currently not applicable."*

---

## 🏛️ Domain & Brand Separation (Phase 4)

- [ ] **Standalone Domain Decision:**
  - *Context:* `mslb.nooreharam.com` is currently a subdomain of `nooreharam.com` (a commercial Hajj/Umrah tour operator).
  - *Owner Action:* Decide whether to register a dedicated domain (e.g. `madrasatussalikat.com` or `mslb.edu.in`) with automated 301 redirection.

---

## 📞 Institutional Contacts & DPDP Privacy (Phase 7)

- [ ] **Official Telephone / WhatsApp Number for Voice Calls:**
  - *Current:* WhatsApp direct link.
  - *Owner Action:* Provide voice call phone number and operational office hours (e.g. 10:00 AM – 5:00 PM IST Mon–Sat).
- [ ] **Physical Postal Address:**
  - *Owner Action:* Provide registered physical premises/postal address for postal correspondence and DPDP compliance.
- [ ] **Data Protection Officer / Grievance Contact:**
  - *Owner Action:* Name and email address of grievance officer for student data handling under India's Digital Personal Data Protection (DPDP) Act.
