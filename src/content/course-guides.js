const { escapeHtml } = require('../templates/layout');

const COURSE_SLUG_MAP = {
  'rabiya': 'rabiya-alimah-foundation',
  'ula': 'ula-alimah-year-1',
  'aidadiya': 'aidadiya-alimah-year-2',
  'salisa': 'salisa-alimah-year-3',
  'khamsa': 'khamsa-alimah-year-4-sanad',
  'mubaligha': 'muballigha-course',
  'madani-qaida': 'madani-qaida',
  'nazara': 'nazara-quran',
  'qirat': 'qirat-tajweed-online-for-girls',
  'arabic-grammar': 'arabic-grammar-sarf-nahw',
  'urdu': 'urdu-course',
  'short-courses': 'free-short-courses'
};

const TEACHER_SLUG_MAP = {
  'ustadha-sumra': 'sumra-fatma',
  'ustadha-firdous': 'firdous-banu',
  'ustadha-afnaz': 'afnaz-razviya',
  'ustadha-anjum': 'anjum-razviya'
};

const COURSE_DEEP_CONTENT = {
  'rabiya': {
    title: 'Rabiya (Alimah Foundation) Online Course for Girls',
    description: 'Start the 5-Level Online Aalimah Darse Nizami journey in Rabiya with Ustadha Salika Sumra Fatma. Covers Aqeedah, Taharah, Salah & Akhlaq. Admissions Open 2027.',
    h1: 'Rabiya — Online Alimah Foundation Course (Level 1 of 5)',
    focusParagraphs: [
      'Rabiya serves as the foundational gateway into the five-level Dars-e-Nizami (Aalimah) curriculum at Madarsa Tus Salikat Lil Banat. Rather than plunging beginners straight into complex classical Arabic syntax without grounding, Rabiya equips sisters with clear conceptual roots in Sunni Hanafi creed (Aqeedah), everyday rulings of purification and prayer (Taharah and Salah), prophetic character (Akhlaq), and daily Masnoon Duas.',
      'Many girls and adult sisters join online madrasa study after years of secular schooling or university work. Because of this, Ustadha Salika Sumra Fatma teaches Rabiya with structured bilingual clarity — explaining technical jurisprudential concepts patiently while preserving the reverent adab of a traditional darul uloom classroom.',
      'Classes run Monday through Thursday at 10:00 AM IST via live interactive sessions exclusively attended by female students and female teachers. Every session is recorded so daughters attending morning school or mothers managing family schedules can revise any topic whenever needed without losing pace.'
    ],
    modules: [
      { name: 'Module 1: Aqeedah Ahlus Sunnah wal Jama\'ah', detail: 'Core articles of faith according to Maslak Aala Hazrat: Tawheed, Risalah, love and reverence of the Final Messenger ﷺ, respect for Sahaba-e-Kiram and Awliya Allah, and safeguarding belief against contemporary misconceptions. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 2: Foundational Hanafi Taharah & Wudu', detail: 'Practical rulings of clean water, types of impurity (Najasat-e-Ghaleezah and Khafeefah), complete Faraidh and Sunan of Wudu and Ghusl, and essential women-specific cleanliness rulings taught delicately in a female-only classroom. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 3: Daily Salah Mastery', detail: 'Correcting posture, Niyyah, recitation clarity, Qira\'at conditions, Wajibat-e-Namaz, Sunan, Sijdah-e-Sahw, and rulings specific to women\'s prayer in Hanafi Fiqh. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 4: Adab, Akhlaq & Masnoon Supplications', detail: 'Cultivating humility, obedience to parents, household harmony, Sunnah greetings, and memorizing daily Masnoon Duas with Urdu/English meanings.' }
    ],
    studyExpectations: 'Students should dedicate 45 minutes for live class (Mon–Thu at 10:00 AM IST) plus 20–30 minutes of daily revision. Weekly oral check-ins ensure no student falls behind before advancing toward Level 2 (Ula).',
    faqs: [
      { q: 'Do I need prior Arabic knowledge to join Rabiya?', a: 'No prior formal Arabic grammar is required. Ability to recite Nazara Quran or basic Madani Qaida is helpful; if needed, sisters can simultaneously join our beginner Quran track.' },
      { q: 'What happens after completing the Rabiya foundation level?', a: 'Qualifying students promote directly into Level 2 (Ula — Alimah Year 1) of the five-level Darse Nizami pathway.' },
      { q: 'What is the monthly tuition fee for Rabiya?', a: 'Tuition is ₹500 per month with a one-time ₹100 admission fee. Deserving sisters in financial hardship may request fee sponsorship.' },
      { q: 'Are live Rabiya sessions recorded for international students?', a: 'Yes. All live lessons are archived for revision across India, Saudi Arabia, UAE, Qatar, UK, and North America.' }
    ],
    relatedGuides: ['/womens-namaz-guide.html', '/womens-taharah-guide.html', '/daily-duas.html']
  },
  'ula': {
    title: 'Ula (Alimah Year 1 / Level 2 of 5) Online Course',
    description: 'Advance to Ula (Level 2 of 5) in our online Darse Nizami Aalimah program. Study beginner Sarf-o-Nahw, Hanafi Fiqh, and Seerat-un-Nabi with Ustadha Salika Sumra Fatma.',
    h1: 'Ula — Online Aalimah Program (Level 2 of 5)',
    focusParagraphs: [
      'Ula marks the formal transition from general foundational Islamic literacy into structured classical scholarship. Designed as Level 2 of 5 in the Aalimah pathway, Ula introduces students systematically to early Arabic morphology (Ibtidai Sarf) and syntax (Ibtidai Nahw) alongside disciplined Hanafi jurisprudence and the Prophetic Biography (Seerat-un-Nabi ﷺ).',
      'Under Ustadha Salika Sumra Fatma, learners move away from passive listening toward active text reading. Sisters practice conjugating triliteral Arabic verbs, parsing short nominal and verbal clauses, and recognizing how classical scholars derive practical rulings from primary texts.',
      'Scheduled Monday through Thursday at 11:00 AM IST immediately following the foundational morning slot, Ula serves both continuing graduates of Rabiya and incoming students who pass our brief placement conversation with foundational Deeniyat and Nazara fluency.'
    ],
    modules: [
      { name: 'Module 1: Beginner Arabic Morphology (Ibtidai Ilm-us-Sarf)', detail: 'Mastering past, present/future, imperative, and prohibitive verb scales, active/passive voice patterns, and root-letter identification needed for Quranic comprehension.' },
      { name: 'Module 2: Foundational Syntax (Ibtidai Ilm-un-Nahw)', detail: 'Understanding Mubtada and Khabar, Fa\'il and Maf\'ool, nominal vs verbal sentence markers, and case endings (I\'rab) in simple Arabic prose.' },
      { name: 'Module 3: Structured Hanafi Jurisprudence', detail: 'Moving into chapter-by-chapter rulings of Fasting (Sawm), Zakat eligibility fundamentals, Funeral prayers (Janazah basics), and daily Halal/Haram parameters. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 4: Seerat-un-Nabi ﷺ & Moral Cultivation', detail: 'Studying Makkan and Madinan chapters of the noble Seerah with reflection on patience, female Companions (Sahabiyat), and practical domestic leadership. [TODO-REVIEW-BY-USTADHA]' }
    ],
    studyExpectations: 'Weekly written conjugation worksheets and vocabulary flashcards reinforce classroom lectures. Students allocate roughly 4–5 hours weekly between live sessions and independent notebook preparation.',
    faqs: [
      { q: 'Can I enroll directly in Ula without completing Rabiya at MSLB?', a: 'Yes, sisters who already studied foundational Aqeedah, Taharah, Salah, and fluent Quran reading elsewhere may enter Ula after a quick placement evaluation with our Ustadha.' },
      { q: 'What time are Ula classes held?', a: 'Mon to Thu at 11:00 AM IST (8:30 AM AST/Gulf, 5:30 AM GMT UK with full recordings available).' },
      { q: 'Does Ula cover Arabic grammar from zero?', a: 'Yes — Ula introduces Ibtidai Sarf-o-Nahw gently from first principles alongside practical vocabulary.' },
      { q: 'What is the fee for Ula?', a: '₹500 per month plus ₹100 one-time admission fee, with sponsorship available for deserving learners.' }
    ],
    relatedGuides: ['/womens-hijab-guide.html', '/zakat-calculator.html', '/islamic-quiz.html']
  },
  'aidadiya': {
    title: 'Aidadiya (Alimah Year 2 / Level 3 of 5) Online Course',
    description: 'Mid-level Online Aalimah Darse Nizami: Quranic translation, Hadith selection, and intermediate Hanafi Fiqh at 2:00 PM IST with Ustadha Salika Sumra Fatma.',
    h1: 'Aidadiya — Online Aalimah Program (Level 3 of 5)',
    focusParagraphs: [
      'Aidadiya represents the pivotal bridge year (Level 3 of 5) where theoretical Arabic grammar transforms into lived comprehension of the Book of Allah and the Prophetic Sunnah. In this stage, students apply their Sarf-o-Nahw foundation directly to selected Juz of the Holy Qur\'an alongside classical Hadith compendiums.',
      'Classes are intentionally placed in our quieter midday slot — Monday to Friday at 2:00 PM IST — making Aidadiya especially accessible for homemakers, mothers whose children are at school, and university students seeking balanced afternoon academic structure.',
      'Guided by Ustadha Salika Sumra Fatma, Aidadiya cultivates analytical confidence: students translate classical Arabic passages word-by-word, verify grammatical roles in class, and review nuanced chapters of Hanafi family and social jurisprudence.'
    ],
    modules: [
      { name: 'Module 1: Applied Quranic Translation & Vocabulary', detail: 'Word-for-word translation of selected Surahs using authentic Sunni tafseer references (such as Kanz-ul-Iman & classical glosses), connecting verb forms directly to meaning. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 2: Selected Hadith Literature', detail: 'Reading concise collections (such as Arba\'een / Mishkat selections) with focus on chain etiquette, moral lessons, and devotional practice. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 3: Intermediate Hanafi Fiqh Foundations', detail: 'Detailed study of prayers during travel (Musafir), missed prayers (Qaza), oaths/vows, and women-specific rulings of Haiz, Istihaza, and Nifas. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 4: Intermediate Arabic Composition & Syntax', detail: 'Complex sentence structures, weak verbs (Mu\'tallat), conditional particles, and reading unvowelled intermediate Arabic texts.' }
    ],
    studyExpectations: 'Five live sessions weekly (Mon–Fri, 2:00 PM IST) build strong momentum. Students prepare daily translation passages beforehand so live sessions focus on clarification and grammatical subtleties.',
    faqs: [
      { q: 'Why does Aidadiya run 5 days a week instead of 4?', a: 'Adding Friday strengthens guided Quran translation and live Hadith reading practice alongside core Fiqh texts.' },
      { q: 'Who teaches the Aidadiya batch?', a: 'Head Instructor Ustadha Salika Sumra Fatma teaches Aidadiya in the 2:00 PM IST midday slot.' },
      { q: 'What prerequisite is needed to join Aidadiya?', a: 'Completion of Ula (Level 2) or verified proficiency in basic Arabic Sarf, Nahw, and foundational Hanafi Fiqh.' },
      { q: 'Are there regular assessments in Aidadiya?', a: 'Yes, monthly revision quizzes and termly oral/written evaluations prepare candidates for senior Dars-e-Nizami (Salisa).' }
    ],
    relatedGuides: ['/womens-taharah-guide.html', '/womens-hijab-guide.html', '/hajj-umrah-guide.html']
  },
  'salisa': {
    title: 'Salisa (Alimah Year 3 / Level 4 of 5) Online Course',
    description: 'Senior-intermediate Aalimah Darse Nizami (Level 4 of 5) covering Mukhtasar al-Qudoori, Usul al-Fiqh & Hadith commentary with Ustadha Salika Firdous Banu.',
    h1: 'Salisa — Online Aalimah Program (Level 4 of 5)',
    focusParagraphs: [
      'Entering Salisa (Level 4 of 5) marks arrival into the senior scholarly division of Madarsa Tus Salikat Lil Banat, taught by Senior Academic Instructor Ustadha Salika Firdous Banu. At this level, students read respected canonical Dars-e-Nizami texts directly in Arabic.',
      'Rather than memorizing isolated fatwas by rote, Salisa trainees investigate Usul al-Fiqh (Principles of Islamic Jurisprudence) and Mukhtasar al-Qudoori to grasp the legal reasoning behind Hanafi rulings — learning how the Quran, Mutawatir/Ahad Hadith, Ijma, and Qiyas harmonize.',
      'Held Monday through Friday at 3:30 PM IST, the afternoon slot fits serious female scholars across India, the Gulf, Europe, and North America (morning slot in US/Canada, afternoon in UK/Europe with full archived recordings).'
    ],
    modules: [
      { name: 'Module 1: Classical Hanafi Mutoon (Mukhtasar al-Qudoori)', detail: 'Systematic text study covering Worship (Ibadat), Marriage & Divorce (Nikah & Talaq), financial transactions (Buyoo), and judicial principles according to classical Hanafi scholarship. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 2: Principles of Jurisprudence (Usul al-Fiqh)', detail: 'Understanding legal maxims, general vs specific expressions (\'Aam & Khaas), absolute vs qualified injunctions, and textual deduction rules.' },
      { name: 'Module 3: Thematic Hadith & Isnads Commentary', detail: 'In-depth analytical reading of thematic Hadith chapters examining scholarly reconciliations across juristic schools while upholding Ahlus Sunnah loyalty. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 4: Classical Arabic Rhetoric & Academic Writing', detail: 'Developing fluency in reading unvowelled scholarly commentaries (Shurooh) and summarizing legal rulings cleanly.' }
    ],
    studyExpectations: 'Students are expected to read Arabic passages aloud before commentary begins and maintain detailed legal notes (Hawashi) to prepare for final graduation year (Khamsa).',
    faqs: [
      { q: 'Which Ustadha teaches Salisa?', a: 'Ustadha Salika Firdous Banu, Senior Academic Instructor specializing in Tafseer, Hadith, and Usul al-Fiqh.' },
      { q: 'Is Salisa suitable for working women or international sisters?', a: 'Yes. The 3:30 PM IST live timing (10:00 AM GMT in UK, 1:00 PM AST in Saudi Arabia) plus lifetime access to class recordings fits global schedules.' },
      { q: 'What texts are emphasized in Salisa?', a: 'Classical intermediate Dars-e-Nizami texts including Mukhtasar al-Qudoori, foundational Usul al-Fiqh, and selected Hadith literature [TODO-REVIEW-BY-USTADHA].' },
      { q: 'What is the monthly tuition fee for Salisa?', a: '₹500 per month (with ₹100 one-time admission fee for new enrollees).' }
    ],
    relatedGuides: ['/hajj-umrah-guide.html', '/womens-taharah-guide.html', '/zakat-calculator.html']
  },
  'khamsa': {
    title: 'Khamsa — Level 5 of 5 (Sanad) | Final Year Aalimah',
    description: 'Complete your Aalimah graduation in Khamsa — Level 5 of 5 (Sanad). Advanced Tafseer-ul-Quran, Sahih Hadith & final Sanad examination under Ustadha Salika Firdous Banu.',
    h1: 'Khamsa — Level 5 of 5 (Sanad) | Final Graduation Year',
    focusParagraphs: [
      'Khamsa — Level 5 of 5 (Sanad) is the crowning graduation year of Madarsa Tus Salikat Lil Banat’s five-level Dars-e-Nizami (Aalimah) curriculum. Taught live Monday through Friday at 4:30 PM IST by Senior Instructor Ustadha Salika Firdous Banu, Khamsa brings together every linguistic, juristic, and spiritual thread built across Rabiya, Ula, Aidadiya, and Salisa.',
      'Graduating candidates immerse themselves in complete Tafseer exegesis (such as Tafseer al-Jalalayn and classical Sunni commentaries), Sahih Hadith chains and narrations, comparative Hanafi Fiqh on modern family and social questions, and oral scholarly defense.',
      'Upon passing comprehensive final written and oral examinations supervised by qualified scholars, students earn the official institutional Aalimah Sanad (سندِ فراغت / سندِ فضیلت). Note: Online quiz certificates are strictly demo previews; official Sanads are awarded solely to verified Khamsa graduates.'
    ],
    modules: [
      { name: 'Module 1: Advanced Tafseer-ul-Qur\'an', detail: 'Reading classical Arabic Quranic exegesis focusing on occasions of revelation (Asbab al-Nuzul), rhetorical beauty, theological subtleties, and Ahkam verses. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 2: Sahih Hadith Studies & Mustalah al-Hadith', detail: 'Studying selected chapters from Sihah Sittah traditions alongside Hadith terminology (Sahih, Hasan, Da\'eef, Mutawatir) and Sunni scholars\' defense of Hadith integrity. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 3: Advanced Hanafi Fiqh & Contemporary Issues', detail: 'Synthesizing classical rulings with modern questions faced by Muslim families, inheritance principles, endowments, and Zakat calculation nuances. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 4: Graduation Defense & Official Sanad Evaluation', detail: 'Comprehensive oral Qira\'at/Fiqh testing, written research assignment, and preparation for teaching or community leadership upon graduation.' }
    ],
    studyExpectations: 'Daily preparation, structured revision, and practice explaining complex masail politely and accurately to sisters are integral to Khamsa graduation readiness.',
    faqs: [
      { q: 'Why is Khamsa called Level 5 of 5 (Sanad)?', a: 'Our 5-year Aalimah pathway consists of 5 sequential stages: 1) Rabiya (Foundation), 2) Ula (Year 1), 3) Aidadiya (Year 2), 4) Salisa (Year 3), and 5) Khamsa — Level 5 of 5 (Sanad).' },
      { q: 'How is the official Aalimah Sanad awarded?', a: 'Real official Sanads are conferred exclusively to enrolled students who successfully pass Khamsa oral and written board examinations, unlike the instant Quiz Demo Certificate.' },
      { q: 'What timing is the Khamsa batch?', a: 'Monday to Friday at 4:30 PM IST (evening slot), with recorded backup sessions available.' },
      { q: 'What is the monthly tuition for Khamsa?', a: '₹500 per month (one-time admission fee ₹100 for new direct entrants; continuing students maintain seamless enrollment).' }
    ],
    relatedGuides: ['/womens-namaz-guide.html', '/womens-hijab-guide.html', '/tosha-khatam-qadria.html']
  },
  'mubaligha': {
    title: 'Muballigha Course Online (1 Year + 3 Months) for Sisters',
    description: 'Focused 15-month Muballigha Dawah & Islamic leadership program for women. Master Bayan delivery, practical Hanafi Fiqh, and Tarbiyat with Ustadha Sumra Fatma.',
    h1: 'Muballigha Course Online — 1 Year + 3 Months Training',
    focusParagraphs: [
      'Not every sincere sister has five years available to pursue a full classical Dars-e-Nizami degree — yet Muslim families, neighborhoods, and women’s gatherings urgently need articulate, authentic female educators. The Muballigha Course at Madarsa Tus Salikat Lil Banat is purpose-built over 1 Year + 3 Months (15 months) to cultivate confident, humble, well-grounded female preachers and guides under Maslak Aala Hazrat.',
      'Unlike purely academic lecture programs, Muballigha blends essential Hanafi jurisprudence and Sunni Aqeedah with hands-on oratory practice (Bayan training), compassionate family counseling, and community leadership etiquette.',
      'Taught Tuesday through Saturday at 9:00 AM IST by Head Instructor Ustadha Salika Sumra Fatma at an accessible fee of ₹300 per month, this track empowers mothers, teachers, and college women to speak on Islamic ethics with accuracy and dignity.'
    ],
    modules: [
      { name: 'Module 1: Essential Sunni Aqeedah & Refutation of Misconceptions', detail: 'Clear articulation of Ahlus Sunnah wal Jama\'ah beliefs so graduates can explain love of the Prophet ﷺ, Khatm-e-Nubuwwat, and respect for Awliya clearly and respectfully. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 2: Practical Domestic & Women\'s Hanafi Fiqh', detail: 'Deep familiarity with Salah, Wudu, Ghusl, Fasting, Zakat, Hijab/Mahram boundaries, marital rights, and everyday Halal/Haram guidance for families. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 3: Art of Islamic Bayan & Gathering Conduct', detail: 'Structuring speeches with Quranic verses, verified Hadiths, classical anecdotes, gentle voice projection, and answering audience questions responsibly (knowing when to refer complex fatwas to Muftis).' },
      { name: 'Module 4: Tarbiyat, Ethics & 3-Month Practicum', detail: 'Final three-month practical stage featuring supervised mock Dawah sessions, peer feedback, student mentorship drills, and concluding evaluation.' }
    ],
    studyExpectations: 'Classes run Tue to Sat at 9:00 AM IST. Students prepare short 5–10 minute topic outlines during the week to develop confident spoken fluency in Urdu, Hindi, or English.',
    faqs: [
      { q: 'How long does the Muballigha Course take?', a: 'The complete program spans 1 Year + 3 Months (15 months total), including a dedicated 3-month practical Dawah & Bayan training segment.' },
      { q: 'Who can join the Muballigha Course?', a: 'Sisters, homemakers, university students, and graduates who can read Quran smoothly and wish to guide their homes and ladies\' gatherings.' },
      { q: 'What is the fee for the Muballigha track?', a: '₹300 per month (one-time admission ₹100), with zero-cost sponsorship available for deserving applicants.' },
      { q: 'In which language is Muballigha taught?', a: 'Instruction primarily supports Urdu/English/Hindi understanding tailored to sisters across India and the global diaspora.' }
    ],
    relatedGuides: ['/womens-hijab-guide.html', '/womens-namaz-guide.html', '/hajj-umrah-guide.html']
  },
  'madani-qaida': {
    title: 'Online Madani Qaida Course for Girls & Beginners',
    description: 'Start learning to read the Quran from zero with our structured Online Madani Qaida course. One-on-one Makharij & letter joining with Ustadha Afnaz Razviya. ₹200/mo.',
    h1: 'Madani Qaida — Foundational Quranic Reading for Girls & Women',
    focusParagraphs: [
      'Every lifelong relationship with the Holy Qur\'an begins with mastering its letters and articulation points accurately. Our Madani Qaida course offers a patient, pressure-free starting point for young girls taking their very first Islamic lesson as well as adult sisters returning to correct years of hasty self-taught reading.',
      'Taught by Head of Quranic Studies Ustadha Afnaz Razviya (a certified female Qariah known for gentle, individualized correction), classes meet Monday to Friday at 7:30 AM IST — ideal before school mornings in India or comfortable afternoon/evening windows abroad.',
      'Rather than rushing children through pages blindly, Ustadha Afnaz listens personally to each learner pronounce the 29 Arabic letters, distinguishing subtle throat and tongue letters (such as ق vs ك, ح vs ہ, ط vs ت, ص vs س) before moving into words and short Ayahs.'
    ],
    modules: [
      { name: 'Module 1: Individual Arabic Alphabets & Makharij', detail: 'Visual recognition of Huroof-e-Mufradat alongside precise tongue, palate, throat, and lip articulation points (Makharij).' },
      { name: 'Module 2: Joined Letter Shapes & Vowel Signs', detail: 'Recognizing initial, medial, and final letter forms smoothly along with Fathah (Zabar), Kasrah (Zer), Dammah (Pesh), and Tanween.' },
      { name: 'Module 3: Sukoon, Tashdeed & Madd Rules', detail: 'Properly halting on Jazm, doubling letters on Tashdeed without distortion, applying Qalqalah echo letters, and stretching natural Madd vowels.' },
      { name: 'Module 4: Fluency Bridge to Para Amma (Juz 30)', detail: 'Joining full Quranic phrases and short Surahs cleanly in preparation for graduating into the full Nazara Quran track.' }
    ],
    studyExpectations: 'Typically completed in 3 to 6 months depending on age and daily 15-minute home revision alongside parents or audio recordings.',
    faqs: [
      { q: 'What age is suitable to start Madani Qaida?', a: 'Girls as young as 4–5 years old alongside mothers and adult women of any age starting from zero are warmly welcomed.' },
      { q: 'How much does Madani Qaida cost per month?', a: 'Only ₹200 per month with a ₹100 one-time admission fee.' },
      { q: 'Is the class live one-on-one listening inside a small group?', a: 'Yes. Each student receives live listening and phonetic feedback from Ustadha Afnaz Razviya every session.' },
      { q: 'Why standardize on Madani Qaida?', a: 'Madani Qaida systematically embeds Tajweed indicators right from the early alphabet lessons, reducing common South Asian pronunciation mistakes.' }
    ],
    relatedGuides: ['/daily-duas.html', '/islamic-quiz.html', '/womens-namaz-guide.html']
  },
  'nazara': {
    title: 'Nazara Quran Online Course for Ladies & Girls | Ustadha Afnaz',
    description: 'Read the complete 30 Paras of the Holy Quran fluently with live Tajweed supervision by Ustadha Afnaz Razviya. Flexible morning IST batch, ₹300/mo.',
    h1: 'Nazara Qur\'an — Complete 30-Para Recitation Course',
    focusParagraphs: [
      'Reciting the complete Book of Allah cleanly while looking at the Mushaf (Nazara) is a daily duty of joy and barakah in every Muslim home. Yet many sisters struggle silently with halting pronunciation, confusion over Quranic stopping symbols (Rumuz-ul-Awqaf), or unverified Tajweed habits.',
      'Our Nazara Qur\'an course pairs students with Qariah Ustadha Afnaz Razviya every Monday through Friday at 8:30 AM IST. Each sister recites live while the Ustadha tracks every vowel, prolongation (Madd), nasalization (Ghunnah), and clear distinction between heavy (Tafkheem) and light (Tarqeeq) letters.',
      'Over a structured 1-year ongoing track at ₹300 per month, students build steady pace across all 30 Paras while learning key everyday Surahs — including Surah Yaseen, Surah Al-Mulk, Surah Al-Waqiah, and Ayat-ul-Kursi — with confident, serene composure.'
    ],
    modules: [
      { name: 'Module 1: Eliminating Major Errors (Lahn-e-Jali)', detail: 'Correcting letter substitutions, vowel mistakes, or dropped elongations that distort Quranic words and Salah validity. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Module 2: Applied Tajweed Across 30 Paras', detail: 'Consistent live application of Noon Sakinah (Idgham, Ikhfa, Iqlab, Izhar), Meem Sakinah, Laam/Raa heaviness rules, and Madd ratios.' },
      { name: 'Module 3: Stopping Rules & Breath Management (Waqf)', detail: 'Understanding Quranic pause marks (م، ط، ج، لا، صلے) so meaning remains intact and recitation flows naturally without breathless breaks.' },
      { name: 'Module 4: Salah Surah Perfection', detail: 'Careful phonetic verification of Surah Al-Fatihah and common short Surahs recited daily in five prayers.' }
    ],
    studyExpectations: 'Students prepare 1 to 2 pages daily beforehand and practice aloud for 20 minutes between Mon–Fri sessions (8:30 AM IST).',
    faqs: [
      { q: 'Should I complete Madani Qaida before joining Nazara?', a: 'If you already recognize joined Arabic words and vowels, you can enter Nazara directly after a brief reading check; complete beginners should start with Madani Qaida first.' },
      { q: 'Can adult working women or homemakers join Nazara?', a: 'Yes! Sisters of all ages attend comfortably in our strictly female-only online rooms.' },
      { q: 'How long does it take to finish the entire Quran in Nazara?', a: 'On average ~1 year depending on attendance regularity and daily practice pace.' },
      { q: 'What is the monthly tuition fee for Nazara?', a: '₹300 per month (one-time admission ₹100).' }
    ],
    relatedGuides: ['/daily-duas.html', '/womens-namaz-guide.html', '/tosha-khatam-qadria.html']
  },
  'qirat': {
    title: 'Online Qirat & Tajweed Classes for Girls & Ladies',
    description: 'Master classical Tajweed rules, Makharij precision & melodious Tarteel with certified Qariah Ustadha Afnaz Razviya. 6-month certificate track, ₹500/mo.',
    h1: 'Qirat & Tajweed Course — Advanced Quranic Phonetics for Sisters',
    focusParagraphs: [
      'Allah commands in the Holy Qur\'an: "And recite the Qur\'an with measured recitation (Tarteel)" (73:4). Our 6-month Qirat & Tajweed Course is crafted specifically for girls and women who already read Nazara Quran and now aspire to recite with scholarly precision, theoretical rule mastery, and dignified melodious cadence.',
      'Guided personally by Ustadha Afnaz Razviya — Head of Quranic Studies — students dive deep into both Ilm-ut-Tajweed theory and supervised vocal application. Daily 8:00 AM IST morning/flexible practice builds authentic muscular memory of Sifaat (intrinsic letter qualities like Hams, Jahr, Shiddah, Isti\'la, and Qalqalah).',
      'At ₹500 per month, sisters learn in small female-only cohorts where audio clarity and respectful one-on-one correction enable noticeable transformation in voice control, breath steadiness, and reverence.'
    ],
    modules: [
      { name: 'Module 1: Advanced Makharij & Sifaat al-Huroof', detail: 'Analytical study of all 17 articulation regions alongside opposing and non-opposing phonetic qualities to eliminate subtle Lahn-e-Khafi mistakes.' },
      { name: 'Module 2: Comprehensive Ahkam-e-Tajweed', detail: 'In-depth theory and applied recitation of Madd varieties (Muttasil, Munfasil, Lazim, Arid), Ahkam of Raa & Laam al-Jalalah, and Hamzatul Wasl vs Qat\'.' },
      { name: 'Module 3: Tarteel, Cadence & Vocal Hygiene', detail: 'Healthy diaphragmatic breathing for long Quranic verses, natural pacing without artificial affectation, and preserving solemn humility in female-only recitation.' },
      { name: 'Module 4: Audio Assessment & Qirat Completion Certificate', detail: 'Live evaluation of selected Juz/Surahs culminating in official madrasa evaluation and certificate verification for qualifying students.' }
    ],
    studyExpectations: 'Daily 30-minute mindful listening to classical master reciters alongside recorded feedback assignments accelerates perfection throughout the 6-month track.',
    faqs: [
      { q: 'Who teaches the Qirat & Tajweed course?', a: 'Ustadha Afnaz Razviya (Hafizah & Sanad-holder in Qirat & Tajweed), Head of Quranic Studies at MSLB.' },
      { q: 'What is the difference between Nazara and Qirat Course?', a: 'Nazara focuses on smooth 30-Para reading accuracy, whereas Qirat dives formally into Tajweed theory, phonetic qualities (Sifaat), advanced Madd rules, and polished Tarteel.' },
      { q: 'What is the duration and schedule of Qirat?', a: '6 Months, scheduled daily at 8:00 AM IST (with flexible evening practice review support).' },
      { q: 'What is the fee for Qirat & Tajweed?', a: '₹500 per month (one-time ₹100 admission fee).' }
    ],
    relatedGuides: ['/daily-duas.html', '/womens-namaz-guide.html', '/islamic-quiz.html']
  },
  'arabic-grammar': {
    title: 'Arabic Grammar Course Online (Ilm-us-Sarf & Nahw) for Women',
    description: 'Understand the Quran directly by mastering classical Arabic Sarf (morphology) and Nahw (syntax) online with Ustadha Anjum Razviya. ₹400/mo, Mon–Thu 1 PM IST.',
    h1: 'Arabic Grammar — Classical Ilm-us-Sarf & Ilm-un-Nahw',
    focusParagraphs: [
      'Learning Arabic grammar transforms daily Salah and Quran recitation from silent translation dependency into direct spiritual intimacy with the Word of Allah. Our Arabic Grammar (Sarf-o-Nahw) course is taught by language specialist Ustadha Anjum Razviya in the calm afternoon window (Monday to Thursday, 1:00 PM IST).',
      'Rather than overwhelming learners with tourist conversational phrases disconnected from scripture, this 6-month to 1-year course mirrors authentic madrasa linguistic pedagogy: teaching morphology (how root letters shift across 10+ verb forms) alongside syntax (how vowel endings govern subject, object, possession, and emphasis).',
      'Priced affordably at ₹400 per month, this program is ideal for educated women, teachers, college students, and Dars-e-Nizami aspirants seeking crystal-clear command over Quranic and Hadith Arabic.'
    ],
    modules: [
      { name: 'Module 1: Ilm-us-Sarf (Arabic Morphology)', detail: 'Three-letter (Thulathi) and four-letter root paradigms, Maadhi (past), Mudhari (present/future), Amr (command), Nahy (prohibition), active/passive participles, and weak/hollow irregular verbs.' },
      { name: 'Module 2: Core Ilm-un-Nahw (Arabic Syntax)', detail: 'Parts of speech (Ism, Fi\'l, Harf), definite/indefinite nouns, gender & number inflections, Murakkab-e-Idafi (possessive), Murakkab-e-Tawsifi (adjectival), and Marfooat / Mansoobat / Majroorat.' },
      { name: 'Module 3: Functional Analysis of Quranic Verses (Tarkeeb)', detail: 'Taking real Ayat from Juz Amma and Surah Al-Baqarah and performing step-by-step grammatical parsing (I\'rab) in class.' },
      { name: 'Module 4: Transition to Classical Texts', detail: 'Guided reading of short vowelled and lightly vowelled Sunni Arabic primers to develop lasting independent dictionary skills.' }
    ],
    studyExpectations: 'Consistent completion of weekly parsing exercises and 15 minutes daily table review guarantees smooth command within the first 12 weeks.',
    faqs: [
      { q: 'Can I join Arabic Grammar if I can only read Quran scripts?', a: 'Yes! Ability to read basic Arabic text fluently is sufficient; all grammar concepts are introduced step-by-step from baseline definitions.' },
      { q: 'Does this cover spoken conversational Arabic or Quranic grammar?', a: 'Focus is classical Quranic & scholarly Arabic (Sarf-o-Nahw) so you understand the Quran, Duas, Hadith, and Fiqh directly.' },
      { q: 'When are Arabic Grammar classes scheduled?', a: 'Monday to Thursday at 1:00 PM IST, taught live by Ustadha Anjum Razviya with full recordings.' },
      { q: 'How much does the course cost?', a: '₹400 per month (one-time ₹100 admission fee).' }
    ],
    relatedGuides: ['/daily-duas.html', '/islamic-quiz.html', '/hajj-umrah-guide.html']
  },
  'urdu': {
    title: 'Online Urdu Reading & Writing Course for Girls | ₹100/mo',
    description: 'Learn to read, write, and understand Urdu cleanly in 3–6 months with Ustadha Anjum Razviya. Unlock classical Sunni Islamic books for just ₹100/month.',
    h1: 'Urdu Course — Language Literacy for Islamic Scholarship',
    focusParagraphs: [
      'Across the Indian subcontinent and global diaspora, a treasury of authentic Ahlus Sunnah scholarship — including Bahar-e-Shariat, Kanz-ul-Iman, Fatawa Razawiyyah summaries, and beloved Naat poetry — is preserved in Urdu. Yet many bright young Muslim girls raised in English-medium schools or living abroad struggle to read Urdu Nastaliq script.',
      'Our Online Urdu Course bridges that generational gap in just 3 to 6 months for a purely nominal fee of ₹100 per month. Guided patiently by Ustadha Anjum Razviya on Monday, Tuesday, and Wednesday at 12:00 PM IST, learners progress from individual Urdu letter variations to fluent book comprehension.',
      'Whether a student intends to join Dars-e-Nizami later or simply wishes to read Islamic family books comfortably in her own home, our structured orthography drills build lifelong literacy.'
    ],
    modules: [
      { name: 'Module 1: Urdu Script Mastery & Letter Forms', detail: 'Distinguishing Arabic vs uniquely Urdu characters (پ، ٹ، چ، ڈ، ڑ، ژ، گ، ے), aspirated consonant pairs (بھ، پھ، تھ، کھ), and neat Nastaliq handwriting orientation.' },
      { name: 'Module 2: Word Joining & Reading Fluency', detail: 'Joining prefixes, suffixes, Do-Chashmi Hay compounds, and Urdu Izafat expressions smoothly without stumbling.' },
      { name: 'Module 3: Guided Reading of Simple Deeni Literature', detail: 'Reading short stories, Prophetic anecdotes, and women’s daily Masail primers aloud with proper pronunciation and tone.' },
      { name: 'Module 4: Practical Writing & Vocabulary Growth', detail: 'Dictation (Imla) practice, sentence composition, and understanding formal religious Urdu terms used in lectures and Fatawa.' }
    ],
    studyExpectations: 'Three live classes weekly (Mon–Wed, 12:00 PM IST) paired with 15 minutes of daily writing/reading notebook practice yield visible progress inside 4 weeks.',
    faqs: [
      { q: 'Is the Urdu fee really only ₹100 per month?', a: 'Yes! As part of our non-profit educational service, the Urdu Course fee is ₹100/month (with ₹100 one-time admission fee).' },
      { q: 'Can girls living in UK, USA, or Gulf join who only speak English?', a: 'Absolutely. This track is specially structured for English-schooled girls and NRIs wanting to connect with their heritage and Islamic texts.' },
      { q: 'How long does it take to read basic Urdu books smoothly?', a: 'Most dedicated beginners read basic Islamic Urdu booklets comfortably within 3 to 6 months.' },
      { q: 'Who teaches the Urdu Course?', a: 'Ustadha Anjum Razviya, Specialist in Arabic Linguistics & Urdu Literature.' }
    ],
    relatedGuides: ['/tosha-khatam-qadria.html', '/womens-namaz-guide.html', '/womens-hijab-guide.html']
  },
  'short-courses': {
    title: 'Free Online Islamic Short Courses for Women | 100% Free',
    description: 'Join 100% Free weekend online workshops for sisters: Women’s Namaz, Ramadan Tarbiyat, Umrah & Hajj Masail & Foundational Deeniyat. Zero tuition or admission fee.',
    h1: 'Free Short Courses — Essential Workshops (₹0 / Lillah)',
    focusParagraphs: [
      'Every Muslim sister deserves easy, dignified access to essential religious knowledge — regardless of budget or hectic work/family schedules. Madarsa Tus Salikat Lil Banat offers our Free Short Courses completely free of charge (₹0 monthly tuition and ₹0 admission fee) as a purely Lillah community service.',
      'Hosted on convenient Weekend Sessions at 11:00 AM IST by Head Instructor Ustadha Salika Sumra Fatma, these modular 2-to-4-week workshops also encompass Foundational Deeniyat essentials, Women\'s Namaz correction, Ramadan preparation, and Hajj & Umrah preparation for ladies.',
      'These practical workshops complement our complete online written guides, giving sisters live interaction where they can ask real questions confidentially in a women-only setting.'
    ],
    modules: [
      { name: 'Workshop 1: Complete Women\'s Namaz Correction', detail: 'Step-by-step Hanafi posture, Fard/Wajib checklists, purification requirements, Qaza prayer calculation, and avoiding common prayer errors. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Workshop 2: Ramadan Preparation & Fasting Rules', detail: 'Timing rules for Suhoor and Iftar, valid reasons breaking or preserving a fast, Laylatul Qadr devotion, Zakat awareness, and women’s menstrual fast make-up planning. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Workshop 3: Sisters\' Umrah & Hajj Preparation', detail: 'Practical Mahram travel conditions, modest Ihram attire, Talbiyah whispers, Tawaf/Sa\'i guidance, and Taqseer hair-trimming rules. [TODO-REVIEW-BY-USTADHA]' },
      { name: 'Workshop 4: Foundational Deeniyat & Daily Sunnahs', detail: 'Six Kalimas, basic Halal/Haram awareness, domestic manners, and essential family Duas for sisters and children (TODO-CONFIRM standalone Kids/Adult Deeniyat separation).' }
    ],
    studyExpectations: 'Open-access weekend sessions require only stable internet and sincere intention; attendance recordings ensure busy mothers can review at leisure.',
    faqs: [
      { q: 'Are Free Short Courses truly ₹0 with no hidden admission fee?', a: 'Yes — zero monthly tuition and zero ₹100 admission fee. Conducted 100% free as Lillah community service.' },
      { q: 'Do Free Short Courses cover foundational Deeniyat for sisters?', a: 'Yes, modular foundational Deeniyat workshops (Namaz, Kalimas, Duas, Ramadan, Hajj/Umrah) are hosted regularly inside this free track.' },
      { q: 'When are classes held?', a: 'Weekend Sessions at 11:00 AM IST, scheduled modularly every 2 to 4 weeks.' },
      { q: 'How do I join the next upcoming free workshop?', a: 'Simply message our WhatsApp number (+91 63669 19122) or submit our online admission form selecting Short Courses (Free).' }
    ],
    relatedGuides: ['/womens-namaz-guide.html', '/hajj-umrah-guide.html', '/ramadan-2027-womens-guide/']
  }
};

function buildAllCoursePages(rootDir, data) {
  const { site, courses, teachers } = data;
  const pages = [];

  // 1. /courses/ (Index Page)
  const indexRows = courses.map(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    const tSlug = TEACHER_SLUG_MAP[c.instructorId];
    const fee = c.monthlyFee === 0 ? '<strong>100% FREE</strong>' : `₹${c.monthlyFee}/mo`;
    return `<tr>
      <td><a href="/courses/${slug}/" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.name)}</a><br><small>${escapeHtml(c.badge)}</small></td>
      <td>${escapeHtml(c.duration)}</td>
      <td><a href="/ustadhas/${tSlug}/" style="color:var(--emerald);">${escapeHtml(c.instructorName)}</a></td>
      <td>${escapeHtml(c.schedule)}</td>
      <td>${fee}</td>
    </tr>`;
  }).join('');

  const cardsHtml = courses.map(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    const feeStr = c.monthlyFee === 0 ? '100% FREE' : `₹${c.monthlyFee}/month`;
    return `<article class="info-box" style="background:var(--white);">
      <small>${escapeHtml(c.categoryLabel)} • ${escapeHtml(c.badge)}</small>
      <h3 style="margin:6px 0;"><a href="/courses/${slug}/" style="color:var(--emerald-deep);text-decoration:none;">${escapeHtml(c.fullName)}</a></h3>
      <p style="font-size:0.9rem;margin-bottom:8px;">${escapeHtml(c.description.en)}</p>
      <p style="font-size:0.84rem;color:var(--charcoal-soft);margin-bottom:10px;"><strong>Ustadha:</strong> ${escapeHtml(c.instructorName)} • <strong>Timing:</strong> ${escapeHtml(c.schedule)} • <strong>Fee:</strong> ${feeStr}</p>
      <a href="/courses/${slug}/" class="btn-outline-dark" style="padding:6px 14px;font-size:0.82rem;">View Full Syllabus &rarr;</a>
    </article>`;
  }).join('');

  const coursesIndexBody = `
    <section class="content-card">
      <h2>12 Official Islamic Courses for Girls &amp; Women (2027 Admissions)</h2>
      <p>Madarsa Tus Salikat Lil Banat provides a structured, strictly female-only online learning environment rooted in <strong>Ahlus Sunnah wal Jama'ah</strong>, <strong>Maslak Aala Hazrat</strong>, and classical <strong>Hanafi Fiqh</strong>. Whether a student is taking her very first step learning Arabic letters in Madani Qaida or graduating through the five-level Dars-e-Nizami (Aalimah) curriculum to receive her Sanad in Khamsa, every class balances classical authenticity with accessible live and recorded digital support.</p>
      <p>Our flagship <a href="/courses/aalimah-darse-nizami-online/"><strong>Online Aalimah (Darse Nizami) Program</strong></a> progresses sequentially across five core levels: <em>Rabiya</em>, <em>Ula</em>, <em>Aidadiya</em>, <em>Salisa</em>, and <em>Khamsa — Level 5 of 5 (Sanad)</em>. Alongside full-length scholarship, sisters can enrol in our dedicated 15-month <strong>Muballigha</strong> course, intensive Quran tracks (<strong>Madani Qaida</strong>, <strong>Nazara</strong>, <strong>Qirat &amp; Tajweed</strong>), language literacy (<strong>Arabic Grammar</strong> &amp; <strong>Urdu</strong>), and 100% free community <strong>Short Courses</strong>.</p>
      <div class="info-box" style="margin:18px 0;">
        <small>Flagship Scholarship Pathway</small>
        <strong><a href="/courses/aalimah-darse-nizami-online/" style="color:var(--emerald-deep);">Explore the Complete 5-Level Online Aalimah (Dars-e-Nizami) Program &rarr;</a></strong>
      </div>
    </section>

    <section class="content-card">
      <h2>Browse Courses by Subject &amp; Level</h2>
      <div class="info-grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));">
        ${cardsHtml}
      </div>
    </section>

    <section class="content-card">
      <h2>2027 Master Fee &amp; Batch Comparison Table</h2>
      <p>Paid courses carry a nominal community-service monthly fee between <strong>₹100 and ₹500 per month</strong> (plus a one-time ₹100 admission fee; Free Short Courses require ₹0). Need-based tuition waivers are available via our <a href="/donate/">Sponsorship Fund</a>. Exact batch placement and scholarship confirmation are completed gently during your free consultation and demo class.</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Course Name</th><th>Level / Duration</th><th>Assigned Ustadha</th><th>Weekly Timing (IST)</th><th>Fee</th></tr>
          </thead>
          <tbody>${indexRows}</tbody>
        </table>
      </div>
    </section>

    <section class="content-card">
      <h2>How Live Online Learning Works for Global Students</h2>
      <ul>
        <li><strong>Exclusively Female Classrooms:</strong> Every class is taught strictly by qualified female Ustadahs with strict privacy standards protecting students in India, Saudi Arabia, UAE, Qatar, UK, Europe, and North America.</li>
        <li><strong>Live Interaction + Permanent Recordings:</strong> Missed a morning school class or managing family duties across time zones? Every lesson is recorded so sisters revise effortlessly.</li>
        <li><strong>Try Before Enrolling:</strong> Book a <a href="/admissions/">Free Demo Class</a> first so parents and prospective students feel 100% confident before admission.</li>
      </ul>
      <div class="related-links">
        <a href="/fees-and-timings/">Fee Calculator &amp; Timezones</a>
        <a href="/ustadhas/">Meet Our 4 Ustadahs</a>
        <a href="/admissions/">Admissions Guide</a>
        <a href="/mobile-app/">Android App (v1.0.13)</a>
      </div>
    </section>
  `;

  pages.push({
    path: '/courses/',
    file: 'courses/index.html',
    title: 'Online Islamic Courses for Girls | 12 Programs | MSLB',
    description: 'Explore all 12 girls-only online courses for 2027: Darse Nizami (Aalimah), Muballigha, Qirat, Nazara, Madani Qaida, Arabic, Urdu & Free Short Courses.',
    h1: '12 Official Online Islamic Courses for Girls & Women',
    eyebrow: '2027 Academic Catalog • Maslak Aala Hazrat',
    heroSubtitle: 'Structured, live and recorded sacred Islamic education exclusively for sisters and daughters — from Madani Qaida to Khamsa (Sanad).',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Courses', url: '/courses/' }],
    bodyHtml: coursesIndexBody,
    faqs: [
      { q: 'How many courses does Madarsa Tus Salikat Lil Banat offer?', a: 'We offer 12 official programs across Dars-e-Nizami (5 levels), Muballigha training, Quran recitation (Madani Qaida, Nazara, Qirat), languages (Arabic Grammar, Urdu), and Free Short Courses.' },
      { q: 'Are all courses conducted strictly for girls and women?', a: 'Yes, every course and classroom is 100% female-only.' },
      { q: 'Can students outside India enrol in 2027 batches?', a: 'Yes! Students attend worldwide from Saudi Arabia, UAE, Qatar, UK, USA, Canada, and across India, supported by recorded classes.' }
    ]
  });

  // 2. /courses/aalimah-darse-nizami-online/ (Main Money Page)
  const aalimahLevels = courses.filter(c => ['rabiya', 'ula', 'aidadiya', 'salisa', 'khamsa'].includes(c.id));
  const levelCards = aalimahLevels.map((c, idx) => {
    const slug = COURSE_SLUG_MAP[c.id];
    return `<tr>
      <td><strong>Level ${idx + 1} of 5:</strong> <a href="/courses/${slug}/" style="color:var(--emerald-deep);font-weight:700;">${escapeHtml(c.fullName)}</a></td>
      <td>${escapeHtml(c.instructorName)}</td>
      <td>${escapeHtml(c.schedule)}</td>
      <td>₹${c.monthlyFee}/mo</td>
    </tr>`;
  }).join('');

  const aalimahBody = `
    <section class="content-card">
      <h2>Complete 5-Level Online Aalimah (Dars-e-Nizami) Program</h2>
      <p>The <strong>Online Aalimah (Dars-e-Nizami) Program</strong> at Madarsa Tus Salikat Lil Banat is a comprehensive five-level classical Islamic scholarship curriculum crafted exclusively for girls and women worldwide. Rooted faithfully in <strong>Ahlus Sunnah wal Jama'ah</strong>, <strong>Maslak Aala Hazrat</strong>, and the jurisprudence of <strong>Imam Azam Abu Hanifa (R.A.)</strong>, this degree-track pathway enables sisters to master Tafseer, Hadith, Fiqh, Usul al-Fiqh, and classical Arabic directly from their homes without compromising modesty or secular education.</p>
      <p>Our structured five-level progression removes confusion by moving methodically from accessible foundational principles up to primary unvowelled Arabic scholarly texts: <strong>Level 1 (Rabiya)</strong> &rarr; <strong>Level 2 (Ula)</strong> &rarr; <strong>Level 3 (Aidadiya)</strong> &rarr; <strong>Level 4 (Salisa)</strong> &rarr; <strong>Level 5 (Khamsa — Level 5 of 5 (Sanad))</strong>. Classes are kept strictly small and focused so female scholars (Ustadahs) nurture each daughter personally.</p>
      <div class="info-grid">
        <div class="info-box"><small>Total Pathway</small><strong>5 Levels (Rabiya → Khamsa Sanad)</strong></div>
        <div class="info-box"><small>Monthly Tuition</small><strong>₹500 / month (+ ₹100 Admission)</strong></div>
        <div class="info-box"><small>Class Format</small><strong>Live Video + Recorded Revision</strong></div>
        <div class="info-box"><small>Batch Entry</small><strong>2027 Admissions Open (Date: TODO-CONFIRM)</strong></div>
      </div>
    </section>

    <section class="content-card">
      <h2>Year-by-Year Curriculum Progression (5 Levels)</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Academic Stage</th><th>Assigned Instructor</th><th>Schedule (IST)</th><th>Fee</th></tr></thead>
          <tbody>${levelCards}</tbody>
        </table>
      </div>
      <h3>1. Rabiya — Level 1 of 5 (Foundation)</h3>
      <p>Students build unshakeable Aqeedah Ahlus Sunnah roots, master every ruling of Taharah (Wudu/Ghusl/cleanliness) and Hanafi Salah, and cultivate Sunnah etiquette and daily Duas. <a href="/courses/rabiya-alimah-foundation/">Read full Rabiya syllabus &rarr;</a></p>
      <h3>2. Ula — Level 2 of 5 (Year 1)</h3>
      <p>Sisters enter formal Arabic morphology (Ibtidai Sarf) and syntax (Ibtidai Nahw) paired with Seerat-un-Nabi ﷺ and structured ibadah jurisprudence. <a href="/courses/ula-alimah-year-1/">Read full Ula syllabus &rarr;</a></p>
      <h3>3. Aidadiya — Level 3 of 5 (Year 2)</h3>
      <p>Learners translate selected Qur\'an portions directly from Arabic grammar rules alongside classical Hadith selections and intermediate women\'s Hanafi Fiqh. <a href="/courses/aidadiya-alimah-year-2/">Read full Aidadiya syllabus &rarr;</a></p>
      <h3>4. Salisa — Level 4 of 5 (Year 3)</h3>
      <p>With Ustadha Salika Firdous Banu, advanced trainees analyze classical Hanafi text <em>Mukhtasar al-Qudoori</em>, Usul al-Fiqh principles, and thematic Hadith commentary. <a href="/courses/salisa-alimah-year-3/">Read full Salisa syllabus &rarr;</a></p>
      <h3>5. Khamsa — Level 5 of 5 (Sanad Graduation)</h3>
      <p>Senior candidates study Tafseer-ul-Qur\'an, Sahih Hadith verification principles, and contemporary Fiqh comparisons, culminating in official board examinations awarding the institutional Aalimah Sanad. <a href="/courses/khamsa-alimah-year-4-sanad/">Read full Khamsa graduation details &rarr;</a> [TODO-REVIEW-BY-USTADHA]</p>
    </section>

    <section class="content-card">
      <h2>Who Is Eligible &amp; What Support Is Included?</h2>
      <ul>
        <li><strong>School Girls, Homemakers &amp; Working Professionals:</strong> Multiple morning (10 AM, 11 AM), midday (2 PM), and afternoon (3:30 PM, 4:30 PM IST) timings plus recorded classes allow every sincere sister to complete Aalimah studies alongside school, college, or home responsibilities.</li>
        <li><strong>Faculty &amp; Scholarly Oversight:</strong> Core Darse Nizami levels are taught by <a href="/ustadhas/sumra-fatma/">Ustadha Salika Sumra Fatma</a> (Levels 1–3) and <a href="/ustadhas/firdous-banu/">Ustadha Salika Firdous Banu</a> (Levels 4–5), overseen by Principal Ustadha Fatimah Rashida and Director of Studies Maulana Abdul Qadeer.</li>
        <li><strong>Placement Assessment:</strong> Sisters who already completed primary Deeniyat or beginner Arabic studies elsewhere can enter Ula or Aidadiya after a brief placement evaluation.</li>
      </ul>
      <div class="related-links">
        <a href="/courses/arabic-grammar-sarf-nahw/">Supplement: Arabic Grammar</a>
        <a href="/courses/urdu-course/">Supplement: Urdu Literacy</a>
        <a href="/islamic-quiz.html">Try Knowledge Quiz</a>
        <a href="/admissions/">Book Free Demo Class</a>
      </div>
    </section>
  `;

  pages.push({
    path: '/courses/aalimah-darse-nizami-online/',
    file: 'courses/aalimah-darse-nizami-online/index.html',
    title: 'Online Aalimah Course for Women | Darse Nizami | MSLB',
    description: 'Enroll in the 5-Level Online Aalimah (Darse Nizami) course for girls & women under Maslak Aala Hazrat. Tafseer, Hadith & Hanafi Fiqh by female scholars.',
    h1: 'Online Aalimah Course (Dars-e-Nizami for Girls & Women)',
    eyebrow: 'Flagship 5-Level Scholarship Program • Maslak Aala Hazrat',
    heroSubtitle: 'Complete classical Islamic scholarship online from Foundation (Rabiya) to Sanad Graduation (Khamsa) in a strictly girls-only environment.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Courses', url: '/courses/' },
      { name: 'Online Aalimah (Dars-e-Nizami)', url: '/courses/aalimah-darse-nizami-online/' }
    ],
    bodyHtml: aalimahBody,
    faqs: [
      { q: 'How many levels make up the Online Aalimah Dars-e-Nizami degree?', a: 'Five progressive levels: 1) Rabiya (Foundation), 2) Ula (Year 1), 3) Aidadiya (Year 2), 4) Salisa (Year 3), and 5) Khamsa — Level 5 of 5 (Sanad).' },
      { q: 'How can girls balancing secular college manage live classes?', a: 'Sessions run only 45–60 minutes per day (4–5 days/week), backed by same-day recordings so students never fall behind during exams.' },
      { q: 'What fee applies to the Aalimah course?', a: 'Tuition across Dars-e-Nizami stages is ₹500/month plus a one-time ₹100 admission fee; need-based sponsorships are available.' },
      { q: 'Is a verified Sanad issued after graduating Khamsa?', a: 'Yes, graduates passing official written and oral examinations in Khamsa — Level 5 of 5 (Sanad) earn the institutional Aalimah Sanad.' }
    ],
    scholarReviewNote: 'Curriculum Alignment: TODO-REVIEW-BY-USTADHA'
  });

  // 3. Individual 12 Course Pages
  courses.forEach(c => {
    const slug = COURSE_SLUG_MAP[c.id];
    const tSlug = TEACHER_SLUG_MAP[c.instructorId];
    const teacher = teachers.find(t => t.id === c.instructorId);
    const deep = COURSE_DEEP_CONTENT[c.id];
    if (!deep) throw new Error(`Missing deep content for course ${c.id}`);

    const modulesHtml = deep.modules.map(m => `
      <div class="info-box" style="background:var(--ivory);margin-bottom:12px;">
        <h3 style="margin-top:0;color:var(--emerald-deep);">${escapeHtml(m.name)}</h3>
        <p style="margin-bottom:0;font-size:0.93rem;">${escapeHtml(m.detail)}</p>
      </div>`).join('');

    const feeDisplay = c.monthlyFee === 0
      ? '100% Free (₹0 Tuition • ₹0 Admission)'
      : `₹${c.monthlyFee}/month (One-time admission: ₹${c.admissionFee})`;

    const siblingCourses = courses
      .filter(x => x.id !== c.id && (x.category === c.category || x.instructorId === c.instructorId))
      .slice(0, 3)
      .map(x => `<a href="/courses/${COURSE_SLUG_MAP[x.id]}/">${escapeHtml(x.name)}</a>`)
      .join('');

    const guideLinksHtml = deep.relatedGuides.map(g => {
      const label = g.replace('/', '').replace('.html', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      return `<a href="${g}">${escapeHtml(label)}</a>`;
    }).join('');

    const bodyHtml = `
      <section class="content-card">
        <h2>Course Overview &amp; Objectives</h2>
        ${deep.focusParagraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('\n        ')}
        <div class="info-grid">
          <div class="info-box"><small>Assigned Instructor</small><strong><a href="/ustadhas/${tSlug}/" style="color:var(--emerald-deep);">${escapeHtml(c.instructorName)}</a></strong></div>
          <div class="info-box"><small>Weekly Schedule</small><strong>${escapeHtml(c.schedule)}</strong></div>
          <div class="info-box"><small>Monthly Tuition</small><strong>${escapeHtml(feeDisplay)}</strong></div>
          <div class="info-box"><small>2027 Batch Start</small><strong>${escapeHtml(site.batchStartDate)}</strong></div>
        </div>
      </section>

      <section class="content-card">
        <h2>Detailed Syllabus &amp; Modules</h2>
        ${modulesHtml}
        <h3>Eligibility &amp; Study Routine</h3>
        <p><strong>Who Should Enrol:</strong> ${escapeHtml(c.eligibility)}.</p>
        <p>${escapeHtml(deep.studyExpectations)}</p>
      </section>

      <section class="content-card">
        <h2>Meet Your Ustadha &amp; Direct Enrolment</h2>
        <p><strong>${escapeHtml(c.instructorName)}</strong> (${teacher ? escapeHtml(teacher.qualification) : 'Qualified Female Scholar'}): ${teacher ? escapeHtml(teacher.bio) : ''}</p>
        <p>Every applicant is invited to attend a complimentary live <strong>Free Demo Class</strong> before completing admission. Message us directly for 2027 seat availability or fee sponsorship details.</p>
        <div class="cta-actions" style="justify-content:flex-start;margin:14px 0;">
          <a href="${site.contact.whatsappUrl}?text=${encodeURIComponent(c.whatsappText)}" target="_blank" rel="noopener" class="btn-gold">Enrol on WhatsApp</a>
          <a href="/admissions/" class="btn-outline-dark">Online Application Form</a>
          <a href="/ustadhas/${tSlug}/" class="btn-outline-dark">Ustadha Profile</a>
        </div>
        <h3>Related Courses &amp; Study Guides</h3>
        <div class="related-links">
          <a href="/courses/">All 12 Courses</a>
          ${siblingCourses}
          ${guideLinksHtml}
        </div>
      </section>
    `;

    const courseSchema = {
      '@type': 'Course',
      '@id': `${site.baseUrl}/courses/${slug}/#course`,
      name: c.fullName,
      description: deep.description,
      provider: { '@id': `${site.baseUrl}/#organization` },
      courseCode: `MSLB-${c.id.toUpperCase()}`,
      educationalCredentialAwarded: c.badge,
      offers: {
        '@type': 'Offer',
        price: String(c.monthlyFee),
        priceCurrency: 'INR',
        category: c.monthlyFee === 0 ? 'Free' : 'Paid'
      },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'Online',
        startDate: site.batchStartDate,
        instructor: {
          '@type': 'Person',
          name: c.instructorName
        }
      }
    };

    pages.push({
      path: `/courses/${slug}/`,
      file: `courses/${slug}/index.html`,
      title: deep.title,
      description: deep.description,
      h1: deep.h1,
      eyebrow: `${c.categoryLabel} • ${c.badge}`,
      heroSubtitle: `${c.program} • ${c.schedule} • ${feeDisplay}`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Courses', url: '/courses/' },
        { name: c.name, url: `/courses/${slug}/` }
      ],
      bodyHtml,
      faqs: deep.faqs,
      schemaExtras: [courseSchema],
      scholarReviewNote: 'Syllabus & Fiqh Topics: TODO-REVIEW-BY-USTADHA'
    });
  });

  return pages;
}

module.exports = {
  COURSE_SLUG_MAP,
  TEACHER_SLUG_MAP,
  buildAllCoursePages
};
