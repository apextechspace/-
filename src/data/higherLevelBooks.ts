import { MatnBook } from '../types';

/** Expanded classical curriculum spanning Mustawa Levels 2 through 5 */
export const HIGHER_LEVEL_BOOKS: MatnBook[] = [
  {
    id: 'hilyat-talib-al-ilm',
    title: 'Hilyat Talib al-Ilm',
    arabicTitle: 'حِليَةُ طَالِبِ العِلمِ',
    author: 'Shaykh Bakr Abu Zayd',
    authorArabic: 'الشيخ بكر أبو زيد',
    scholarId: 'bakr-abu-zayd',
    discipline: 'Adab',
    mustawa: 2,
    level: 'Foundational',
    description:
      'A cherished guide on the inner and outer manners of the student of knowledge—sincerity, humility, patience, and reverence for teachers.',
    motif: 'arch',
    stages: [
      {
        id: 'hilya-1',
        number: 1,
        title: 'Knowledge Is Worship',
        arabicTitle: 'العِلمُ عِبَادَةٌ',
        summary: 'Purifying intention is the foremost adornment of every seeker of sacred knowledge.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'أَصْلُ الأُصُولِ فِي هَذِهِ الْحِلْيَةِ، وَفِي كُلِّ أَمْرٍ مَطْلُوبٍ، أَنْ تَعْلَمَ أَنَّ الْعِلْمَ عِبَادَةٌ. قَالَ بَعْضُ الْعُلَمَاءِ: الْعِلْمُ صَلَاةُ السِّرِّ، وَعِبَادَةُ الْقَلْبِ. وَعَلَيْهِ، فَإِنَّ شَرْطَ الْعِبَادَةِ: إِخْلَاصُ النِّيَّةِ لِلَّهِ سُبْحَانَهُ وَتَعَالَى.',
        transliteration:
          "Aslul-usuli fi hadhihil-hilyah, wa fi kulli amrin matlub, an ta'lama annal-'ilma 'ibadah. Qala ba'dul-'ulama': al-'ilmu salatus-sirr, wa 'ibadatul-qalb. Wa 'alayh, fa inna shartal-'ibadah: ikhlasun-niyyati lillahi subhanahu wa ta'ala.",
        englishTranslation:
          'The foundation of all foundations in this adornment—and in every sought matter—is to know that knowledge is worship. Some scholars said: “Knowledge is the hidden prayer and the worship of the heart.” Accordingly, the condition of worship is purifying one’s intention sincerely for Allah.',
        evidenceRef: 'Surah al-Bayyinah (98:5)',
        evidenceArabic: '﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾',
        evidenceTranslation: 'And they were not commanded except to worship Allah, being sincere to Him in religion.',
        keyPoints: [
          'Without sincerity, seeking knowledge loses its spiritual fruit and becomes a worldly display.',
          'Guard your memorization from showing off, arguing for victory, or seeking praise.',
        ],
        clozeQuestions: [
          {
            id: 'hilya-1-q1',
            promptEn: 'What does Shaykh Bakr Abu Zayd establish as the foundation of seeking knowledge?',
            arabicTemplate: 'أَنْ تَعْلَمَ أَنَّ الْعِلْمَ ___.',
            englishTemplate: 'To know that knowledge is ___.',
            correctOption: 'عِبَادَةٌ',
            options: ['عِبَادَةٌ', 'تِجَارَةٌ', 'عَادَةٌ', 'حِرْفَةٌ'],
            hint: 'An act performed solely for Allah.',
            explanation: '‘Ibadah (worship) means every step of learning must begin with sincere intention.',
          },
          {
            id: 'hilya-1-q2',
            promptEn: 'What is the essential condition for worship to be accepted?',
            arabicTemplate: 'فَإِنَّ شَرْطَ الْعِبَادَةِ: ___ لِلَّهِ سُبْحَانَهُ وَتَعَالَى.',
            englishTemplate: 'The condition of worship is ___ for Allah.',
            correctOption: 'إِخْلَاصُ النِّيَّةِ',
            options: ['إِخْلَاصُ النِّيَّةِ', 'كَثْرَةُ الْكُتُبِ', 'سُرْعَةُ الْقِرَاءَةِ', 'عُلُوُّ الصَّوْتِ'],
            hint: 'Sincerity of the heart.',
            explanation: 'Ikhlas al-niyyah (sincerity of intention) keeps learning rooted in humility.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Opening Principles of Hilyah',
          instruction: 'Arrange the progression from defining knowledge to purifying intention.',
          items: [
            { id: 'hy1', arabic: 'الْعِلْمُ عِبَادَةٌ', english: 'Knowledge is worship' },
            { id: 'hy2', arabic: 'صَلَاةُ السِّرِّ وَعِبَادَةُ الْقَلْبِ', english: 'Hidden prayer & worship of the heart' },
            { id: 'hy3', arabic: 'شَرْطُهَا إِخْلَاصُ النِّيَّةِ لِلَّهِ', english: 'Requires pure intention for Allah' },
          ],
        },
      },
      {
        id: 'hilya-2',
        number: 2,
        title: 'Follow the Path of Gradual Learning',
        arabicTitle: 'التَّدَرُّجُ فِي طَلَبِ العِلمِ',
        summary: 'True scholarship is built systematically: memorize short foundational primers before branching into larger books.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'مَنْ رَامَ الْعِلْمَ جُمْلَةً ذَهَبَ عَنْهُ جُمْلَةً. وَقِيلَ: ازْدِحَامُ الْعِلْمِ فِي السَّمْعِ مَضَلَّةُ الْفَهْمِ. فَلَا بُدَّ مِنَ التَّأْصِيلِ وَالتَّأْسِيسِ لِكُلِّ فَنٍّ تَطْلُبُهُ، بِضَبْطِ أَصْلِهِ وَمُخْتَصَرِهِ عَلَى شَيْخٍ مُتْقِنٍ.',
        transliteration:
          "Man ramal-'ilma jumlatan dhahaba 'anhu jumlah. Wa qila: izdihamul-'ilmi fis-sam'i madallatul-fahm. Fa la budda minat-ta'sili wat-ta'sisi li-kulli fannin tatlubuh, bi-dabti aslihi wa mukhtasarihi 'ala shaykhin mutqin.",
        englishTranslation:
          'Whoever seeks to grasp all knowledge at once loses it all at once. It is said: “Crowding too much knowledge into the ears misleads comprehension.” Therefore, you must ground yourself in each discipline by mastering its concise primer under a proficient teacher.',
        keyPoints: [
          'This exact principle explains why Al-Mutun follows Mustawa Level 1 through Level 5.',
          'Mastering one small text firmly outperforms skimming ten large volumes.',
        ],
        clozeQuestions: [
          {
            id: 'hilya-2-q1',
            promptEn: 'What happens to one who tries to seize all knowledge in one rush?',
            arabicTemplate: 'مَنْ رَامَ الْعِلْمَ جُمْلَةً ___ عَنْهُ جُمْلَةً.',
            englishTemplate: 'Whoever seeks knowledge all at once ___ it all at once.',
            correctOption: 'ذَهَبَ',
            options: ['ذَهَبَ', 'بَقِيَ', 'زَادَ', 'نَمَا'],
            hint: 'It leaves or departs.',
            explanation: 'Dhahaba means "departs"—gradual mastery prevents burnout and forgetting.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Method of Sound Learning',
          instruction: 'Select the steps of building firm knowledge in sequence.',
          items: [
            { id: 'td1', arabic: 'تَرْكُ اسْتِعْجَالِ الْعِلْمِ جُمْلَةً', english: 'Avoid rushing everything at once' },
            { id: 'td2', arabic: 'ضَبْطُ الأَصْلِ وَالْمُخْتَصَرِ', english: 'Master the short foundational primer' },
            { id: 'td3', arabic: 'التَّلَقِّي عَلَى شَيْخٍ مُتْقِنٍ', english: 'Study under a qualified teacher' },
          ],
        },
      },
      {
        id: 'hilya-3',
        number: 3,
        title: 'Manners With the Teacher & Companions',
        arabicTitle: 'أَدَبُ الطَّالِبِ مَعَ شَيخِهِ',
        summary: 'Preserving humility, calm questioning, and gratitude toward those who teach you.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'إِنَّ مِنْ أَدَبِ الطَّالِبِ حُسْنَ الإِصْغَاءِ، وَخَفْضَ الصَّوْتِ، وَحِفْظَ الْهَيْبَةِ فِي مَجْلِسِ الْعِلْمِ. فَتَقَيَّدْ بِالأَدَبِ فِي الْقَوْلِ وَالْفِعْلِ، فَإِنَّ الأَدَبَ عُنْوَانُ الْفَلَاحِ، وَمِنْ قِلَّةِ الأَدَبِ حِرْمَانُ الْعِلْمِ.',
        transliteration:
          "Inna min adabit-talibi husnal-isgha', wa khafdas-sawt, wa hifzal-haybati fi majlisil-'ilm. Fa taqayyad bil-adabi fil-qawli wal-fi'l, fa innal-adaba 'unwanul-falah, wa min qillatil-adabi hirmanul-'ilm.",
        englishTranslation:
          'Among the manners of the student are attentive listening, lowering one’s voice, and preserving dignity in the gathering of knowledge. Hold fast to good conduct in speech and action; for etiquette is the mark of success, and lacking it leads to deprivation of knowledge.',
        keyPoints: [
          'Good character opens doors of understanding that sharpness of intellect alone cannot reach.',
          'Listen attentively before asking, and take notes carefully during lessons.',
        ],
        clozeQuestions: [
          {
            id: 'hilya-3-q1',
            promptEn: 'What does Shaykh Bakr call good etiquette (al-adab)?',
            arabicTemplate: 'فَإِنَّ الأَدَبَ ___ الْفَلَاحِ.',
            englishTemplate: 'For etiquette is the ___ of success.',
            correctOption: 'عُنْوَانُ',
            options: ['عُنْوَانُ', 'ضِدُّ', 'نِهَايَةُ', 'شَكُّ'],
            hint: 'Same classical word used in Al-Qawa’id al-Arba’: "hallmark/banner."',
            explanation: '‘Unwan al-falah means the hallmark and clear sign of lasting success.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Gathering Etiquettes',
          instruction: 'Arrange the three manners of the study circle.',
          items: [
            { id: 'ad1', arabic: 'حُسْنُ الإِصْغَاءِ', english: 'Attentive listening' },
            { id: 'ad2', arabic: 'خَفْضُ الصَّوْتِ', english: 'Lowering one’s voice' },
            { id: 'ad3', arabic: 'حِفْظُ الْهَيْبَةِ فِي الْمَجْلِسِ', english: 'Preserving dignity in the lesson' },
          ],
        },
      },
    ],
  },
  {
    id: 'kitab-al-tawhid',
    title: 'Kitab al-Tawhid',
    arabicTitle: 'كِتَابُ التَّوحِيدِ',
    author: 'Shaykh Muhammad ibn Abd al-Wahhab',
    authorArabic: 'محمد بن عبد الوهاب',
    scholarId: 'ibn-abd-al-wahhab',
    discipline: 'Aqidah',
    mustawa: 2,
    level: 'Intermediate',
    description:
      'The renowned compilation of Qur’anic verses and prophetic narrations establishing the right of Allah over His servants.',
    motif: 'star',
    stages: [
      {
        id: 'tawhid-1',
        number: 1,
        title: 'Chapter 1: The Purpose & Right of Allah',
        arabicTitle: 'بَابُ كِتَابِ التَّوحِيدِ',
        summary: 'Opening verse and the prophetic narration of Mu’adh ibn Jabal defining Allah’s right upon His servants.',
        estimatedMinutes: 5,
        xpReward: 50,
        arabicText:
          'عَنْ مُعَاذِ بْنِ جَبَلٍ قَالَ: قَالَ النَّبِيُّ ﷺ: «يَا مُعَاذُ، أَتَدْرِي مَا حَقُّ اللَّهِ عَلَى الْعِبَادِ، وَمَا حَقُّ الْعِبَادِ عَلَى اللَّهِ؟» قُلْتُ: اللَّهُ وَرَسُولُهُ أَعْلَمُ. قَالَ: «فَإِنَّ حَقَّ اللَّهِ عَلَى الْعِبَادِ أَنْ يَعْبُدُوهُ وَلَا يُشْرِكُوا بِهِ شَيْئًا، وَحَقَّ الْعِبَادِ عَلَى اللَّهِ أَنْ لَا يُعَذِّبَ مَنْ لَا يُشْرِكُ بِهِ شَيْئًا».',
        transliteration:
          "An Mu'adh ibn Jabal qal: qalan-nabiyyu ﷺ: \"Ya Mu'adh, atadri ma haqqullahi 'alal-'ibad, wa ma haqqul-'ibadi 'alallah?\" Qultu: Allahu wa rasuluhu a'lam. Qal: \"Fa inna haqqallahi 'alal-'ibadi an ya'buduhu wa la yushriku bihi shay'a, wa haqqal-'ibadi 'alallahi an la yu'adhdhiba man la yushriku bihi shay'a.\"",
        englishTranslation:
          'On the authority of Mu’adh ibn Jabal: The Prophet ﷺ asked, “O Mu’adh, do you know Allah’s right over His servants, and the servants’ right over Allah?” I replied, “Allah and His Messenger know best.” He said, “Allah’s right over His servants is that they worship Him and associate nothing with Him; and their right over Him is that He will not punish whoever associates nothing with Him.”',
        evidenceRef: 'Sahih al-Bukhari (2856) · Sahih Muslim (30)',
        keyPoints: [
          'This narration sums up the entire objective of Kitab al-Tawhid.',
          'The student’s humble response “Allah and His Messenger know best” models scholarly adab.',
        ],
        clozeQuestions: [
          {
            id: 'taw-1-q1',
            promptEn: 'What is Allah’s right over His servants?',
            arabicTemplate: 'أَنْ يَعْبُدُوهُ وَلَا ___ بِهِ شَيْئًا.',
            englishTemplate: 'That they worship Him and do not ___ anything with Him.',
            correctOption: 'يُشْرِكُوا',
            options: ['يُشْرِكُوا', 'يُخْبِرُوا', 'يَسْأَلُوا', 'يَذْكُرُوا'],
            hint: 'Associate partners in worship.',
            explanation: 'La yushriku bihi shay’a excludes every form of shirk, major and minor.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Dialogue with Mu’adh',
          instruction: 'Place the exchange in its authentic sequence.',
          items: [
            { id: 'kt1', arabic: 'أَتَدْرِي مَا حَقُّ اللَّهِ عَلَى الْعِبَادِ؟', english: 'Do you know Allah’s right over servants?' },
            { id: 'kt2', arabic: 'اللَّهُ وَرَسُولُهُ أَعْلَمُ', english: 'Allah and His Messenger know best' },
            { id: 'kt3', arabic: 'أَنْ يَعْبُدُوهُ وَلَا يُشْرِكُوا بِهِ شَيْئًا', english: 'Worship Him alone without partners' },
          ],
        },
      },
      {
        id: 'tawhid-2',
        number: 2,
        title: 'Chapter 2: The Virtue of Tawhid',
        arabicTitle: 'فَضلُ التَّوحِيدِ وَمَا يُكَفِّرُ مِنَ الذُّنُوبِ',
        summary: 'How sincere monotheism expiates sins and grants ultimate peace and guidance.',
        estimatedMinutes: 4,
        xpReward: 45,
        arabicText:
          'قَوْلُ اللَّهِ تَعَالَى: ﴿الَّذِينَ آمَنُوا وَلَمْ يَلْبِسُوا إِيمَانَهُم بِظُلْمٍ أُولَئِكَ لَهُمُ الأَمْنُ وَهُم مُّهْتَدُونَ﴾. وَقَالَ ﷺ: «مَنْ شَهِدَ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، أَدْخَلَهُ اللَّهُ الْجَنَّةَ عَلَى مَا كَانَ مِنَ الْعَمَلِ».',
        transliteration:
          "Qawlullahi ta'ala: \"Alladhina amanu wa lam yalbisu imanahum bi-zulmin ula'ika lahumul-amnu wa hum muhtadun.\" Wa qala ﷺ: \"Man shahida an la ilaha illallahu wahdahu la sharika lahu, adkhalahul-lahul-jannata 'ala ma kana minal-'amal.\"",
        englishTranslation:
          'Allah says: “Those who believe and do not mix their faith with injustice (shirk)—they will have security, and they are rightly guided.” And the Prophet ﷺ said: “Whoever testifies that there is no deity worthy of worship except Allah alone without partner, Allah will admit him to Paradise according to his deeds.”',
        evidenceRef: 'Surah al-An’am (6:82) · Sahih al-Bukhari (3435)',
        keyPoints: [
          'The Prophet ﷺ explained that “injustice” (zulm) in Surah al-An’am 6:82 refers specifically to shirk.',
        ],
        clozeQuestions: [
          {
            id: 'taw-2-q1',
            promptEn: 'What are the two promises for those who preserve faith free from shirk?',
            arabicTemplate: 'أُولَئِكَ لَهُمُ ___ وَهُم مُّهْتَدُونَ.',
            englishTemplate: 'For them is ___ and they are rightly guided.',
            correctOption: 'الأَمْنُ',
            options: ['الأَمْنُ', 'الْغِنَى', 'الْمُلْكُ', 'السَّفَرُ'],
            hint: 'Security and true safety in this life and the next.',
            explanation: 'Al-amn (security) and guidance belong completely to people of pure tawhid.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Promise of Surah al-An’am',
          instruction: 'Arrange the verse clauses sequentially.',
          items: [
            { id: 'kt2-1', arabic: 'الَّذِينَ آمَنُوا', english: 'Those who believed' },
            { id: 'kt2-2', arabic: 'وَلَمْ يَلْبِسُوا إِيمَانَهُم بِظُلْمٍ', english: 'And did not mix faith with shirk' },
            { id: 'kt2-3', arabic: 'لَهُمُ الأَمْنُ وَهُم مُّهْتَدُونَ', english: 'Have security and guidance' },
          ],
        },
      },
    ],
  },
  {
    id: 'bayquniyyah',
    title: 'Al-Manzumah al-Bayquniyyah',
    arabicTitle: 'المَنظُومَةُ البَيقُونِيَّةُ',
    author: 'Imam Umar al-Bayquni',
    authorArabic: 'الإمام عمر البيقوني',
    scholarId: 'al-bayquni',
    discipline: 'Hadith',
    mustawa: 3,
    level: 'Intermediate',
    description:
      'The classic 34-line poem introducing essential Hadith classification terms: Sahih, Hasan, Da’if, Mutawatir, and chain analysis.',
    motif: 'lattice',
    stages: [
      {
        id: 'bayq-1',
        number: 1,
        title: 'Opening & Definition of Sahih',
        arabicTitle: 'تَعرِيفُ الحَدِيثِ الصَّحِيحِ',
        summary: 'The five conditions of an authentic (sahih) prophetic narration.',
        estimatedMinutes: 5,
        xpReward: 45,
        arabicText:
          'أَبْدَأُ بِالْحَمْدِ مُصَلِّيًا عَلَى ... مُحَمَّدٍ خَيْرِ نَبِيٍّ أُرْسِلَا. أَوَّلُهَا الصَّحِيحُ وَهُوَ مَا اتَّصَلْ ... إِسْنَادُهُ وَلَمْ يُشَذَّ أَوْ يُعَلّ. يَرْوِيهِ عَدْلٌ ضَابِطٌ عَنْ مِثْلِهِ ... مُعْتَمَدٌ فِي ضَبْطِهِ وَنَقْلِهِ.',
        transliteration:
          "Abda'u bil-hamdi musalliyan 'ala Muhammadin khayri nabiyyin ursila. Awwaluhas-sahihu wa huwa mattasal isnaduhu wa lam yushadhdha aw yu'all. Yarwihi 'adlun dabitun 'an mithlihi, mu'tamadun fi dabtihi wa naqlih.",
        englishTranslation:
          'I begin with praise and sending blessings upon Muhammad, the best prophet ever sent. First of the types is the Sahih (authentic): that whose chain is connected, without irregularity (shudhudh) or hidden defect (‘illah); narrated by an upright, precise narrator from one like him, relied upon in precision and transmission.',
        keyPoints: [
          'Five conditions make a hadith Sahih: connected chain, uprightness (‘adalah), precision (dabt), no shudhudh, and no hidden defect (‘illah).',
        ],
        clozeQuestions: [
          {
            id: 'bayq-1-q1',
            promptEn: 'Which quality describes a narrator’s accuracy in preserving the narration?',
            arabicTemplate: 'يَرْوِيهِ عَدْلٌ ___ عَنْ مِثْلِهِ.',
            englishTemplate: 'Narrated by an upright and ___ narrator from one like him.',
            correctOption: 'ضَابِطٌ',
            options: ['ضَابِطٌ', 'غَافِلٌ', 'كَثِيرٌ', 'مَشْهُورٌ'],
            hint: 'Precise in memory or written preservation.',
            explanation: 'Dabit means reliable and accurate in retaining what was heard.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Five Conditions of Sahih',
          instruction: 'Place the authenticity criteria in classical order.',
          items: [
            { id: 'by1', arabic: 'اتِّصَالُ الإِسْنَادِ', english: 'Connected chain' },
            { id: 'by2', arabic: 'عَدَالَةُ الرَّاوِي', english: 'Upright character (‘adalah)' },
            { id: 'by3', arabic: 'ضَبْطُ الرَّاوِي', english: 'Precision (dabt)' },
            { id: 'by4', arabic: 'انْتِفَاءُ الشُّذُوذِ وَالْعِلَّةِ', english: 'No irregularity or hidden defect' },
          ],
        },
      },
      {
        id: 'bayq-2',
        number: 2,
        title: 'Hasan & Da’if Narrations',
        arabicTitle: 'الحَسَنُ وَالضَّعِيفُ',
        summary: 'Distinguishing sound (hasan) narrations from weak (da’if) ones in classical Hadith terminology.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'وَالْحَسَنُ الْمَعْرُوفُ طُرْقًا وَغَدَتْ ... رِجَالُهُ لَا كَالصَّحِيحِ اشْتَهَرَتْ. وَكُلُّ مَا عَنْ رُتْبَةِ الْحُسْنِ قَصَرْ ... فَهُوَ الضَّعِيفُ وَهُوَ أَقْسَامٌ كُثُرْ.',
        transliteration:
          "Wal-hasanul-ma'rufu turqan wa ghadat rijaluhu la kas-sahihishtaharat. Wa kullu ma 'an rutbatil-husni qasar, fa huwad-da'ifu wa huwa aqsamun kuthur.",
        englishTranslation:
          'The Hasan (good) is that whose transmission routes are known, though its narrators are slightly lower in precision rank than the Sahih. And anything falling short of the rank of Hasan is Da’if (weak), which itself has many sub-types.',
        keyPoints: [
          'Sahih and Hasan are both accepted (maqbul) as legal evidence.',
          'Da’if narrations fall short of one or more conditions of acceptance.',
        ],
        clozeQuestions: [
          {
            id: 'bayq-2-q1',
            promptEn: 'Any narration falling below the rank of Hasan is classified as:',
            arabicTemplate: 'وَكُلُّ مَا عَنْ رُتْبَةِ الْحُسْنِ قَصَرْ، فَهُوَ ___.',
            englishTemplate: 'Everything falling short of Hasan is ___.',
            correctOption: 'الضَّعِيفُ',
            options: ['الضَّعِيفُ', 'الصَّحِيحُ', 'الْمُتَوَاتِرُ', 'الْقُدْسِيُّ'],
            hint: 'Opposite of strong/accepted.',
            explanation: 'Al-da‘if denotes any narration missing a necessary condition of acceptance.',
          },
        ],
        sequenceChallenge: {
          title: 'Rank the Three Primary Classifications',
          instruction: 'Order them from highest authenticity to lowest.',
          items: [
            { id: 'rk1', arabic: 'الصَّحِيحُ', english: 'Sahih (Authentic)' },
            { id: 'rk2', arabic: 'الْحَسَنُ', english: 'Hasan (Good / Sound)' },
            { id: 'rk3', arabic: 'الضَّعِيفُ', english: 'Da’if (Weak)' },
          ],
        },
      },
    ],
  },
  {
    id: 'qatr-al-nada',
    title: 'Qatr al-Nada',
    arabicTitle: 'قَطرُ النَّدَى وَبَلُّ الصَّدَى',
    author: 'Imam Ibn Hisham al-Ansari',
    authorArabic: 'ابن هشام الأنصاري',
    scholarId: 'ibn-hisham',
    discipline: 'Grammar',
    mustawa: 4,
    level: 'Intermediate',
    description:
      'The bridge between Al-Ajurrumiyyah and advanced Arabic syntax, known for razor-sharp definitions and Qur’anic examples.',
    motif: 'arch',
    stages: [
      {
        id: 'qatr-1',
        number: 1,
        title: 'The Word (al-Kalimah) & Its Definition',
        arabicTitle: 'الكَلِمَةُ وَأَنوَاعُهَا',
        summary: 'Refining the definition of a single Arabic word and why al-qawl is broader than al-kalam.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'الْكَلِمَةُ قَوْلٌ مُفْرَدٌ. وَهِيَ اسْمٌ وَفِعْلٌ وَحَرْفٌ. فَأَمَّا الاِسْمُ فَيُعْرَفُ بِأَلْ كَالرَّجُلِ، وَالتَّنْوِينِ كَرَجُلٍ، وَالْحَدِيثِ عَنْهُ كَتَاءِ ضَرَبْتُ.',
        transliteration:
          "Al-kalimatu qawlun mufrad. Wa hiya ismun wa fi'lun wa harf. Fa ammal-ismu fa yu'rafu bi 'al' kar-rajul, wat-tanwini ka rajul, wal-hadithi 'anhu ka ta'i darabtu.",
        englishTranslation:
          'The word (al-kalimah) is a single utterance. It is a noun, verb, or particle. The noun is recognized by “al” (like al-rajul), by tanwin (like rajulun), and by being spoken about (al-hadith ‘anhu / predication, like the “tu” in darabtu).',
        keyPoints: [
          'Predication (al-isnad / speaking about it) is the strongest proof that even a pronoun like “tu” is a noun.',
        ],
        clozeQuestions: [
          {
            id: 'qatr-1-q1',
            promptEn: 'How does Ibn Hisham define a single Arabic word (al-kalimah)?',
            arabicTemplate: 'الْكَلِمَةُ قَوْلٌ ___.',
            englishTemplate: 'The word is a ___ utterance.',
            correctOption: 'مُفْرَدٌ',
            options: ['مُفْرَدٌ', 'مُرَكَّبٌ', 'مَنْفِيٌّ', 'طَوِيلٌ'],
            hint: 'Singular / non-compound.',
            explanation: 'Qawlun mufrad means a single meaningful word, distinct from compound speech (kalam).',
          },
        ],
        sequenceChallenge: {
          title: 'Order Ibn Hisham’s Signs of a Noun',
          instruction: 'Place the three signs from Qatr al-Nada in sequence.',
          items: [
            { id: 'qn1', arabic: 'دُخُولُ «أَلْ» كَالرَّجُلِ', english: 'Entry of “al-”' },
            { id: 'qn2', arabic: 'التَّنْوِينُ كَرَجُلٍ', english: 'Tanwin' },
            { id: 'qn3', arabic: 'الْحَدِيثُ عَنْهُ كَتَاءِ ضَرَبْتُ', english: 'Being spoken about (predication)' },
          ],
        },
      },
      {
        id: 'qatr-2',
        number: 2,
        title: 'Subject & Predicate (Mubtada’ & Khabar)',
        arabicTitle: 'المُبتَدَأُ وَالخَبَرُ',
        summary: 'The two pillars of the nominal sentence (al-jumlah al-ismiyyah).',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'الْمُبْتَدَأُ وَالْخَبَرُ مَرْفُوعَانِ، كَاللَّهُ رَبُّنَا، وَمُحَمَّدٌ نَبِيُّنَا. وَالْمُبْتَدَأُ اسْمٌ مُجَرَّدٌ عَنِ الْعَوَامِلِ اللَّفْظِيَّةِ لِلإِسْنَادِ.',
        transliteration:
          "Al-mubtada'u wal-khabaru marfu'an, kallahu rabbuna, wa Muhammadun nabiyyuna. Wal-mubtada'u ismun mujarradun 'anil-'awamilil-lafziyyati lil-isnad.",
        englishTranslation:
          'The subject (mubtada’) and predicate (khabar) are both in the nominative case (raf‘), as in “Allahu rabbuna” (Allah is our Lord) and “Muhammadun nabiyyuna” (Muhammad is our Prophet).',
        keyPoints: [
          'Every clear nominal sentence rests on two nominative pillars: what you start with (mubtada’) and what completes the meaning (khabar).',
        ],
        clozeQuestions: [
          {
            id: 'qatr-2-q1',
            promptEn: 'What grammatical case do both the mubtada’ and khabar take?',
            arabicTemplate: 'الْمُبْتَدَأُ وَالْخَبَرُ ___.',
            englishTemplate: 'Both the subject and predicate are ___.',
            correctOption: 'مَرْفُوعَانِ',
            options: ['مَرْفُوعَانِ', 'مَنْصُوبَانِ', 'مَجْزُومَانِ', 'مَجْرُورَانِ'],
            hint: 'Nominative case (raf‘).',
            explanation: 'Marfu‘an means both take the nominative case.',
          },
        ],
        sequenceChallenge: {
          title: 'Build the Nominal Sentence',
          instruction: 'Order the components of a complete nominal statement.',
          items: [
            { id: 'mb1', arabic: 'الْمُبْتَدَأُ (اسْمٌ مَرْفُوعٌ)', english: 'Subject (mubtada’)' },
            { id: 'mb2', arabic: 'الْخَبَرُ (يُتِمُّ الْفَائِدَةَ)', english: 'Predicate (khabar)' },
            { id: 'mb3', arabic: 'جُمْلَةٌ اسْمِيَّةٌ مُفِيدَةٌ', english: 'Complete nominal sentence' },
          ],
        },
      },
    ],
  },
  {
    id: 'wasitiyyah',
    title: 'Al-Aqidah al-Wasitiyyah',
    arabicTitle: 'العَقِيدَةُ الوَاسِطِيَّةُ',
    author: 'Shaykh al-Islam Ibn Taymiyyah',
    authorArabic: 'شيخ الإسلام ابن تيمية',
    scholarId: 'ibn-taymiyyah',
    discipline: 'Aqidah',
    mustawa: 3,
    level: 'Intermediate',
    description:
      'The classic balanced exposition of Sunni creed on Allah’s Names and Attributes—affirming what He affirmed without distortion, denial, or likeness.',
    motif: 'star',
    stages: [
      {
        id: 'was-1',
        number: 1,
        title: 'The Guiding Principle of Names & Attributes',
        arabicTitle: 'قَاعِدَةُ الأَسمَاءِ وَالصِّفَاتِ',
        summary: 'Affirming revealed Attributes of Allah cleanly without tahrif, ta‘til, takyif, or tamthil.',
        estimatedMinutes: 5,
        xpReward: 50,
        arabicText:
          'مِنَ الإِيمَانِ بِاللَّهِ: الإِيمَانُ بِمَا وَصَفَ بِهِ نَفْسَهُ فِي كِتَابِهِ، وَبِمَا وَصَفَهُ بِهِ رَسُولُهُ مُحَمَّدٌ ﷺ؛ مِنْ غَيْرِ تَحْرِيفٍ وَلَا تَعْطِيلٍ، وَمِنْ غَيْرِ تَكْيِيفٍ وَلَا تَمْثِيلٍ.',
        transliteration:
          "Minal-imani billah: al-imanu bima wasafa bihi nafsahu fi kitabih, wa bima wasafahu bihi rasuluhu Muhammadun ﷺ; min ghayri tahrifin wa la ta'til, wa min ghayri takyifin wa la tamthil.",
        englishTranslation:
          'Part of faith in Allah is believing in what He has described Himself with in His Book, and what His Messenger Muhammad ﷺ has described Him with—without distortion (tahrif), without denial (ta‘til), without asking how (takyif), and without likening Him to creation (tamthil).',
        evidenceRef: 'Surah al-Shura (42:11)',
        evidenceArabic: '﴿لَيْسَ كَمِثْلِهِ شَيْءٌ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾',
        evidenceTranslation: 'There is nothing like unto Him, and He is the Hearing, the Seeing.',
        keyPoints: [
          'Surah al-Shura 42:11 simultaneously negates likeness (“nothing like unto Him”) and affirms Attributes (“Hearing, Seeing”).',
        ],
        clozeQuestions: [
          {
            id: 'was-1-q1',
            promptEn: 'Which term means likening Allah’s attributes to created beings?',
            arabicTemplate: 'وَمِنْ غَيْرِ تَكْيِيفٍ وَلَا ___.',
            englishTemplate: 'Without asking how and without ___.',
            correctOption: 'تَمْثِيلٍ',
            options: ['تَمْثِيلٍ', 'تَسْلِيمٍ', 'إِيمَانٍ', 'تَعْظِيمٍ'],
            hint: 'From the root mithl (likeness/resemblance).',
            explanation: 'Tamthil means equating the Creator’s perfection with created likeness.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Four Negations',
          instruction: 'Select the four safeguards in the exact sequence memorized in Al-Wasitiyyah.',
          items: [
            { id: 'ws1', arabic: 'مِنْ غَيْرِ تَحْرِيفٍ', english: 'Without distortion (tahrif)' },
            { id: 'ws2', arabic: 'وَلَا تَعْطِيلٍ', english: 'Without denial (ta‘til)' },
            { id: 'ws3', arabic: 'وَلَا تَكْيِيفٍ', english: 'Without asking how (takyif)' },
            { id: 'ws4', arabic: 'وَلَا تَمْثِيلٍ', english: 'Without likeness (tamthil)' },
          ],
        },
      },
    ],
  },
  {
    id: 'bulugh-al-maram',
    title: 'Bulugh al-Maram',
    arabicTitle: 'بُلُوغُ المَرَامِ',
    author: 'Al-Hafiz Ibn Hajar al-Asqalani',
    authorArabic: 'الحافظ ابن حجر العسقلاني',
    scholarId: 'ibn-hajar',
    discipline: 'Hadith',
    mustawa: 5,
    level: 'Intermediate',
    description:
      'Ibn Hajar’s premier anthology of legal evidence hadith, organized by chapters of jurisprudence beginning with Purification.',
    motif: 'lattice',
    stages: [
      {
        id: 'bulugh-1',
        number: 1,
        title: 'Book of Purification: Hadith of the Sea',
        arabicTitle: 'بَابُ المِيَاهِ: حَدِيثُ البَحرِ',
        summary: 'The foundational legal ruling on natural seawater for ablution and purification.',
        estimatedMinutes: 4,
        xpReward: 45,
        arabicText:
          'عَنْ أَبِي هُرَيْرَةَ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ فِي الْبَحْرِ: «هُوَ الطَّهُورُ مَاؤُهُ، الْحِلُّ مَيْتَتُهُ».',
        transliteration:
          "An Abi Hurayrata qal: qala rasulullahi ﷺ fil-bahr: \"Huwat-tahuru ma'uhu, al-hillu maytatuhu.\"",
        englishTranslation:
          'On the authority of Abu Hurayrah: The Messenger of Allah ﷺ said regarding the sea: “Its water is purifying, and its dead creatures (seafood) are lawful.”',
        evidenceRef: 'Al-Tirmidhi (69) · Abu Dawud (83) · Sahih',
        keyPoints: [
          'A concise answer carrying two immense rulings: purification and lawful sustenance.',
        ],
        clozeQuestions: [
          {
            id: 'bul-1-q1',
            promptEn: 'What ruling did the Prophet ﷺ give for seawater?',
            arabicTemplate: '«هُوَ ___ مَاؤُهُ، الْحِلُّ مَيْتَتُهُ».',
            englishTemplate: '“Its water is ___, and its dead creatures are lawful.”',
            correctOption: 'الطَّهُورُ',
            options: ['الطَّهُورُ', 'الْمَكْرُوهُ', 'الْقَلِيلُ', 'الْمَمْنُوعُ'],
            hint: 'Pure in itself and purifying for others.',
            explanation: 'Al-tahur means intrinsically pure and able to purify for wudu and ghusl.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Two Rulings of the Sea',
          instruction: 'Arrange the two concise phrases of the narration.',
          items: [
            { id: 'bl1', arabic: 'هُوَ الطَّهُورُ مَاؤُهُ', english: 'Its water is purifying' },
            { id: 'bl2', arabic: 'الْحِلُّ مَيْتَتُهُ', english: 'Its dead creatures are lawful' },
          ],
        },
      },
    ],
  },
  {
    id: 'tahawiyyah',
    title: 'Al-Aqidah al-Tahawiyyah',
    arabicTitle: 'العَقِيدَةُ الطَّحَاوِيَّةُ',
    author: 'Imam Abu Ja’far al-Tahawi',
    authorArabic: 'الإمام أبو جعفر الطحاوي',
    scholarId: 'al-tahawi',
    discipline: 'Aqidah',
    mustawa: 4,
    level: 'Advanced',
    description:
      'One of the earliest and most universally accepted Sunni creed summaries articulating the belief of Ahl al-Sunnah wal-Jama’ah.',
    motif: 'arch',
    stages: [
      {
        id: 'taha-1',
        number: 1,
        title: 'Opening Articles of Pure Tawhid',
        arabicTitle: 'بَيَانُ التَّوحِيدِ وَالعَظَمَةِ',
        summary: 'Affirming Allah’s absolute oneness, eternity, omnipotence, and uniqueness beyond comparison.',
        estimatedMinutes: 4,
        xpReward: 50,
        arabicText:
          'نَقُولُ فِي تَوْحِيدِ اللَّهِ مُعْتَقِدِينَ بِتَوْفِيقِ اللَّهِ: إِنَّ اللَّهَ وَاحِدٌ لَا شَرِيكَ لَهُ، وَلَا شَيْءَ مِثْلُهُ، وَلَا شَيْءَ يُعْجِزُهُ، وَلَا إِلَهَ غَيْرُهُ. قَدِيمٌ بِلَا ابْتِدَاءٍ، دَائِمٌ بِلَا انْتِهَاءٍ.',
        transliteration:
          "Naqulu fi tawhidillahi mu'taqidina bi-tawfiqillah: innallaha wahidun la sharika lah, wa la shay'a mithluh, wa la shay'a yu'jizuh, wa la ilaha ghayruh. Qadimun bila ibtida', da'imun bila intiha'.",
        englishTranslation:
          'We say in affirmation of Allah’s tawhid, believing by Allah’s guidance: Indeed Allah is One with no partner, nothing is like Him, nothing renders Him incapable, and there is no deity besides Him. Eternal without beginning, everlasting without end.',
        keyPoints: [
          'Every clause refutes a classical deviation while staying brief enough to memorize effortlessly.',
        ],
        clozeQuestions: [
          {
            id: 'taha-1-q1',
            promptEn: 'Complete Imam al-Tahawi’s affirmation of Allah’s omnipotence:',
            arabicTemplate: 'وَلَا شَيْءَ مِثْلُهُ، وَلَا شَيْءَ ___، وَلَا إِلَهَ غَيْرُهُ.',
            englishTemplate: 'Nothing is like Him, nothing ___, and no deity exists besides Him.',
            correctOption: 'يُعْجِزُهُ',
            options: ['يُعْجِزُهُ', 'يَخْلُقُهُ', 'يُعِينُهُ', 'يَسْبِقُهُ'],
            hint: 'Can overpower or weaken Him.',
            explanation: 'Yu‘jizuhu means renders Him incapable—affirming complete power over all things.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Opening Declarations',
          instruction: 'Select the four declarations of Tawhid in Imam al-Tahawi’s order.',
          items: [
            { id: 'th1', arabic: 'إِنَّ اللَّهَ وَاحِدٌ لَا شَرِيكَ لَهُ', english: 'One with no partner' },
            { id: 'th2', arabic: 'وَلَا شَيْءَ مِثْلُهُ', english: 'Nothing is like Him' },
            { id: 'th3', arabic: 'وَلَا شَيْءَ يُعْجِزُهُ', english: 'Nothing renders Him incapable' },
            { id: 'th4', arabic: 'وَلَا إِلَهَ غَيْرُهُ', english: 'No deity besides Him' },
          ],
        },
      },
    ],
  },
  {
    id: 'alfiyyah-ibn-malik',
    title: 'Alfiyyah Ibn Malik',
    arabicTitle: 'أَلفِيَّةُ ابنِ مَالِكٍ',
    author: 'Imam Ibn Malik',
    authorArabic: 'الإمام ابن مالك',
    scholarId: 'ibn-malik',
    discipline: 'Grammar',
    mustawa: 5,
    level: 'Advanced',
    description:
      'The celebrated thousand-line didactic poem condensing the complete architecture of Arabic grammar and morphology.',
    motif: 'star',
    stages: [
      {
        id: 'alf-1',
        number: 1,
        title: 'Speech & Signs of the Noun',
        arabicTitle: 'الكَلَامُ وَمَا يَتَأَلَّفُ مِنهُ',
        summary: 'The famous opening verses defining useful speech and the five markers of a noun.',
        estimatedMinutes: 5,
        xpReward: 50,
        arabicText:
          'كَلَامُنَا لَفْظٌ مُفِيدٌ كَاسْتَقِمْ ... وَاسْمٌ وَفِعْلٌ ثُمَّ حَرْفٌ الْكَلِمْ. بِالْجَرِّ وَالتَّنْوِينِ وَالنِّدَا وَأَلْ ... وَمُسْنَدٍ لِلِاسْمِ تَمْيِيزٌ حَصَلْ.',
        transliteration:
          "Kalamuna lafzun mufidun kastaqim, wa ismun wa fi'lun thumma harful-kalim. Bil-jarri wat-tanwini wan-nida wa 'al, wa musnadin lil-ismi tamyizun hasal.",
        englishTranslation:
          'Our speech (in grammar) is a useful utterance such as “istaqim” (stand firm); and words are noun, verb, then particle. By genitive case (jarr), tanwin, vocative call (nida’), “al-”, and predication (isnad), the noun is distinguished.',
        keyPoints: [
          'Notice “istaqim” is a complete sentence even as one written word because its subject pronoun (“anta”) is implied.',
          'Mastering this single couplet unlocks the five universal markers of every Arabic noun.',
        ],
        clozeQuestions: [
          {
            id: 'alf-1-q1',
            promptEn: 'Which one-word command does Ibn Malik cite as a complete sentence?',
            arabicTemplate: 'كَلَامُنَا لَفْظٌ مُفِيدٌ كَـ ___.',
            englishTemplate: 'Our speech is a useful utterance like “___”.',
            correctOption: 'اسْتَقِمْ',
            options: ['اسْتَقِمْ', 'كِتَابٌ', 'قَلَمٌ', 'بَابٌ'],
            hint: 'Means "stand firm / remain upright."',
            explanation: 'Istaqim carries an implied subject pronoun (you), forming a complete beneficial utterance.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Five Noun Signs of the Alfiyyah',
          instruction: 'Arrange them in the poetic rhythm memorized by generations of students.',
          items: [
            { id: 'al1', arabic: 'الْجَرُّ', english: 'Genitive case (jarr)' },
            { id: 'al2', arabic: 'التَّنْوِينُ', english: 'Tanwin' },
            { id: 'al3', arabic: 'النِّدَاءُ', english: 'Vocative call (nida’)' },
            { id: 'al4', arabic: 'أَلْ', english: 'Definite article “al-”' },
            { id: 'al5', arabic: 'الْإِسْنَادُ إِلَيْهِ', english: 'Predication (musnad)' },
          ],
        },
      },
    ],
  },
];
