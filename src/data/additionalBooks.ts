import { MatnBook, StageSection } from '../types';

/** Additional classical stages appended to Al-Usul al-Thalatha */
export const USUL_EXTRA_STAGES: StageSection[] = [
  {
    id: 'usul-7',
    number: 7,
    title: 'The Six Pillars of Iman',
    arabicTitle: 'أَرْكَانُ الإِيمَانِ السِّتَّةُ',
    summary: 'Belief in Allah, His angels, His books, His messengers, the Last Day, and divine decree—good and bad.',
    estimatedMinutes: 5,
    xpReward: 45,
    arabicText:
      'الإِيمَانُ بِضْعٌ وَسَبْعُونَ شُعْبَةً، فَأَعْلَاهَا قَوْلُ لَا إِلَهَ إِلَّا اللَّهُ، وَأَدْنَاهَا إِمَاطَةُ الأَذَى عَنِ الطَّرِيقِ، وَالْحَيَاءُ شُعْبَةٌ مِنَ الإِيمَانِ. وَأَرْكَانُهُ سِتَّةٌ: أَنْ تُؤْمِنَ بِاللَّهِ، وَمَلَائِكَتِهِ، وَكُتُبِهِ، وَرُسُلِهِ، وَالْيَوْمِ الآخِرِ، وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ.',
    transliteration:
      "Al-imanu bid'un wa sab'una shu'bah, fa a'laha qawlu la ilaha illallah, wa adnaha imatatul-adha 'anit-tariq, wal-haya'u shu'batun minal-iman. Wa arkanuhu sittah: an tu'mina billahi, wa mala'ikatihi, wa kutubihi, wa rusulihi, wal-yawmil-akhir, wa tu'mina bil-qadari khayrihi wa sharrih.",
    englishTranslation:
      'Faith has seventy-odd branches: the highest is saying La ilaha illallah, the lowest is removing something harmful from the road, and modesty is a branch of faith. Its pillars are six: to believe in Allah, His angels, His books, His messengers, the Last Day, and to believe in divine decree, both its good and its bad.',
    evidenceRef: 'Surah al-Qamar (54:49)',
    evidenceArabic: '﴿إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ﴾',
    evidenceTranslation: 'Indeed, all things We created with predestination (decree).',
    keyPoints: [
      'Faith encompasses speech of the tongue, conviction of the heart, and actions of the limbs.',
      'Modesty (al-haya’) protects the believer across both inward intention and outward conduct.',
    ],
    clozeQuestions: [
      {
        id: 'usul-7-q1',
        promptEn: 'What is the highest branch of Iman?',
        arabicTemplate: 'فَأَعْلَاهَا قَوْلُ ___، وَأَدْنَاهَا إِمَاطَةُ الأَذَى عَنِ الطَّرِيقِ.',
        englishTemplate: 'The highest of them is saying ___, and the lowest is removing harm from the path.',
        correctOption: 'لَا إِلَهَ إِلَّا اللَّهُ',
        options: ['لَا إِلَهَ إِلَّا اللَّهُ', 'الْحَمْدُ لِلَّهِ', 'سُبْحَانَ اللَّهِ', 'اللَّهُ أَكْبَرُ'],
        hint: 'The statement of pure tawhid.',
        explanation: 'La ilaha illallah anchors all other branches of faith.',
      },
      {
        id: 'usul-7-q2',
        promptEn: 'Which quality is singled out as a branch of Iman?',
        arabicTemplate: 'وَ___ شُعْبَةٌ مِنَ الإِيمَانِ.',
        englishTemplate: 'And ___ is a branch of faith.',
        correctOption: 'الْحَيَاءُ',
        options: ['الْحَيَاءُ', 'الْمَالُ', 'الْغَضَبُ', 'الْكَسَلُ'],
        hint: 'Modesty and noble shyness before Allah.',
        explanation: 'Al-haya’ (modesty) brings nothing except goodness.',
      },
    ],
    sequenceChallenge: {
      title: 'Order the Six Pillars of Iman',
      instruction: 'Arrange the six articles of faith in their canonical sequence.',
      items: [
        { id: 'im1', arabic: 'الإِيمَانُ بِاللَّهِ', english: 'Belief in Allah' },
        { id: 'im2', arabic: 'وَمَلَائِكَتِهِ', english: 'His angels' },
        { id: 'im3', arabic: 'وَكُتُبِهِ', english: 'His books' },
        { id: 'im4', arabic: 'وَرُسُلِهِ', english: 'His messengers' },
        { id: 'im5', arabic: 'وَالْيَوْمِ الآخِرِ', english: 'The Last Day' },
        { id: 'im6', arabic: 'وَبِالْقَدَرِ خَيْرِهِ وَشَرِّهِ', english: 'Divine decree, good and bad' },
      ],
    },
  },
  {
    id: 'usul-8',
    number: 8,
    title: 'The Hijrah & Universal Mission',
    arabicTitle: 'الْهِجْرَةُ وَخِتَامُ النُّبُوَّةِ',
    summary: 'Calling to tawhid in Makkah, the Night Journey, obligation of prayer, migration to Madinah, and completion of the religion.',
    estimatedMinutes: 5,
    xpReward: 45,
    arabicText:
      'أَخَذَ عَشْرَ سِنِينَ يَدْعُو إِلَى التَّوْحِيدِ، وَبَعْدَ الْعَشْرِ عُرِجَ بِهِ إِلَى السَّمَاءِ وَفُرِضَتْ عَلَيْهِ الصَّلَوَاتُ الْخَمْسُ، وَصَلَّى فِي مَكَّةَ ثَلَاثَ سِنِينَ، ثُمَّ أُمِرَ بِالْهِجْرَةِ إِلَى الْمَدِينَةِ. فَلَمَّا اسْتَقَرَّ بِالْمَدِينَةِ أُمِرَ بِبَقِيَّةِ شَرَائِعِ الإِسْلَامِ.',
    transliteration:
      "Akhadha 'ashra sinina yad'u ilat-tawhid, wa ba'dal-'ashri 'urija bihi ilas-sama'i wa furidat 'alayhis-salawatul-khams, wa salla fi Makkata thalatha sinin, thumma umira bil-hijrati ilal-Madinah. Fa lammastaqarra bil-Madinati umira bi-baqiyyati shara'i'il-Islam.",
    englishTranslation:
      'He spent ten years calling to tawhid. After those ten years, he was ascended to the heavens and the five daily prayers were made obligatory upon him. He prayed in Makkah for three years, then was commanded to migrate to Madinah. Once settled in Madinah, he was commanded with the remaining laws of Islam.',
    evidenceRef: 'Surah al-Ma’idah (5:3)',
    evidenceArabic: '﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي﴾',
    evidenceTranslation: 'This day I have perfected for you your religion and completed My favor upon you.',
    keyPoints: [
      'Ten full years in Makkah were devoted exclusively to establishing tawhid before the remaining rulings were revealed.',
      'The five daily prayers were mandated uniquely during the Night Journey (al-Isra’ wal-Mi’raj).',
      'Hijrah means moving from a place of disbelief to a place of Islam, and it remains valid until the Hour.',
    ],
    clozeQuestions: [
      {
        id: 'usul-8-q1',
        promptEn: 'What was made obligatory when the Prophet ﷺ ascended to the heavens?',
        arabicTemplate: 'وَبَعْدَ الْعَشْرِ عُرِجَ بِهِ إِلَى السَّمَاءِ وَفُرِضَتْ عَلَيْهِ ___.',
        englishTemplate: 'After ten years he ascended to the heavens and the ___ were obligated.',
        correctOption: 'الصَّلَوَاتُ الْخَمْسُ',
        options: ['الصَّلَوَاتُ الْخَمْسُ', 'الزَّكَاةُ', 'الْحَجُّ', 'الصِّيَامُ'],
        hint: 'Established five times every day and night.',
        explanation: 'Al-salawat al-khams (the five daily prayers) were legislated directly above the heavens.',
      },
    ],
    sequenceChallenge: {
      title: 'Order the Prophetic Timeline',
      instruction: 'Arrange the key milestones from the first decade in Makkah through Madinah.',
      items: [
        { id: 'tm1', arabic: 'عَشْرُ سِنِينَ يَدْعُو إِلَى التَّوْحِيدِ', english: '10 years calling to tawhid' },
        { id: 'tm2', arabic: 'فُرِضَتْ الصَّلَوَاتُ الْخَمْسُ', english: 'Five daily prayers obligated' },
        { id: 'tm3', arabic: 'صَلَّى فِي مَكَّةَ ثَلَاثَ سِنِينَ', english: 'Prayed 3 years in Makkah' },
        { id: 'tm4', arabic: 'الْهِجْرَةُ إِلَى الْمَدِينَةِ', english: 'Migration to Madinah' },
      ],
    },
  },
];

/** Additional foundational hadith appended to Al-Arba'un al-Nawawiyyah */
export const NAWAWI_EXTRA_STAGES: StageSection[] = [
  {
    id: 'nawawi-6',
    number: 5,
    title: 'Hadith 6: The Clear Lawful & Guarding the Heart',
    arabicTitle: 'الحَلَالُ بَيِّنٌ وَالحَرَامُ بَيِّنٌ',
    summary: 'Protecting one’s religion by avoiding doubtful matters and purifying the heart.',
    estimatedMinutes: 5,
    xpReward: 45,
    arabicText:
      'إِنَّ الْحَلَالَ بَيِّنٌ وَإِنَّ الْحَرَامَ بَيِّنٌ، وَبَيْنَهُمَا أُمُورٌ مُشْتَبِهَاتٌ لَا يَعْلَمُهُنَّ كَثِيرٌ مِنَ النَّاسِ، فَمَنِ اتَّقَى الشُّبُهَاتِ فَقَدِ اسْتَبْرَأَ لِدِينِهِ وَعِرْضِهِ. أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ: أَلَا وَهِيَ الْقَلْبُ.',
    transliteration:
      "Innal-halala bayyinun wa innal-harama bayyin, wa baynahuma umurun mushtabihatun la ya'lamuhunna kathirun minan-nas, fa manittaqash-shubuhati faqadistabra'a li-dinihi wa 'irdih. Ala wa inna fil-jasadi mudghatan idha salahat salahal-jasadu kulluh: ala wa hiyal-qalb.",
    englishTranslation:
      'Truly the lawful is clear and the unlawful is clear, and between them are doubtful matters unknown to many people. Whoever guards against doubtful matters clears himself in regard to his religion and his honor. Truly, in the body there is a morsel of flesh; if it is sound, the whole body is sound—truly, it is the heart.',
    evidenceRef: 'Sahih al-Bukhari (52) · Sahih Muslim (1599)',
    keyPoints: [
      'Caution regarding grey areas preserves both spiritual safety and personal honor.',
      'Reforming the heart precedes reforming outward speech and actions.',
    ],
    clozeQuestions: [
      {
        id: 'nawawi-6-q1',
        promptEn: 'What is the morsel of flesh that governs the soundness of the entire body?',
        arabicTemplate: 'أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ: أَلَا وَهِيَ ___.',
        englishTemplate: 'If it is sound, the whole body is sound—truly it is the ___.',
        correctOption: 'الْقَلْبُ',
        options: ['الْقَلْبُ', 'اللِّسَانُ', 'الْعَيْنُ', 'الْيَدُ'],
        hint: 'The seat of intention, sincerity, and faith.',
        explanation: 'Al-qalb (the heart) is the spiritual commander of the limbs.',
      },
    ],
    sequenceChallenge: {
      title: 'Order the Guidance on Doubtful Matters',
      instruction: 'Build the prophetic progression from clear rulings to guarding the heart.',
      items: [
        { id: 'n6-1', arabic: 'الْحَلَالُ بَيِّنٌ وَالْحَرَامُ بَيِّنٌ', english: 'Lawful and unlawful are clear' },
        { id: 'n6-2', arabic: 'وَبَيْنَهُمَا أُمُورٌ مُشْتَبِهَاتٌ', english: 'Between them are doubtful matters' },
        { id: 'n6-3', arabic: 'مَنِ اتَّقَى الشُّبُهَاتِ اسْتَبْرَأَ لِدِينِهِ', english: 'Guarding against them protects religion' },
        { id: 'n6-4', arabic: 'إِذَا صَلَحَ الْقَلْبُ صَلَحَ الْجَسَدُ كُلُّهُ', english: 'A sound heart rectifies the whole body' },
      ],
    },
  },
  {
    id: 'nawawi-7',
    number: 6,
    title: 'Hadith 7: The Religion Is Sincere Advice',
    arabicTitle: 'الدِّينُ النَّصِيحَةُ',
    summary: 'Concise definition of sincere counsel (al-nasihah) toward Allah, His Book, His Messenger, leaders, and the public.',
    estimatedMinutes: 4,
    xpReward: 40,
    arabicText:
      'عَنْ تَمِيمٍ الدَّارِيِّ أَنَّ النَّبِيَّ ﷺ قَالَ: «الدِّينُ النَّصِيحَةُ». قُلْنَا: لِمَنْ؟ قَالَ: «لِلَّهِ، وَلِكِتَابِهِ، وَلِرَسُولِهِ، وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ».',
    transliteration:
      "An Tamimid-Dari annannabiyya ﷺ qal: \"Ad-dinu al-nasihah.\" Qulna: li-man? Qal: \"Lillahi, wa li-kitabihi, wa li-rasulihi, wa li-a'immatil-muslimina wa 'ammatihim.\"",
    englishTranslation:
      'On the authority of Tamim al-Dari: The Prophet ﷺ said, “The religion is sincere advice.” We asked, “To whom?” He said, “To Allah, to His Book, to His Messenger, to the leaders of the Muslims, and to their common folk.”',
    evidenceRef: 'Sahih Muslim (55)',
    keyPoints: [
      'Nasihah means pure sincerity, loyalty, and desiring goodness without deceit.',
      'One concise sentence captures the believer’s duty vertically (toward Allah) and horizontally (toward society).',
    ],
    clozeQuestions: [
      {
        id: 'nawawi-7-q1',
        promptEn: 'Which single word summarizes the religion in Hadith 7?',
        arabicTemplate: '«الدِّينُ ___».',
        englishTemplate: '“The religion is ___.”',
        correctOption: 'النَّصِيحَةُ',
        options: ['النَّصِيحَةُ', 'الشِّدَّةُ', 'الْكَلَامُ', 'السَّفَرُ'],
        hint: 'Sincere goodwill and faithful counsel.',
        explanation: 'Al-nasihah conveys complete honesty, goodwill, and sincere devotion.',
      },
    ],
    sequenceChallenge: {
      title: 'Order the Five Recipients of Nasihah',
      instruction: 'Select them in the exact order stated by the Prophet ﷺ.',
      items: [
        { id: 'na1', arabic: 'لِلَّهِ', english: 'To Allah' },
        { id: 'na2', arabic: 'وَلِكِتَابِهِ', english: 'To His Book' },
        { id: 'na3', arabic: 'وَلِرَسُولِهِ', english: 'To His Messenger' },
        { id: 'na4', arabic: 'وَلِأَئِمَّةِ الْمُسْلِمِينَ', english: 'To the Muslim leaders' },
        { id: 'na5', arabic: 'وَعَامَّتِهِمْ', english: 'To the general public' },
      ],
    },
  },
  {
    id: 'nawawi-18',
    number: 7,
    title: 'Hadith 18: Taqwa & Good Character',
    arabicTitle: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ',
    summary: 'Three comprehensive counsels for daily consistency: God-consciousness, following slips with good, and noble manners.',
    estimatedMinutes: 4,
    xpReward: 40,
    arabicText:
      '«اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ».',
    transliteration:
      "\"Ittaqillaha haythuma kunta, wa atbi'is-sayyi'atal-hasanata tamhuha, wa khaliqin-nasa bi-khuluqin hasan.\"",
    englishTranslation:
      '“Be mindful of Allah wherever you are, follow up a bad deed with a good deed and it will wipe it out, and treat people with good character.”',
    evidenceRef: 'Jami’ al-Tirmidhi (1987)',
    keyPoints: [
      'A personal daily rule balancing awareness of Allah, recovery after error, and kindness to others.',
    ],
    clozeQuestions: [
      {
        id: 'nawawi-18-q1',
        promptEn: 'What wipes out a bad deed when immediately followed by it?',
        arabicTemplate: 'وَأَتْبِعِ السَّيِّئَةَ ___ تَمْحُهَا.',
        englishTemplate: 'And follow up a bad deed with a ___ and it will erase it.',
        correctOption: 'الْحَسَنَةَ',
        options: ['الْحَسَنَةَ', 'الْحُجَّةَ', 'الرَّاحَةَ', 'الْغَفْلَةَ'],
        hint: 'A righteous or good deed.',
        explanation: 'Al-hasanah (the good deed) actively erases the trace of a slip.',
      },
    ],
    sequenceChallenge: {
      title: 'Order the Three Counsels',
      instruction: 'Reconstruct the three commands in Hadith 18.',
      items: [
        { id: 'n18-1', arabic: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ', english: 'Be mindful of Allah anywhere' },
        { id: 'n18-2', arabic: 'أَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا', english: 'Follow a slip with a good deed' },
        { id: 'n18-3', arabic: 'خَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ', english: 'Treat people with good character' },
      ],
    },
  },
];

/** Two additional classical books broadening the curriculum */
export const ADDITIONAL_BOOKS: MatnBook[] = [
  {
    id: 'nawaqid-al-islam',
    title: 'Nawaqid al-Islam',
    arabicTitle: 'نَوَاقِضُ الإِسْلَامِ',
    author: 'Muhammad ibn Abd al-Wahhab',
    authorArabic: 'محمد بن عبد الوهاب',
    scholarId: 'ibn-abd-al-wahhab',
    discipline: 'Aqidah',
    mustawa: 1,
    level: 'Foundational',
    description:
      'A concise classical treatise outlining the major actions and beliefs that nullify a person’s commitment to Islam, studied alongside Usul and Qawa’id.',
    motif: 'star',
    stages: [
      {
        id: 'nawaqid-1',
        number: 1,
        title: 'Nullifiers 1–3: Shirk, Intermediaries & Doubt',
        arabicTitle: 'النَّوَاقِضُ الأَوَّلُ إِلى الثَّالِثِ',
        summary: 'Associating partners in worship, setting intermediaries for supplication, and affirming false faiths.',
        estimatedMinutes: 5,
        xpReward: 45,
        arabicText:
          'الأَوَّلُ: الشِّرْكُ فِي عِبَادَةِ اللَّهِ تَعَالَى. الثَّانِي: مَنْ جَعَلَ بَيْنَهُ وَبَيْنَ اللَّهِ وَسَائِطَ يَدْعُوهُمْ وَيَسْأَلُهُمُ الشَّفَاعَةَ وَيَتَوَكَّلُ عَلَيْهِمْ. الثَّالِثُ: مَنْ لَمْ يُكَفِّرِ الْمُشْرِكِينَ أَوْ شَكَّ فِي كُفْرِهِمْ أَوْ صَحَّحَ مَذْهَبَهُمْ.',
        transliteration:
          "Al-awwal: ash-shirku fi 'ibadatillahi ta'ala. Ath-thani: man ja'ala baynahu wa baynallahi wasa'ita yad'uhum wa yas'aluhumush-shafa'ata wa yatawakkalu 'alayhim. Ath-thalith: man lam yukaffiril-mushrikina aw shakka fi kufrihim aw sahhaha madhhabahum.",
        englishTranslation:
          'First: Shirk in the worship of Allah. Second: Setting up intermediaries between oneself and Allah—calling upon them, asking them for intercession, and relying upon them. Third: Failing to recognize the disbelief of polytheists (whom the Qur’an explicitly declares so), doubting it, or declaring their way valid.',
        evidenceRef: 'Surah al-Nisa (4:48)',
        evidenceArabic: '﴿إِنَّ اللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَلِكَ لِمَن يَشَاءُ﴾',
        evidenceTranslation: 'Indeed, Allah does not forgive association with Him, but forgives what is less than that for whom He wills.',
        keyPoints: [
          'The author wrote this brief summary specifically so students know what protects their faith by recognizing its opposites.',
          'All scholars emphasize careful learning with qualified teachers when studying rulings of belief.',
        ],
        clozeQuestions: [
          {
            id: 'naw-1-q1',
            promptEn: 'What does the first nullifier identify?',
            arabicTemplate: 'الأَوَّلُ: ___ فِي عِبَادَةِ اللَّهِ تَعَالَى.',
            englishTemplate: 'First: ___ in the worship of Allah.',
            correctOption: 'الشِّرْكُ',
            options: ['الشِّرْكُ', 'النِّسْيَانُ', 'الصَّبْرُ', 'الْخَطَأُ'],
            hint: 'Associating partners with Allah.',
            explanation: 'Shirk in worship contradicts the very core of La ilaha illallah.',
          },
          {
            id: 'naw-1-q2',
            promptEn: 'What is placed between oneself and Allah in the second nullifier?',
            arabicTemplate: 'مَنْ جَعَلَ بَيْنَهُ وَبَيْنَ اللَّهِ ___ يَدْعُوهُمْ وَيَسْأَلُهُمُ الشَّفَاعَةَ.',
            englishTemplate: 'Whoever sets between himself and Allah ___ whom he invokes.',
            correctOption: 'وَسَائِطَ',
            options: ['وَسَائِطَ', 'أَبْوَابًا', 'كُتُبًا', 'مَسَاجِدَ'],
            hint: 'Intermediaries or go-betweens.',
            explanation: 'Wasa’it refers to intermediaries invoked and relied upon instead of turning directly to Allah.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the First Three Nullifiers',
          instruction: 'Place each nullifier in its classical order.',
          items: [
            { id: 'nw1', arabic: 'الشِّرْكُ فِي عِبَادَةِ اللَّهِ', english: 'Shirk in worship' },
            { id: 'nw2', arabic: 'جَعْلُ وَسَائِطَ يُدْعَوْنَ', english: 'Invoking intermediaries' },
            { id: 'nw3', arabic: 'تَصْحِيحُ مَذْهَبِ الْمُشْرِكِينَ', english: 'Validating polytheistic ways' },
          ],
        },
      },
      {
        id: 'nawaqid-2',
        number: 2,
        title: 'Nullifiers 4–6: Prophetic Guidance, Hatred & Mockery',
        arabicTitle: 'النَّوَاقِضُ الرَّابِعُ إِلى السَّادِسِ',
        summary: 'Honoring the completeness of prophetic guidance, loving what Allah revealed, and never mocking the religion.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'الرَّابِعُ: مَنِ اعْتَقَدَ أَنَّ غَيْرَ هَدْيِ النَّبِيِّ ﷺ أَكْمَلُ مِنْ هَدْيِهِ. الْخَامِسُ: مَنْ أَبْغَضَ شَيْئًا مِمَّا جَاءَ بِهِ الرَّسُولُ ﷺ وَلَوْ عَمِلَ بِهِ. السَّادِسُ: مَنِ اسْتَهْزَأَ بِشَيْءٍ مِنْ دِينِ الرَّسُولِ ﷺ أَوْ ثَوَابِهِ أَوْ عِقَابِهِ.',
        transliteration:
          "Ar-rabi': mani'taqada anna ghayra hadyin-nabiyyi ﷺ akmalu min hadyih. Al-khamis: man abghada shay'an mimma ja'a bihir-rasulu ﷺ wa law 'amila bih. As-sadis: manistahza'a bi-shay'in min dinir-rasuli ﷺ aw thawabihi aw 'iqabih.",
        englishTranslation:
          'Fourth: Believing that guidance other than the Prophet’s ﷺ is more complete or better than his. Fifth: Hating anything that the Messenger ﷺ brought, even if one acts upon it. Sixth: Mocking anything of the religion of the Messenger ﷺ, its reward, or its punishment.',
        evidenceRef: 'Surah al-Tawbah (9:65–66)',
        evidenceArabic: '﴿قُلْ أَبِاللَّهِ وَآيَاتِهِ وَرَسُولِهِ كُنتُمْ تَسْتَهْزِئُونَ﴾',
        evidenceTranslation: 'Say: Is it Allah and His verses and His Messenger that you were mocking?',
        keyPoints: [
          'Outward compliance does not replace inward acceptance and love for revealed truth.',
          'Reverence toward Allah, His verses, and His Messenger is mandatory in both seriousness and jest.',
        ],
        clozeQuestions: [
          {
            id: 'naw-2-q1',
            promptEn: 'The fourth nullifier warns against believing another guidance is...',
            arabicTemplate: 'مَنِ اعْتَقَدَ أَنَّ غَيْرَ هَدْيِ النَّبِيِّ ﷺ ___ مِنْ هَدْيِهِ.',
            englishTemplate: 'Believing guidance other than the Prophet’s is ___ than his.',
            correctOption: 'أَكْمَلُ',
            options: ['أَكْمَلُ', 'أَقْدَمُ', 'أَسْهَلُ', 'أَقَلُّ'],
            hint: 'More complete or superior.',
            explanation: 'Akmal means more complete—contradicting that Allah perfected this religion.',
          },
        ],
        sequenceChallenge: {
          title: 'Order Nullifiers 4 to 6',
          instruction: 'Arrange them sequentially from fourth to sixth.',
          items: [
            { id: 'nw4', arabic: 'اعْتِقَادُ أَنَّ غَيْرَ هَدْيِهِ أَكْمَلُ', english: 'Preferring another guidance' },
            { id: 'nw5', arabic: 'بُغْضُ شَيْءٍ مِمَّا جَاءَ بِهِ', english: 'Hating anything revealed' },
            { id: 'nw6', arabic: 'الِاسْتِهْزَاءُ بِالدِّينِ', english: 'Mocking the religion' },
          ],
        },
      },
      {
        id: 'nawaqid-3',
        number: 3,
        title: 'Nullifiers 7–10: Magic, Turning Away & Closing Principle',
        arabicTitle: 'النَّوَاقِضُ السَّابِعُ إِلى العَاشِرِ',
        summary: 'Sorcery, aiding hostility against believers, claiming exemption from the Shari’ah, and turning away completely.',
        estimatedMinutes: 5,
        xpReward: 45,
        arabicText:
          'السَّابِعُ: السِّحْرُ. الثَّامِنُ: مُظَاهَرَةُ الْمُشْرِكِينَ وَمُعَاوَنَتُهُمْ عَلَى الْمُسْلِمِينَ. التَّاسِعُ: مَنِ اعْتَقَدَ أَنَّ بَعْضَ النَّاسِ يَسَعُهُ الْخُرُوجُ عَنْ شَرِيعَةِ مُحَمَّدٍ ﷺ. الْعَاشِرُ: الإِعْرَاضُ عَنْ دِينِ اللَّهِ تَعَالَى، لَا يَتَعَلَّمُهُ وَلَا يَعْمَلُ بِهِ.',
        transliteration:
          "As-sabi': as-sihr. Ath-thamin: muzaharatul-mushrikina wa mu'awanatuhum 'alal-muslimin. At-tasi': mani'taqada anna ba'dan-nasi yasa'uhul-khuruju 'an shari'ati Muhammadin ﷺ. Al-'ashir: al-i'radu 'an dinillahi ta'ala, la yata'allamuhu wa la ya'malu bih.",
        englishTranslation:
          'Seventh: Sorcery (magic). Eighth: Supporting and assisting polytheists against the Muslims. Ninth: Believing anyone is permitted to exit the Shari’ah of Muhammad ﷺ. Tenth: Turning away completely from the religion of Allah—neither learning it nor acting upon it.',
        evidenceRef: 'Surah al-Sajdah (32:22)',
        evidenceArabic: '﴿وَمَنْ أَظْلَمُ مِمَّن ذُكِّرَ بِآيَاتِ رَبِّهِ ثُمَّ أَعْرَضَ عَنْهَا﴾',
        evidenceTranslation: 'And who is more unjust than one reminded of the verses of his Lord, then turns away from them?',
        keyPoints: [
          'The tenth nullifier reinforces the central call of this entire app: actively learning and acting upon the religion.',
          'The author closes by cautioning that these rulings apply equally in jest, seriousness, and fear—except under true compulsion (ikrah).',
        ],
        clozeQuestions: [
          {
            id: 'naw-3-q1',
            promptEn: 'What does the tenth nullifier warn against?',
            arabicTemplate: 'الْعَاشِرُ: ___ عَنْ دِينِ اللَّهِ تَعَالَى، لَا يَتَعَلَّمُهُ وَلَا يَعْمَلُ بِهِ.',
            englishTemplate: 'Tenth: ___ from the religion of Allah—neither learning nor acting on it.',
            correctOption: 'الإِعْرَاضُ',
            options: ['الإِعْرَاضُ', 'السُّؤَالُ', 'التَّعَلُّمُ', 'الثَّبَاتُ'],
            hint: 'Complete turning away and indifference.',
            explanation: 'Al-i‘rad means turning away deliberately from the foundations of Islam.',
          },
        ],
        sequenceChallenge: {
          title: 'Order Nullifiers 7 to 10',
          instruction: 'Place the final four nullifiers in order.',
          items: [
            { id: 'nw7', arabic: 'السِّحْرُ', english: 'Sorcery' },
            { id: 'nw8', arabic: 'مُظَاهَرَةُ الْمُشْرِكِينَ عَلَى الْمُسْلِمِينَ', english: 'Aiding hostility against Muslims' },
            { id: 'nw9', arabic: 'الْخُرُوجُ عَنْ شَرِيعَةِ مُحَمَّدٍ ﷺ', english: 'Claiming exemption from Shari’ah' },
            { id: 'nw10', arabic: 'الإِعْرَاضُ عَنْ دِينِ اللَّهِ', english: 'Turning away completely' },
          ],
        },
      },
    ],
  },
  {
    id: 'ajurrumiyyah',
    title: 'Al-Ajurrumiyyah',
    arabicTitle: 'المُقَدِّمَةُ الآجُرُّومِيَّةُ',
    author: 'Ibn Ajurrum al-Sanhaji',
    authorArabic: 'ابن آجرّوم الصنهاجي',
    scholarId: 'ibn-ajurrum',
    discipline: 'Grammar',
    mustawa: 3,
    level: 'Foundational',
    description:
      'The beloved primer of Arabic grammar (nahw) memorized by students worldwide as the gateway to reading classical texts with precision.',
    motif: 'lattice',
    stages: [
      {
        id: 'ajur-1',
        number: 1,
        title: 'Types of Speech (al-Kalam)',
        arabicTitle: 'أَنْوَاعُ الكَلَامِ',
        summary: 'The definition of speech in Arabic grammar and its three exhaustive categories: noun, verb, and particle.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ. وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى.',
        transliteration:
          "Al-kalamu huwa al-lafzul-murakkabul-mufidu bil-wad'. Wa aqsamuhu thalathah: ismun, wa fi'lun, wa harfun ja'a li-ma'na.",
        englishTranslation:
          'Speech (al-kalam) is a vocalized utterance that is compound, conveys a complete benefit, and follows Arabic convention. Its parts are three: a noun (ism), a verb (fi‘l), and a particle (harf) that conveys a meaning.',
        keyPoints: [
          'Four conditions define kalam: spoken (lafz), composed of two or more words (murakkab), complete meaning (mufid), and Arabic placement (bil-wad‘).',
          'Every word in the Qur’an and classical Arabic falls into ism, fi‘l, or harf.',
        ],
        clozeQuestions: [
          {
            id: 'ajur-1-q1',
            promptEn: 'Which condition indicates that speech conveys a complete, understandable meaning?',
            arabicTemplate: 'الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ ___ بِالْوَضْعِ.',
            englishTemplate: 'Speech is a compound utterance that is ___ by Arabic convention.',
            correctOption: 'الْمُفِيدُ',
            options: ['الْمُفِيدُ', 'الْمَكْتُوبُ', 'الطَّوِيلُ', 'الْمُفْرَدُ'],
            hint: 'Beneficial/complete—so the listener does not wait for more.',
            explanation: 'Al-mufid means conveying a complete thought requiring no further completion.',
          },
          {
            id: 'ajur-1-q2',
            promptEn: 'Complete the three parts of Arabic speech:',
            arabicTemplate: 'وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ، وَ___، وَحَرْفٌ جَاءَ لِمَعْنًى.',
            englishTemplate: 'Its parts are three: noun, ___, and meaningful particle.',
            correctOption: 'فِعْلٌ',
            options: ['فِعْلٌ', 'خَبَرٌ', 'جُمْلَةٌ', 'نَعْتٌ'],
            hint: 'Indicates an action linked to time.',
            explanation: 'Fi‘l (verb) is the second of the three exhaustive word classes.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Three Parts of Speech',
          instruction: 'Select them in the exact order memorized by students of Ibn Ajurrum.',
          items: [
            { id: 'aj1', arabic: 'اسْمٌ', english: 'Noun (ism)' },
            { id: 'aj2', arabic: 'فِعْلٌ', english: 'Verb (fi‘l)' },
            { id: 'aj3', arabic: 'حَرْفٌ جَاءَ لِمَعْنًى', english: 'Particle conveying meaning (harf)' },
          ],
        },
      },
      {
        id: 'ajur-2',
        number: 2,
        title: 'Signs of the Noun (al-Ism)',
        arabicTitle: 'عَلَامَاتُ الاِسْمِ',
        summary: 'How to recognize any Arabic noun immediately through genitive case, tanwin, definite article alif-lam, or prepositions.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'فَالِاسْمُ يُعْرَفُ بِالْخَفْضِ، وَالتَّنْوِينِ، وَدُخُولِ الأَلِفِ وَاللَّامِ، وَحُرُوفِ الْخَفْضِ؛ وَهِيَ: مِنْ، وَإِلَى، وَعَنْ، وَعَلَى، وَفِي، وَرُبَّ، وَالْبَاءُ، وَالْكَافُ، وَاللَّامُ.',
        transliteration:
          "Fal-ismu yu'rafu bil-khafd, wat-tanwin, wa dukhulil-alifi wal-lam, wa hurufil-khafd; wa hiya: min, wa ila, wa 'an, wa 'ala, wa fi, wa rubba, wal-ba', wal-kaf, wal-lam.",
        englishTranslation:
          'The noun is recognized by the genitive ending (khafd), nunation (tanwin), the entry of alif-lam (al-), and the particles of khafd—among them: min (from), ila (to), ‘an (about), ‘ala (upon), fi (in), rubba (many a), ba’ (with), kaf (like), and lam (for).',
        keyPoints: [
          'Kufan grammarians (like Ibn Ajurrum) use the term al-khafd for what Basran grammarians call al-jarr.',
          'Recognizing nouns reliably lets you spot subjects and objects in unvowelled texts.',
        ],
        clozeQuestions: [
          {
            id: 'ajur-2-q1',
            promptEn: 'Which marker refers to the doubled vowel ending (-un, -an, -in) on nouns?',
            arabicTemplate: 'فَالِاسْمُ يُعْرَفُ بِالْخَفْضِ، وَ___، وَدُخُولِ الأَلِفِ وَاللَّامِ.',
            englishTemplate: 'The noun is known by khafd, ___, and the entry of alif-lam.',
            correctOption: 'التَّنْوِينِ',
            options: ['التَّنْوِينِ', 'الْجَزْمِ', 'السُّكُونِ', 'الْفَتْحِ'],
            hint: 'Sounds like a trailing "n" vowel.',
            explanation: 'Al-tanwin is one of the fastest visual signs that a word is a noun.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Four Signs of a Noun',
          instruction: 'Select the markers in the classic order stated in Al-Ajurrumiyyah.',
          items: [
            { id: 'is1', arabic: 'الْخَفْضُ', english: 'Genitive ending (khafd)' },
            { id: 'is2', arabic: 'التَّنْوِينُ', english: 'Nunation (tanwin)' },
            { id: 'is3', arabic: 'دُخُولُ الأَلِفِ وَاللَّامِ', english: 'Definite article (al-)' },
            { id: 'is4', arabic: 'حُرُوفُ الْخَفْضِ', english: 'Particles of khafd' },
          ],
        },
      },
      {
        id: 'ajur-3',
        number: 3,
        title: 'Inflection (al-I’rab) & Its Four Types',
        arabicTitle: 'الإِعْرَابُ وَأَقْسَامُهُ',
        summary: 'Defining grammatical inflection and distinguishing raf‘, nasb, khafd, and jazm.',
        estimatedMinutes: 5,
        xpReward: 45,
        arabicText:
          'الإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ الدَّاخِلَةِ عَلَيْهَا لَفْظًا أَوْ تَقْدِيرًا. وَأَقْسَامُهُ أَرْبَعَةٌ: رَفْعٌ، وَنَصْبٌ، وَخَفْضٌ، وَجَزْمٌ.',
        transliteration:
          "Al-i'rabu huwa taghyiru awakhiril-kalimi li-khtilafil-'awamilid-dakhilati 'alayha lafzan aw taqdira. Wa aqsamuhu arba'ah: raf'un, wa nasbun, wa khafdun, wa jazm.",
        englishTranslation:
          'Inflection (al-i‘rab) is the change in the endings of words due to the differing governing agents entering upon them, either explicitly or implicitly. Its types are four: raf‘ (nominative), nasb (accusative), khafd (genitive), and jazm (jussive).',
        keyPoints: [
          'Nouns accept raf‘, nasb, and khafd—never jazm.',
          'Verbs accept raf‘, nasb, and jazm—never khafd.',
        ],
        clozeQuestions: [
          {
            id: 'ajur-3-q1',
            promptEn: 'Which grammatical state belongs exclusively to verbs (never nouns)?',
            arabicTemplate: 'وَأَقْسَامُهُ أَرْبَعَةٌ: رَفْعٌ، وَنَصْبٌ، وَخَفْضٌ، وَ___.',
            englishTemplate: 'Its types are four: raf‘, nasb, khafd, and ___.',
            correctOption: 'جَزْمٌ',
            options: ['جَزْمٌ', 'تَنْوِينٌ', 'نَدَاءٌ', 'صِفَةٌ'],
            hint: 'Marked typically by a sukun on the verb.',
            explanation: 'Jazm applies exclusively to present-tense verbs; khafd applies exclusively to nouns.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Four Types of I’rab',
          instruction: 'Place them in the standard sequence memorized from the matn.',
          items: [
            { id: 'ir1', arabic: 'رَفْعٌ', english: 'Raf‘ (Nominative)' },
            { id: 'ir2', arabic: 'نَصْبٌ', english: 'Nasb (Accusative)' },
            { id: 'ir3', arabic: 'خَفْضٌ', english: 'Khafd (Genitive)' },
            { id: 'ir4', arabic: 'جَزْمٌ', english: 'Jazm (Jussive)' },
          ],
        },
      },
    ],
  },
];
