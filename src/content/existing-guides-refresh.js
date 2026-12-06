// Clean, factual, non-doctrinal portal & course cross-links for the 8 existing guides.
// Preserves original religious text intact without adding unreviewed fiqh commentary.
// Visible FAQ blocks render any pre-existing FAQPage Q&As from that page's own JSON-LD so schema & visible copy match identically.

const EXISTING_GUIDE_UPDATES = {
  'hajj-umrah-guide.html': {
    courseLinksHtml: '<a href="/courses/free-short-courses/">Free Weekend Short Courses (Hajj &amp; Umrah)</a> • <a href="/courses/">All 12 Courses</a> • <a href="/womens-hijab-guide.html">Hijab &amp; Mahram Checker</a> • <a href="/womens-taharah-guide.html">Taharah &amp; Ghusl Guide</a>',
    introText: 'Need live classroom guidance with our female Ustadahs before travel? Review our <a href="/courses/free-short-courses/">Free Short Courses</a> or inquire via <a href="/admissions/">Admissions 2027</a>.'
  },
  'daily-duas.html': {
    courseLinksHtml: '<a href="/courses/madani-qaida/">Madani Qaida</a> • <a href="/courses/arabic-grammar-sarf-nahw/">Arabic Grammar (Sarf-o-Nahw)</a> • <a href="/womens-namaz-guide.html">Women\'s Namaz Guide</a> • <a href="/courses/">All 12 Courses</a>',
    introText: 'To practice Arabic pronunciation or learn sentence meaning alongside daily Duas, explore <a href="/courses/madani-qaida/">Madani Qaida</a> and <a href="/courses/arabic-grammar-sarf-nahw/">Arabic Grammar (Sarf-o-Nahw)</a>.'
  },
  'islamic-quiz.html': {
    courseLinksHtml: '<a href="/courses/">All 12 Official Courses</a> • <a href="/courses/aalimah-darse-nizami-online/">Online Aalimah (Darse Nizami)</a> • <a href="/courses/qirat-tajweed-online-for-girls/">Qirat &amp; Tajweed</a> • <a href="/courses/muballigha-course/">Muballigha Course</a> • <a href="/verify.html">Verification Portal</a>',
    introText: 'Notice: Passing this quiz generates a watermarked <strong>Participation Preview Certificate (Demo)</strong> only — it is not an official Aalimah Sanad. Official graduation Sanads are issued solely after enrolled completion of <a href="/courses/khamsa-alimah-year-4-sanad/">Khamsa — Level 5 of 5 (Sanad)</a> and verified via <a href="/verify.html">/verify.html</a>. Explore our structured curriculum across the <a href="/courses/">12 courses</a>, review <a href="/fees-and-timings/">fees &amp; timings</a>, or practice using our <a href="/womens-namaz-guide.html">Namaz</a>, <a href="/womens-taharah-guide.html">Taharah</a>, <a href="/womens-hijab-guide.html">Hijab</a>, and <a href="/zakat-calculator.html">Zakat</a> tools.'
  },
  'womens-namaz-guide.html': {
    courseLinksHtml: '<a href="/courses/free-short-courses/">Free Short Courses (Women\'s Namaz)</a> • <a href="/courses/rabiya-alimah-foundation/">Rabiya (Alimah Foundation)</a> • <a href="/womens-taharah-guide.html">Taharah Guide</a> • <a href="/womens-hijab-guide.html">Hijab Guide</a>',
    introText: 'To learn prayer essentials in a live female-only classroom, see our <a href="/courses/free-short-courses/">Free Short Courses</a> (Weekend Sessions, 11:00 AM IST) or <a href="/courses/aalimah-darse-nizami-online/">Online Aalimah (Dars-e-Nizami)</a>.'
  },
  'womens-hijab-guide.html': {
    courseLinksHtml: '<a href="/courses/muballigha-course/">Muballigha Course</a> • <a href="/courses/aalimah-darse-nizami-online/">Online Aalimah (Dars-e-Nizami)</a> • <a href="/hajj-umrah-guide.html">Women\'s Hajj &amp; Umrah Guide</a>',
    introText: 'All courses at Madarsa Tus Salikat Lil Banat operate in a girls-only online format. Browse our <a href="/courses/">12 official courses</a> or check <a href="/admissions/">2027 admissions</a>.'
  },
  'womens-taharah-guide.html': {
    courseLinksHtml: '<a href="/womens-namaz-guide.html">Women\'s Namaz Guide</a> • <a href="/womens-hijab-guide.html">Hijab Guide</a> • <a href="/courses/aalimah-darse-nizami-online/">Online Aalimah Program</a>',
    introText: 'For structured live instruction on daily women\'s fiqh topics under Maslak Aala Hazrat, explore our <a href="/courses/">12 official courses</a> or message <a href="/contact/">admissions WhatsApp (+91 63669 19122)</a>.'
  },
  'zakat-calculator.html': {
    courseLinksHtml: '<a href="/courses/aalimah-darse-nizami-online/">Online Aalimah (Dars-e-Nizami)</a> • <a href="/fees-and-timings/">Fees &amp; Sponsorship Info</a> • <a href="/donate/">Support Education</a>',
    introText: 'Gold and silver prices pre-filled above are sample defaults (<strong>TODO-CONFIRM</strong>) — please enter your local jeweller\'s current rate per gram/tola before finalizing.'
  },
  'tosha-khatam-qadria.html': {
    courseLinksHtml: '<a href="/courses/urdu-course/">Urdu Literacy Course (₹100/mo)</a> • <a href="/courses/madani-qaida/">Madani Qaida</a> • <a href="/daily-duas.html">Daily Masnoon Duas</a> • <a href="/courses/">All 12 Courses</a>',
    introText: 'Sisters wishing to read Urdu Islamic texts smoothly can explore our <a href="/courses/urdu-course/">Online Urdu Course</a>, or strengthen Quran reading in <a href="/courses/madani-qaida/">Madani Qaida</a>.'
  }
};

module.exports = { EXISTING_GUIDE_UPDATES };
