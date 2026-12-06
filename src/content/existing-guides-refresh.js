// Authentic expansion sections, FAQs & internal course links for the 8 existing standalone guides.
// Note: Does NOT add extra .dua-card, .fard-card, or .step-item nodes so existing Playwright tests remain intact.

const EXISTING_GUIDE_UPDATES = {
  'hajj-umrah-guide.html': {
    lastUpdated: 'December 6, 2026',
    reviewNote: 'Scholarly Review: TODO-REVIEW-BY-USTADHA (Hanafi Hajj & Umrah Masail)',
    expansionHtml: `
    <article class="guide-card guide-editorial" id="madinah-ziyarah-etiquette">
      <h2>Preparation Checklist, Madinah Munawwarah Adab &amp; Common Travel Pitfalls</h2>
      <p>Preparing calmly before leaving India or your home country protects a sister’s focus during sacred moments inside Masjid al-Haram and Masjid an-Nabawi. Beyond Ihram clothing and travel documents, Muslim women benefit tremendously from reviewing specific worship scenarios in advance under Maslak Aala Hazrat. [TODO-REVIEW-BY-USTADHA]</p>
      <h3>Essential Packing &amp; Practical Tips for Women</h3>
      <ul class="rules-list">
        <li><strong>Unperfumed Toiletries in Ihram:</strong> Carry fragrance-free soap, unscented wet wipes, and plain petroleum jelly. Ordinary scented soaps, lotions, and scented tissues break Ihram restrictions and can incur Sadaqah or Dam penalties depending on extent of usage [TODO-REVIEW-BY-USTADHA].</li>
        <li><strong>Breathable Modest Abayas &amp; Headgear:</strong> Lightweight dark cotton or crepe Abayas with zippered hidden pockets protect belongings during crowded Tawaf without distracting attention. Keep spare comfortable footwear and washable cloth socks for cool marble courtyards.</li>
        <li><strong>Etiquette at Roza-e-Rasool ﷺ (Madinah Sharif):</strong> Presenting Salaam at al-Muwajahah ash-Shareefah is among the sweetest spiritual moments of a believer’s life. Observe strict female-only visiting windows designated for Riyaz-ul-Jannah, lower your voice with overflowing love and humility, and recite Salawat &amp; Salaam abundantly. [TODO-REVIEW-BY-USTADHA]</li>
        <li><strong>Related 2027 Pilgrimage Briefing:</strong> Planning full Dhul Hijjah pilgrimage soon? Read our <a href="/hajj-2027-womens-guide/">Hajj 2027 Women's Guide (Expected Late May 2027, Moon-Dependent)</a> and enroll in our <a href="/courses/free-short-courses/">Free Weekend Hajj &amp; Umrah Workshop</a>.</li>
      </ul>
      <div class="guide-faq-block" style="margin-top:20px;border-top:1px solid var(--border-gold);padding-top:16px;">
        <h3>Frequently Asked Questions — Women's Umrah &amp; Hajj</h3>
        <p><strong>Q: Can a woman wear socks and stitched gloves in Ihram?</strong><br>Yes to stitched clothing and socks — women wear ordinary modest stitched garments and socks. However, gloves covering hands or tightly touching Niqab directly against facial skin are avoided in Ihram; shade the face carefully around non-mahrams [TODO-REVIEW-BY-USTADHA].</p>
        <p><strong>Q: What if I forget a Tawaf circuit or break Wudu mid-Tawaf?</strong><br>According to Hanafi Fiqh, Wudu is Wajib for Tawaf validity. If Wudu breaks mid-Tawaf, stop calmly, perform fresh Wudu, and resume from the circuit where you paused (or restart cleanly if before 4 circuits) [TODO-REVIEW-BY-USTADHA].</p>
        <p style="margin-top:12px;"><em>Related Guides:</em> <a href="/womens-taharah-guide.html">Taharah &amp; Haidh Rules</a> • <a href="/womens-hijab-guide.html">Hijab &amp; Mahram Checker</a> • <a href="/womens-namaz-guide.html">Qasr &amp; Prayer Guide</a></p>
      </div>
    </article>`
  },
  'daily-duas.html': {
    lastUpdated: 'December 6, 2026',
    reviewNote: 'Adab & Supplication Verification: TODO-REVIEW-BY-USTADHA',
    expansionHtml: `
    <article class="guide-card guide-editorial" id="etiquette-of-dua">
      <h2>Etiquette of Accepted Dua (Adab-ud-Dua) &amp; Building a Daily Routine</h2>
      <p>Supplication (Dua) is described in authentic Hadith as the very marrow and essence of worship. For Muslim girls, mothers, and students balancing studies or family care, keeping morning and evening Prophetic Azkar active builds an invisible fortress of tranquility (Sakina) throughout the day. [TODO-REVIEW-BY-USTADHA]</p>
      <h3>7 Classical Sunnah Etiquettes for Accepted Dua</h3>
      <ul>
        <li><strong>Begin With Hamd &amp; Durood Sharif:</strong> Always start every supplication by praising Allah Ta'ala and reciting Salawat (Durood-e-Ibrahimi or short Salawat) upon the Beloved Messenger ﷺ, and conclude similarly with Salawat — as Allah accepts prayers bookended with blessings upon His Prophet ﷺ.</li>
        <li><strong>Face the Qiblah With Humility &amp; Raised Hands:</strong> Whenever feasible, sit calmly with Wudu facing the Qiblah, raising open palms softly toward chest/shoulder level with sincere expectation of Allah’s mercy.</li>
        <li><strong>Ensure Halal Provision &amp; Sincere Repentance:</strong> Pure sustenance and turning away from injustice or backbiting empower Dua acceptance. Pair personal petitions with Istighfar (especially Sayyidul Istighfar above).</li>
        <li><strong>Best Times for Dua Acceptance:</strong> Last third of night (Tahajjud time), between Azan and Iqamah, after Fard prayers, during Friday afternoon (Asr to Maghrib hour), while raining, and while fasting at Iftar.</li>
        <li><strong>Learn Word-by-Word Arabic Meaning:</strong> Understanding the grammar behind Masnoon Duas deepens heart presence (Khushu) — explore our <a href="/courses/arabic-grammar-sarf-nahw/">Online Arabic Grammar Course</a> or <a href="/courses/madani-qaida/">Madani Qaida Classes</a>.</li>
      </ul>
      <div class="guide-faq-block" style="margin-top:20px;border-top:1px solid var(--border-gold);padding-top:16px;">
        <h3>Frequently Asked Questions — Daily Masnoon Azkar</h3>
        <p><strong>Q: When is the exact window for Morning and Evening Azkar?</strong><br>Morning Azkar begin after Fajr enters up until sunrise (or mid-morning if missed), while Evening Azkar begin after Asr enters extending into early evening/Maghrib [TODO-REVIEW-BY-USTADHA].</p>
        <p><strong>Q: Can menstruating sisters recite these Azkar and Sayyidul Istighfar?</strong><br>Yes! Women during Haidh/Nifas may freely recite Durood Sharif, Istighfar, Tasbeeh, and Masnoon Duas; only touching the Arabic Quran script or reciting Quranic verses <em>with the intention of Tilawat</em> is avoided during impurity (using protection verses strictly as Dua intention is discussed by jurists — confirm specifics in <a href="/womens-taharah-guide.html">Taharah Guide</a>) [TODO-REVIEW-BY-USTADHA].</p>
        <p style="margin-top:12px;"><em>Related Guides:</em> <a href="/ramadan-2027-womens-guide/">Ramadan 2027 Duas</a> • <a href="/womens-namaz-guide.html">Post-Salah Azkar</a> • <a href="/courses/free-short-courses/">Free Deeniyat Workshops</a></p>
      </div>
    </article>`
  },
  'islamic-quiz.html': {
    lastUpdated: 'December 6, 2026',
    reviewNote: 'Quiz Answers & Doctrinal Integrity: TODO-REVIEW-BY-USTADHA',
    expansionHtml: `
    <section class="quiz-card guide-editorial" id="study-notes-curriculum" style="margin-top:28px;">
      <h2>Essential Study Notes &amp; Revision Companion for the Quiz</h2>
      <p>Before taking the interactive assessment above, or after reviewing your score, sisters and young daughters can deepen their understanding of every question topic using these structured Sunni Hanafi study notes aligned with Madarsa Tus Salikat Lil Banat’s curriculum. [TODO-REVIEW-BY-USTADHA]</p>
      <h3>1. Foundations of Wudu &amp; Taharah (Purification)</h3>
      <p>In Surah Al-Ma'idah (5:6), Allah Ta'ala establishes the <strong>4 Faraidh (obligatory acts) of Wudu</strong>: washing the entire face from hairline to beneath the chin and ear-lobe to ear-lobe, washing both arms including elbows, wiping at least one-quarter of the head (Masah), and washing both feet including the ankles. Missing even a needlepoint dry spot invalidates Wudu, which is why nail polish forming a waterproof film must be removed beforehand (see our full <a href="/womens-taharah-guide.html">Taharah, Haiz &amp; Ghusl Guide</a>).</p>
      <h3>2. Hanafi Salah (Prayer) Essentials</h3>
      <p>Women pray Salah with special emphasis on modesty and compactness (Satr and concealment). Under Hanafi Fiqh, there are <strong>7 Faraidh outside Salah (Shara'it)</strong> and <strong>6 Faraidh inside Salah (Arkan)</strong>, alongside Wajib acts like reciting Surah Al-Fatihah and adding a Surah in the first two Rak'ats. Read every step cleanly in our <a href="/womens-namaz-guide.html">Complete Women's Namaz Guide</a>.</p>
      <h3>3. Zakat Nisab &amp; Seerat-un-Nabi ﷺ Milestones</h3>
      <p>The Gold Nisab equals <strong>7.5 Tola (~87.48 grams)</strong> while Silver Nisab equals <strong>52.5 Tola (~612.36 grams)</strong>. When mixed assets (gold + cash or silver) are held, Hanafi scholars apply the Silver Nisab threshold in benefit of the poor — test your family calculation via our <a href="/zakat-calculator.html">Zakat Calculator</a>. In Seerah, Umm-ul-Mu'minin Sayyidah Khadijat-ul-Kubra (رضي الله عنها) was the very first believer, while Asma bint Abi Bakr (رضي الله عنها) supported the Hijrah journey with exemplary courage.</p>
      <h3>4. Five Pillars, Maslak Aala Hazrat Creed &amp; Women's Hijab Boundaries</h3>
      <p>The five foundational pillars of Islam — Shahadah, Salah five times daily, Zakat on qualifying wealth, Fasting Ramadan, and Hajj once in a lifetime for those physically and financially able — anchor both faith and action. In Sunni Hanafi scholarship under Maslak Aala Hazrat, reverence for the beloved Messenger ﷺ and adherence to the Ahlus Sunnah wal Jama'ah consensus safeguard believers from doctrinal confusion. Meanwhile, understanding <a href="/womens-hijab-guide.html">Mahram vs Non-Mahram boundaries</a> protects dignity at home, in extended family gatherings (such as knowing male first cousins and brothers-in-law are non-Mahram), and during sacred travel (<a href="/hajj-umrah-guide.html">Hajj &amp; Umrah Mahram rules</a>). [TODO-REVIEW-BY-USTADHA]</p>
      <h3>5. Obligatory Ghusl, Fasting &amp; Tajweed Foundations</h3>
      <p>Understanding complete purification is essential for every adult sister. Alongside the 4 Faraidh of Wudu, Hanafi Fiqh teaches <strong>3 Faraidh (obligatory acts) of Ghusl</strong>: rinsing the mouth thoroughly (Ghargharah outside fasting), sniffing water into the soft bone of the nose (Istinshaq gently outside fasting), and washing the entire external body from head to toe leaving zero dry spot — including behind ear-piercings, under rings, and parting dense hair roots if dry (<a href="/womens-taharah-guide.html">read full Ghusl &amp; Haidh rules</a>). Similarly, during Ramadan fasting, intentional eating breaks the fast and requires Qaza (plus Kaffarah in severe deliberate breaches), whereas forgetfully eating or drinking while genuinely unmindful does <em>not</em> invalidate the fast under classical Hanafi Fiqh — review details in our <a href="/ramadan-2027-womens-guide/">Ramadan 2027 Women's Guide</a>. In Quranic recitation, mastering articulation points (Makharij) prevents distorting Arabic letter meanings (<a href="/courses/qirat-tajweed-online-for-girls/">Qirat &amp; Tajweed Program</a>). [TODO-REVIEW-BY-USTADHA]</p>
      <h3>6. Demo Preview vs Official Aalimah Sanad Certification</h3>
      <p>Notice that passing this 10-question online quiz allows generating a watermarked <strong>Participation Preview Certificate (Demo)</strong>. Genuine graduation Sanads — <a href="/courses/khamsa-alimah-year-4-sanad/">Khamsa — Level 5 of 5 (Sanad)</a> and <a href="/courses/muballigha-course/">Muballigha Certificate</a> — require formal admission, consistent attendance, and board examinations evaluated by qualified scholars. Verify credentials at <a href="/verify.html">/verify.html</a>.</p>
      <p>To continue structured daily study from home with female scholars, browse all <a href="/courses/">12 official madrasa courses</a> (from <a href="/courses/madani-qaida/">Madani Qaida</a> and <a href="/courses/urdu-course/">Urdu Literacy</a> to the 5-level <a href="/courses/aalimah-darse-nizami-online/">Online Aalimah degree</a>), check <a href="/fees-and-timings/">2027 batch timings</a>, or practice daily remembrance using <a href="/daily-duas.html">Masnoon Duas</a> and <a href="/ramadan-2027-womens-guide/">seasonal 2027 worship guides</a>.</p>
      <p>Every question in this quiz reflects practical Islamic essentials taught gently to girls and women at Madarsa Tus Salikat Lil Banat under Maslak Aala Hazrat and Hanafi Fiqh, encouraging lifelong love for the Qur'an and Sunnah across families worldwide.</p>
      <div style="margin-top:20px;border-top:1px solid rgba(201,162,75,0.35);padding-top:16px;">
        <h3>Frequently Asked Questions — Quiz &amp; Madrasa Placement</h3>
        <p><strong>Q: Does passing this online quiz count as admission placement into Ula or Salisa?</strong><br>No — this self-assessment helps sisters refresh core facts playfully. Formal placement into <a href="/courses/aalimah-darse-nizami-online/">Darse Nizami</a> happens through a short live oral consultation after you <a href="/admissions/">apply online</a>.</p>
        <p><strong>Q: Why does the downloaded certificate carry a "DEMO" watermark?</strong><br>To safeguard institutional trust and prevent unauthorized misrepresentation of genuine Islamic scholar Sanads.</p>
        <p><strong>Q: Are daughters under 10 welcome to take this quiz with parents?</strong><br>Yes! Each question includes clear Urdu script alongside English explanation so mothers and daughters can learn together at home.</p>
      </div>
    </section>`
  },
  'womens-namaz-guide.html': {
    lastUpdated: 'December 6, 2026',
    reviewNote: 'Hanafi Salah Posture & Masail: TODO-REVIEW-BY-USTADHA',
    expansionHtml: `
    <article class="guide-card guide-editorial" id="namaz-meta-links">
      <h2>Deepen Your Salah Practice With Live Ustadah Guidance</h2>
      <p>Written guides help clarify theory, yet live visual and oral correction from a female Qariah &amp; Aalimah removes lifelong doubts about Makharij of Surah Al-Fatihah, Rukoo/Sajdah alignment, and Tashahhud pauses. At Madarsa Tus Salikat Lil Banat, women of every age master Hanafi Salah step-by-step inside our <a href="/courses/free-short-courses/">100% Free Weekend Short Courses</a> or Level 1 <a href="/courses/rabiya-alimah-foundation/">Rabiya Foundation</a>.</p>
      <p><em>Last reviewed: December 6, 2026 • Scholarly Review: TODO-REVIEW-BY-USTADHA</em></p>
      <div class="guide-faq-block" style="margin-top:16px;">
        <h3>Frequently Asked Questions — Women's Namaz</h3>
        <p><strong>Q: How does women's Sajdah posture differ from men's in Hanafi Fiqh?</strong><br>Sisters keep elbows close to sides/on the floor and draw thighs close to the stomach to maintain maximum modesty and compactness [TODO-REVIEW-BY-USTADHA].</p>
        <p><strong>Q: What if my headscarf slips slightly showing a strand of hair mid-prayer?</strong><br>If one-quarter or more of an obligatory Satr organ (such as hair or lower leg) remains exposed for the duration of saying "SubhanAllah" three times without quick correction, Salah breaks and must be repeated [TODO-REVIEW-BY-USTADHA].</p>
        <p><em>Continue Reading:</em> <a href="/womens-taharah-guide.html">Taharah &amp; Ghusl Guide</a> • <a href="/womens-hijab-guide.html">Hijab &amp; Satr Guide</a> • <a href="/ramadan-2027-womens-guide/">Ramadan 2027 Guide</a></p>
      </div>
    </article>`
  },
  'womens-hijab-guide.html': {
    lastUpdated: 'December 6, 2026',
    reviewNote: 'Shar\'i Parda & Mahram Classification: TODO-REVIEW-BY-USTADHA',
    expansionHtml: `
    <article class="guide-card guide-editorial" id="hijab-course-link">
      <h2>Safeguarding Modesty Online &amp; Learning With Peace of Mind</h2>
      <p>Upholding genuine Shar'i Parda does not require forfeiting higher Islamic education. Madarsa Tus Salikat Lil Banat was built precisely so daughters observing full Hijab and Niqab study Tafseer, Hadith, Qirat, and Fiqh from qualified female Ustadahs inside strictly secure digital rooms.</p>
      <p><em>Last updated: December 6, 2026 • Scholarly Verification: TODO-REVIEW-BY-USTADHA</em></p>
      <p><em>Related Courses &amp; Guides:</em> <a href="/courses/muballigha-course/">Muballigha Course</a> • <a href="/courses/aalimah-darse-nizami-online/">Online Aalimah (Darse Nizami)</a> • <a href="/hajj-umrah-guide.html">Mahram Rules for Umrah &amp; Hajj</a></p>
    </article>`
  },
  'womens-taharah-guide.html': {
    lastUpdated: 'December 6, 2026',
    reviewNote: 'Haidh, Nifas & Istihaza Fiqh: TODO-REVIEW-BY-USTADHA',
    expansionHtml: `
    <article class="guide-card guide-editorial" id="taharah-course-link">
      <h2>Confidential Female-Only Q&amp;A for Personal Taharah Masail</h2>
      <p>Menstrual calculations (Ayyam-e-Aadat), post-natal purity (Nifas), and irregular bleeding (Istihaza) often raise sensitive real-life questions that sisters feel shy discussing publicly. Students enrolled in <a href="/courses/rabiya-alimah-foundation/">Rabiya</a>, <a href="/courses/aidadiya-alimah-year-2/">Aidadiya</a>, and our <a href="/courses/muballigha-course/">Muballigha Course</a> study complete <em>Kitab-ut-Taharah</em> rulings privately under <a href="/ustadhas/sumra-fatma/">Ustadha Salika Sumra Fatma</a>.</p>
      <p><em>Last updated: December 6, 2026 • Scholarly Review: TODO-REVIEW-BY-USTADHA</em></p>
      <p><em>Related Resources:</em> <a href="/womens-namaz-guide.html">Women's Namaz Guide</a> • <a href="/ramadan-2027-womens-guide/">Fasting &amp; Menstruation (Ramadan 2027)</a></p>
    </article>`
  },
  'zakat-calculator.html': {
    lastUpdated: 'December 6, 2026',
    reviewNote: 'Hanafi Zakat & Gold/Silver Nisab: TODO-REVIEW-BY-USTADHA',
    expansionHtml: `
    <section class="calc-card guide-editorial" style="margin-top:24px;">
      <h2>Need Guidance on Zakat on Bridal Gold, Mahr, or Sponsorship?</h2>
      <p>Muslim women frequently ask whether personal gold jewelry worn daily or unreceived deferred Mahr (Haqq-e-Mahr) is zakatable. Under classical Hanafi Fiqh, <strong>all owned gold &amp; silver jewelry — whether worn regularly or locked in a safe — is subject to 2.5% annual Zakat</strong> once Nisab and the lunar Hawl year are completed [TODO-REVIEW-BY-USTADHA].</p>
      <p><em>Last updated: December 6, 2026 • Scholarly Verification: TODO-REVIEW-BY-USTADHA</em></p>
      <p><em>Explore Next:</em> <a href="/sadaqah-fitr-and-eid-guide/">Sadaqah-ul-Fitr &amp; Eid 2027 Guide</a> • <a href="/donate/">Sponsor a Student (Lillah / Zakat)</a> • <a href="/courses/aalimah-darse-nizami-online/">Study Kitab-uz-Zakat in Darse Nizami</a></p>
    </section>`
  },
  'tosha-khatam-qadria.html': {
    lastUpdated: 'December 6, 2026',
    reviewNote: 'Ahlus Sunnah Awrad & Khatam Attribution: TODO-REVIEW-BY-USTADHA',
    expansionHtml: `
    <section class="guide-card guide-editorial" style="margin-top:24px;padding:24px;background:#FFFFFF;border:1px solid rgba(201,162,75,0.4);border-radius:12px;">
      <h2>Learn Classical Sunni Devotion, Urdu Literature &amp; Tajweed With Us</h2>
      <p>Reciting Khatam-e-Qadria and Fatihah with reverence and clear Tajweed pronunciation strengthens household spiritual serenity. Sisters looking to learn to read Urdu Manqabat/Fatiha booklets smoothly can join our <a href="/courses/urdu-course/">₹100/mo Urdu Literacy Course</a>, and those wishing to perfect Arabic Surahs can begin <a href="/courses/madani-qaida/">Madani Qaida</a> or <a href="/courses/nazara-quran/">Nazara Qur'an</a>.</p>
      <p><em>Last updated: December 6, 2026 • Scholarly Attribution: TODO-REVIEW-BY-USTADHA</em></p>
      <div style="margin-top:14px;">
        <h3>Frequently Asked Questions — Khatam-e-Qadria &amp; Tosha</h3>
        <p><strong>Q: Why does Ahlus Sunnah emphasize reciting Surah Al-Fatihah, Ayat-ul-Kursi, and Durood before Isal-e-Sawab?</strong><br>Presenting reward (Isal-e-Sawab) of Quranic recitation and permissible halal charity to the Beloved Prophet ﷺ, Sahaba-e-Kiram, Awliya-e-Kiram (including Hazrat Ghous-e-Azam رحمة الله عليه), and departed elders is a cherished Sunni practice rooted in classical scholarly texts [TODO-REVIEW-BY-USTADHA].</p>
        <p><em>Explore More:</em> <a href="/islamic-new-year-1449-muharram-ashura/">Muharram 1449 AH &amp; Ahl-e-Bayt Reflection</a> • <a href="/daily-duas.html">Daily Masnoon Duas</a> • <a href="/courses/">View All 12 Courses</a></p>
      </div>
    </section>`
  }
};

module.exports = { EXISTING_GUIDE_UPDATES };
