import { SELECTED_READINGS } from './selectedReadings';
import { ILBIRI_BOOK } from './ilbiriBook';
import { TUHFA_BOOK } from './tuhfaBook';
import { PRAYER_BOOK } from './prayerBook';
import { CURRICULUM } from './curriculum';
import { MatnBook } from '../types';
import { ADDITIONAL_BOOKS, NAWAWI_EXTRA_STAGES, USUL_EXTRA_STAGES } from './additionalBooks';
import { HIGHER_LEVEL_BOOKS } from './higherLevelBooks';

export const HERO_COURTYARD_IMAGE = '/src/assets/images/cover_usul_thalatha_1797614528368.jpg';
export const MASHRABIYA_LIBRARY_IMAGE = '/src/assets/images/cover_nawawi_forty_1797614530317.jpg';

export const MUTUN_BOOKS: MatnBook[] = [
  {
    id: 'usul-al-thalatha',
    title: 'Al-Usul al-Thalatha',
    arabicTitle: 'الأُصُولُ الثَّلَاثَةُ',
    author: 'Muhammad ibn Abd al-Wahhab',
    authorArabic: 'محمد بن عبد الوهاب',
    scholarId: 'ibn-abd-al-wahhab',
    discipline: 'Aqidah',
    mustawa: 1,
    level: 'Foundational',
    description:
      'The three essential questions every person is asked in the grave: who is your Lord, what is your religion, and who is your Prophet.',
    coverImage: HERO_COURTYARD_IMAGE,
    motif: 'star',
    stages: [
      {
        id: 'usul-1',
        number: 1,
        title: 'The Four Matters',
        arabicTitle: 'المَسَائِلُ الأَرْبَعُ',
        summary: 'Knowledge, acting upon it, calling to it, and patience through hardship—evidenced by Surah al-Asr.',
        estimatedMinutes: 5,
        xpReward: 40,
        arabicText:
          'اعْلَمْ رَحِمَكَ اللَّهُ أَنَّهُ يَجِبُ عَلَيْنَا تَعَلُّمُ أَرْبَعِ مَسَائِلَ: الأُولَى: الْعِلْمُ، وَهُوَ مَعْرِفَةُ اللَّهِ، وَمَعْرِفَةُ نَبِيِّهِ، وَمَعْرِفَةُ دِينِ الإِسْلَامِ بِالأَدِلَّةِ. الثَّانِيَةُ: الْعَمَلُ بِهِ. الثَّالِثَةُ: الدَّعْوَةُ إِلَيْهِ. الرَّابِعَةُ: الصَّبْرُ عَلَى الأَذَى فِيهِ.',
        transliteration:
          "I'lam rahimaka Allahu annahu yajibu 'alayna ta'allumu arba'i masa'il. Al-ula: al-'ilm, wa huwa ma'rifatullah, wa ma'rifatu nabiyyihi, wa ma'rifatu dinil-Islami bil-adillah. Al-thaniyah: al-'amalu bih. Al-thalithah: al-da'watu ilayh. Al-rabi'ah: al-sabru 'ala al-adha fih.",
        englishTranslation:
          'Know, may Allah have mercy upon you, that it is obligatory upon us to learn four matters. First: knowledge, which is knowing Allah, knowing His Prophet, and knowing the religion of Islam with proofs. Second: acting upon it. Third: calling others to it. Fourth: patience with the harm encountered in doing so.',
        evidenceRef: 'Surah al-Asr (103:1–3)',
        evidenceArabic:
          '﴿وَالْعَصْرِ * إِنَّ الإِنسَانَ لَفِي خُسْرٍ * إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ﴾',
        evidenceTranslation:
          'By time, indeed mankind is in loss, except for those who have believed and done righteous deeds, and advised each other to truth, and advised each other to patience.',
        keyPoints: [
          'Knowledge precedes speech and action.',
          'All three areas of knowledge must be anchored in authentic proofs (al-adillah).',
          'Imam al-Shafi’i remarked that Surah al-Asr alone would suffice as a proof for creation.',
        ],
        clozeQuestions: [
          {
            id: 'usul-1-q1',
            promptEn: 'Complete the definition of knowledge from the first matter:',
            arabicTemplate: 'الأُولَى: ___، وَهُوَ مَعْرِفَةُ اللَّهِ، وَمَعْرِفَةُ نَبِيِّهِ، وَمَعْرِفَةُ دِينِ الإِسْلَامِ بِالأَدِلَّةِ.',
            englishTemplate: 'First: ___, which is knowing Allah, His Prophet, and Islam with proofs.',
            correctOption: 'الْعِلْمُ',
            options: ['الْعِلْمُ', 'الصَّبْرُ', 'الدَّعْوَةُ', 'الْعَمَلُ'],
            hint: 'It is the very first obligation before action.',
            explanation: 'Al-‘ilm (knowledge) comes first because sound action requires knowing Allah, His Prophet, and Islam with evidence.',
          },
          {
            id: 'usul-1-q2',
            promptEn: 'What does the author specify as the fourth matter?',
            arabicTemplate: 'الرَّابِعَةُ: ___ عَلَى الأَذَى فِيهِ.',
            englishTemplate: 'Fourth: ___ with the harm encountered in it.',
            correctOption: 'الصَّبْرُ',
            options: ['الصَّبْرُ', 'الْهِجْرَةُ', 'الشُّكْرُ', 'الْعِلْمُ'],
            hint: 'It corresponds to "wa tawasaw bil-sabr" in Surah al-Asr.',
            explanation: 'Al-sabr (patience) is required to remain steadfast after learning, acting, and calling to the truth.',
          },
          {
            id: 'usul-1-q3',
            promptEn: 'How must Allah, His Prophet, and Islam be known?',
            arabicTemplate: 'وَمَعْرِفَةُ دِينِ الإِسْلَامِ ___.',
            englishTemplate: 'And knowing the religion of Islam ___.',
            correctOption: 'بِالأَدِلَّةِ',
            options: ['بِالأَدِلَّةِ', 'بِالظَّنِّ', 'بِالْهَوَى', 'بِالصَّوْتِ'],
            hint: 'Grounded in Qur’an and Sunnah rather than blind imitation.',
            explanation: 'Bil-adillah means with clear proofs from the Qur’an and Sunnah.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Four Matters',
          instruction: 'Select the four obligations in the exact order presented by the author.',
          items: [
            { id: 'm1', arabic: 'الْعِلْمُ', english: 'Knowledge' },
            { id: 'm2', arabic: 'الْعَمَلُ بِهِ', english: 'Acting upon it' },
            { id: 'm3', arabic: 'الدَّعْوَةُ إِلَيْهِ', english: 'Calling to it' },
            { id: 'm4', arabic: 'الصَّبْرُ عَلَى الأَذَى فِيهِ', english: 'Patience with harm in it' },
          ],
        },
      },
      {
        id: 'usul-2',
        number: 2,
        title: 'The Three Additional Matters',
        arabicTitle: 'المَسَائِلُ الثَّلَاثُ',
        summary: 'Purpose of creation and sending messengers, Allah’s rejection of shirk, and loyalty for the sake of truth.',
        estimatedMinutes: 5,
        xpReward: 40,
        arabicText:
          'اعْلَمْ رَحِمَكَ اللَّهُ أَنَّهُ يَجِبُ عَلَى كُلِّ مُسْلِمٍ وَمُسْلِمَةٍ تَعَلُّمُ ثَلَاثِ هَذِهِ الْمَسَائِلِ وَالْعَمَلُ بِهِنَّ: الأُولَى: أَنَّ اللَّهَ خَلَقَنَا وَرَزَقَنَا وَلَمْ يَتْرُكْنَا هَمَلًا، بَلْ أَرْسَلَ إِلَيْنَا رَسُولًا. الثَّانِيَةُ: أَنَّ اللَّهَ لَا يَرْضَى أَنْ يُشْرَكَ مَعَهُ أَحَدٌ فِي عِبَادَتِهِ. الثَّالِثَةُ: أَنَّ مَنْ أَطَاعَ الرَّسُولَ وَوَحَّدَ اللَّهَ لَا يَجُوزُ لَهُ مُوَالَاةُ مَنْ حَادَّ اللَّهَ وَرَسُولَهُ.',
        transliteration:
          "I'lam rahimaka Allahu annahu yajibu 'ala kulli muslimin wa muslimatin ta'allumu thalathi hadhihil-masa'il wal-'amalu bihinna. Al-ula: annallaha khalaqana wa razaqana wa lam yatrukna hamalan, bal arsala ilayna rasula. Al-thaniyah: annallaha la yarda an yushraka ma'ahu ahadun fi 'ibadatihi. Al-thalithah: anna man ata'ar-rasula wa wahhadallaha la yajuzu lahu muwalatu man haddallaha wa rasulahu.",
        englishTranslation:
          'Know, may Allah have mercy upon you, that it is obligatory upon every Muslim, male and female, to learn and act upon these three matters. First: Allah created us, provided for us, and did not leave us aimlessly, but sent us a Messenger. Second: Allah is not pleased that anyone be associated with Him in His worship. Third: whoever obeys the Messenger and singles out Allah must not take as allies those who oppose Allah and His Messenger.',
        evidenceRef: 'Surah al-Jinn (72:18)',
        evidenceArabic: '﴿وَأَنَّ الْمَسَاجِدَ لِلَّهِ فَلَا تَدْعُوا مَعَ اللَّهِ أَحَدًا﴾',
        evidenceTranslation: 'And indeed the mosques are for Allah, so do not invoke anyone along with Allah.',
        keyPoints: [
          'Obligatory upon every Muslim man and woman alike.',
          'Neither a drawn-near angel nor a sent prophet is permitted to be worshipped beside Allah.',
          'Obedience to the Messenger is inseparable from singling out Allah in worship.',
        ],
        clozeQuestions: [
          {
            id: 'usul-2-q1',
            promptEn: 'Allah did not leave creation aimlessly, but instead...',
            arabicTemplate: 'وَلَمْ يَتْرُكْنَا هَمَلًا، بَلْ أَرْسَلَ إِلَيْنَا ___.',
            englishTemplate: 'And He did not leave us aimlessly, rather He sent to us a ___.',
            correctOption: 'رَسُولًا',
            options: ['رَسُولًا', 'مَلِكًا', 'نَجْمًا', 'كَنزًا'],
            hint: 'Whoever obeys him enters Paradise.',
            explanation: 'Allah sent a Messenger (Muhammad ﷺ) to guide creation to His worship.',
          },
          {
            id: 'usul-2-q2',
            promptEn: 'What does Allah never accept in His worship?',
            arabicTemplate: 'أَنَّ اللَّهَ لَا يَرْضَى أَنْ ___ مَعَهُ أَحَدٌ فِي عِبَادَتِهِ.',
            englishTemplate: 'That Allah is not pleased that anyone be ___ with Him in His worship.',
            correctOption: 'يُشْرَكَ',
            options: ['يُشْرَكَ', 'يُدْعَى', 'يُعْلَمَ', 'يُذْكَرَ'],
            hint: 'The opposite of tawhid (singling Him out).',
            explanation: 'Yushraka means to associate partners with Allah in worship.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Three Matters',
          instruction: 'Arrange these three foundational truths from first to third.',
          items: [
            { id: 't1', arabic: 'أَنَّ اللَّهَ خَلَقَنَا وَأَرْسَلَ إِلَيْنَا رَسُولًا', english: 'Allah created us and sent a Messenger' },
            { id: 't2', arabic: 'أَنَّ اللَّهَ لَا يَرْضَى أَنْ يُشْرَكَ مَعَهُ أَحَدٌ', english: 'Allah rejects any partner in worship' },
            { id: 't3', arabic: 'لَا يَجُوزُ مُوَالَاةُ مَنْ حَادَّ اللَّهَ وَرَسُولَهُ', english: 'No alliance with those opposing Allah and His Messenger' },
          ],
        },
      },
      {
        id: 'usul-3',
        number: 3,
        title: 'Al-Hanifiyyah & The Greatest Command',
        arabicTitle: 'الحَنِيفِيَّةُ مِلَّةُ إِبْرَاهِيمَ',
        summary: 'Defining pure monotheism, the purpose of creation, and the single greatest command and prohibition.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'اعْلَمْ أَرْشَدَكَ اللَّهُ لِطَاعَتِهِ، أَنَّ الْحَنِيفِيَّةَ مِلَّةَ إِبْرَاهِيمَ: أَنْ تَعْبُدَ اللَّهَ وَحْدَهُ مُخْلِصًا لَهُ الدِّينَ. وَأَعْظَمُ مَا أَمَرَ اللَّهُ بِهِ التَّوْحِيدُ، وَهُوَ: إِفْرَادُ اللَّهِ بِالْعِبَادَةِ. وَأَعْظَمُ مَا نَهَى عَنْهُ الشِّرْكُ، وَهُوَ: دَعْوَةُ غَيْرِهِ مَعَهُ.',
        transliteration:
          "I'lam arshadaka Allahu li-ta'atihi, anna al-hanifiyyata millata Ibrahim: an ta'budallaha wahdahu mukhlisan lahud-din. Wa a'zamu ma amarallahu bihit-tawhid, wa huwa: ifradullahi bil-'ibadah. Wa a'zamu ma naha 'anhush-shirk, wa huwa: da'watu ghayrihi ma'ah.",
        englishTranslation:
          'Know, may Allah guide you to His obedience, that al-Hanifiyyah, the way of Ibrahim, is that you worship Allah alone, making the religion sincerely for Him. The greatest thing Allah commanded is tawhid, which is singling Allah out in worship. The greatest thing He forbade is shirk, which is calling upon others alongside Him.',
        evidenceRef: 'Surah al-Dhariyat (51:56)',
        evidenceArabic: '﴿وَمَا خَلَقْتُ الْجِنَّ وَالإِنسَ إِلَّا لِيَعْبُدُونِ﴾',
        evidenceTranslation: 'And I did not create the jinn and mankind except to worship Me.',
        keyPoints: [
          'Hanifiyyah means inclining away from all false worship solely toward Allah.',
          'Tawhid is defined concisely as ifradullah bil-‘ibadah.',
          'Shirk is defined concisely as da‘watu ghayrihi ma‘ah.',
        ],
        clozeQuestions: [
          {
            id: 'usul-3-q1',
            promptEn: 'What is the definition of Tawhid in this passage?',
            arabicTemplate: 'التَّوْحِيدُ، وَهُوَ: ___ اللَّهِ بِالْعِبَادَةِ.',
            englishTemplate: 'Tawhid, which is ___ Allah in worship.',
            correctOption: 'إِفْرَادُ',
            options: ['إِفْرَادُ', 'تَكْثِيرُ', 'سُؤَالُ', 'تَعْظِيمُ'],
            hint: 'It comes from the root meaning "one" or "single."',
            explanation: 'Ifradullah bil-‘ibadah literally means singling out Allah alone in worship.',
          },
          {
            id: 'usul-3-q2',
            promptEn: 'What is the greatest prohibition mentioned here?',
            arabicTemplate: 'وَأَعْظَمُ مَا نَهَى عَنْهُ ___، وَهُوَ: دَعْوَةُ غَيْرِهِ مَعَهُ.',
            englishTemplate: 'And the greatest thing He forbade is ___, which is invoking others with Him.',
            correctOption: 'الشِّرْكُ',
            options: ['الشِّرْكُ', 'الْكَذِبُ', 'الْبُخْلُ', 'الْكَسَلُ'],
            hint: 'Associating partners with Allah.',
            explanation: 'Shirk is the greatest sin because it violates the very purpose of creation.',
          },
        ],
        sequenceChallenge: {
          title: 'Build the Core Definitions',
          instruction: 'Order the statements from the opening blessing to the greatest prohibition.',
          items: [
            { id: 'h1', arabic: 'الْحَنِيفِيَّةُ: أَنْ تَعْبُدَ اللَّهَ وَحْدَهُ', english: 'Hanifiyyah: worship Allah alone' },
            { id: 'h2', arabic: 'أَعْظَمُ مَا أَمَرَ بِهِ التَّوْحِيدُ', english: 'Greatest command: Tawhid' },
            { id: 'h3', arabic: 'وَأَعْظَمُ مَا نَهَى عَنْهُ الشِّرْكُ', english: 'Greatest prohibition: Shirk' },
          ],
        },
      },
      {
        id: 'usul-4',
        number: 4,
        title: 'First Principle: Knowing Your Lord',
        arabicTitle: 'الأَصْلُ الأَوَّلُ: مَعْرِفَةُ الرَّبِّ',
        summary: 'Recognizing Allah through His signs and creations, and knowing that He alone deserves all forms of worship.',
        estimatedMinutes: 6,
        xpReward: 50,
        arabicText:
          'فَإِذَا قِيلَ لَكَ: مَنْ رَبُّكَ؟ فَقُلْ: رَبِّيَ اللَّهُ الَّذِي رَبَّانِي وَرَبَّى جَمِيعَ الْعَالَمِينَ بِنِعَمِهِ، وَهُوَ مَعْبُودِي لَيْسَ لِي مَعْبُودٌ سِوَاهُ. وَإِذَا قِيلَ لَكَ: بِمَ عَرَفْتَ رَبَّكَ؟ فَقُلْ: بِآيَاتِهِ وَمَخْلُوقَاتِهِ؛ وَمِنْ آيَاتِهِ اللَّيْلُ وَالنَّهَارُ وَالشَّمْسُ وَالْقَمَرُ، وَمِنْ مَخْلُوقَاتِهِ السَّمَاوَاتُ السَّبْعُ وَالأَرَضُونَ السَّبْعُ.',
        transliteration:
          "Fa idha qila laka: man rabbuka? Fa qul: rabbiyallahu alladhi rabbani wa rabba jami'al-'alamina bi-ni'amihi, wa huwa ma'budi laysa li ma'budun siwah. Wa idha qila laka: bima 'arafta rabbaka? Fa qul: bi-ayatihi wa makhluqatihi; wa min ayatihi al-laylu wan-nahar wash-shamsu wal-qamar, wa min makhluqatihi al-samawatus-sab' wal-aradunas-sab'.",
        englishTranslation:
          'If you are asked: Who is your Lord? Say: My Lord is Allah, who nurtured me and all of creation with His blessings; He is the One I worship, and I have no deity worthy of worship besides Him. If asked: How did you know your Lord? Say: By His signs and His creations. Among His signs are the night and day, the sun and moon; among His creations are the seven heavens and seven earths.',
        evidenceRef: 'Surah al-Fatihah (1:2)',
        evidenceArabic: '﴿الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ﴾',
        evidenceTranslation: 'All praise is due to Allah, Lord of all the worlds.',
        keyPoints: [
          'The Lord (al-Rabb) is the One who creates, sustains, and nurtures with blessings.',
          'His signs (ayat) are recurring cosmic indicators like night, day, sun, and moon.',
          'Every form of worship—fear, hope, supplication, reliance—belongs exclusively to Him.',
        ],
        clozeQuestions: [
          {
            id: 'usul-4-q1',
            promptEn: 'How do we respond when asked how we came to know our Lord?',
            arabicTemplate: 'بِمَ عَرَفْتَ رَبَّكَ؟ فَقُلْ: ___ وَمَخْلُوقَاتِهِ.',
            englishTemplate: 'How did you know your Lord? Say: By His ___ and His creations.',
            correctOption: 'بِآيَاتِهِ',
            options: ['بِآيَاتِهِ', 'بِأَسْبَابِهِ', 'بِرِيَاحِهِ', 'بِمِيزَانِهِ'],
            hint: 'Also the Arabic word for verses and cosmic proofs.',
            explanation: 'Bi-ayatihi means "by His signs," such as night, day, sun, and moon.',
          },
          {
            id: 'usul-4-q2',
            promptEn: 'Who else is worthy of worship beside Allah?',
            arabicTemplate: 'وَهُوَ مَعْبُودِي لَيْسَ لِي ___ سِوَاهُ.',
            englishTemplate: 'He is the One I worship, and I have no ___ besides Him.',
            correctOption: 'مَعْبُودٌ',
            options: ['مَعْبُودٌ', 'مَطْلُوبٌ', 'نَاصِرٌ', 'صَاحِبٌ'],
            hint: 'Directly echoes "ma‘budi" immediately before it.',
            explanation: 'Laysa li ma‘budun siwah — I have no object of worship other than Him.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Four Signs Mentioned',
          instruction: 'Select the cosmic signs in the order recited in the matn.',
          items: [
            { id: 's1', arabic: 'اللَّيْلُ', english: 'The night' },
            { id: 's2', arabic: 'النَّهَارُ', english: 'The day' },
            { id: 's3', arabic: 'الشَّمْسُ', english: 'The sun' },
            { id: 's4', arabic: 'الْقَمَرُ', english: 'The moon' },
          ],
        },
      },
      {
        id: 'usul-5',
        number: 5,
        title: 'Second Principle: Knowing the Religion of Islam',
        arabicTitle: 'الأَصْلُ الثَّانِي: مَعْرِفَةُ دِينِ الإِسْلَامِ',
        summary: 'Defining Islam and understanding its three ascending levels: Islam, Iman, and Ihsan.',
        estimatedMinutes: 6,
        xpReward: 50,
        arabicText:
          'وَهُوَ: الاِسْتِسْلَامُ لِلَّهِ بِالتَّوْحِيدِ، وَالاِنْقِيَادُ لَهُ بِالطَّاعَةِ، وَالْبَرَاءَةُ مِنَ الشِّرْكِ وَأَهْلِهِ. وَهُوَ ثَلَاثُ مَرَاتِبَ: الإِسْلَامُ، وَالإِيمَانُ، وَالإِحْسَانُ، وَكُلُّ مَرْتَبَةٍ لَهَا أَرْكَانٌ. فَأَرْكَانُ الإِسْلَامِ خَمْسَةٌ، وَأَرْكَانُ الإِيمَانِ سِتَّةٌ، وَالإِحْسَانُ رُكْنٌ وَاحِدٌ: أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ.',
        transliteration:
          "Wa huwa: al-istislamu lillahi bit-tawhid, wal-inqiyadu lahu bit-ta'ah, wal-bara'atu minash-shirki wa ahlih. Wa huwa thalathu maratib: al-Islam, wal-Iman, wal-Ihsan, wa kullu martabatin laha arkan. Fa arkanul-Islami khamsah, wa arkanul-Imani sittah, wal-Ihsanu ruknun wahid: an ta'budallaha ka'annaka tarah, fa in lam takun tarahu fa innahu yarak.",
        englishTranslation:
          'Islam is surrendering to Allah with tawhid, yielding to Him in obedience, and disavowing shirk and its people. It has three levels: Islam, Iman, and Ihsan, and each level has pillars. The pillars of Islam are five, the pillars of Iman are six, and Ihsan has one pillar: to worship Allah as though you see Him, and if you do not see Him, He surely sees you.',
        evidenceRef: 'Surah Al Imran (3:19)',
        evidenceArabic: '﴿إِنَّ الدِّينَ عِندَ اللَّهِ الإِسْلَامُ﴾',
        evidenceTranslation: 'Indeed, the religion in the sight of Allah is Islam.',
        keyPoints: [
          'Three essential components define Islam: submission, obedience, and disavowal of shirk.',
          'Each subsequent level (Islam → Iman → Ihsan) is narrower and deeper in sincerity.',
          'Ihsan anchors every outward act in constant awareness of Allah.',
        ],
        clozeQuestions: [
          {
            id: 'usul-5-q1',
            promptEn: 'Which phrase completes the pillar of Ihsan?',
            arabicTemplate: 'أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ ___، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ.',
            englishTemplate: 'To worship Allah as though you ___ Him; if not, He surely sees you.',
            correctOption: 'تَرَاهُ',
            options: ['تَرَاهُ', 'تَسْأَلُهُ', 'تُحِبُّهُ', 'تَخَافُهُ'],
            hint: 'Relates to sight and complete mindfulness.',
            explanation: 'Tarahu ("you see Him") describes the pinnacle of spiritual presence in worship.',
          },
          {
            id: 'usul-5-q2',
            promptEn: 'How many pillars belong to Iman (faith)?',
            arabicTemplate: 'فَأَرْكَانُ الإِسْلَامِ خَمْسَةٌ، وَأَرْكَانُ الإِيمَانِ ___.',
            englishTemplate: 'The pillars of Islam are five, and the pillars of Iman are ___.',
            correctOption: 'سِتَّةٌ',
            options: ['سِتَّةٌ', 'ثَلَاثَةٌ', 'أَرْبَعَةٌ', 'سَبْعَةٌ'],
            hint: 'Allah, angels, books, messengers, Last Day, and divine decree.',
            explanation: 'Sittah means six—the six foundational articles of faith.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Three Levels of the Religion',
          instruction: 'Place the levels in order from broadest outward submission to highest inward perfection.',
          items: [
            { id: 'r1', arabic: 'الإِسْلَامُ (٥ أركان)', english: 'Islam (5 pillars)' },
            { id: 'r2', arabic: 'الإِيمَانُ (٦ أركان)', english: 'Iman (6 pillars)' },
            { id: 'r3', arabic: 'الإِحْسَانُ (ركن واحد)', english: 'Ihsan (1 pillar)' },
          ],
        },
      },
      {
        id: 'usul-6',
        number: 6,
        title: 'Third Principle: Knowing Your Prophet ﷺ',
        arabicTitle: 'الأَصْلُ الثَّالِثُ: مَعْرِفَةُ النَّبِيِّ ﷺ',
        summary: 'The lineage, lifespan, prophethood, Hijrah, and universal message of Muhammad ﷺ.',
        estimatedMinutes: 5,
        xpReward: 50,
        arabicText:
          'وَهُوَ مُحَمَّدُ بْنُ عَبْدِ اللَّهِ بْنِ عَبْدِ الْمُطَّلِبِ بْنِ هَاشِمٍ، وَهَاشِمٌ مِنْ قُرَيْشٍ، وَقُرَيْشٌ مِنَ الْعَرَبِ، وَالْعَرَبُ مِنْ ذُرِّيَّةِ إِسْمَاعِيلَ بْنِ إِبْرَاهِيمَ الْخَلِيلِ. وَلَهُ مِنَ الْعُمُرِ ثَلَاثٌ وَسِتُّونَ سَنَةً: مِنْهَا أَرْبَعُونَ قَبْلَ النُّبُوَّةِ، وَثَلَاثٌ وَعِشْرُونَ نَبِيًّا رَسُولًا. نُبِّئَ بِـ «اقْرَأْ»، وَأُرْسِلَ بِـ «الْمُدَّثِّرِ».',
        transliteration:
          "Wa huwa Muhammad ibn 'Abdillah ibn 'Abdil-Muttalib ibn Hashim, wa Hashim min Quraysh, wa Quraysh minal-'Arab, wal-'Arab min dhurriyyati Isma'il ibn Ibrahim al-Khalil. Wa lahu minal-'umuri thalathun wa sittuna sanah: minha arba'una qablan-nubuwwah, wa thalathun wa 'ishruna nabiyyan rasula. Nubbi'a bi 'Iqra', wa ursila bi 'al-Muddaththir'.",
        englishTranslation:
          'He is Muhammad ibn Abdullah ibn Abd al-Muttalib ibn Hashim; Hashim is from Quraysh, Quraysh is from the Arabs, and the Arabs are from the descendants of Isma’il ibn Ibrahim al-Khalil. He lived for sixty-three years: forty before prophethood, and twenty-three as a prophet and messenger. He was made a prophet with “Read” (al-Alaq) and sent as a messenger with “O you wrapped in garments” (al-Muddaththir).',
        evidenceRef: 'Surah al-Muddaththir (74:1–2)',
        evidenceArabic: '﴿يَا أَيُّهَا الْمُدَّثِّرُ * قُمْ فَأَنذِرْ﴾',
        evidenceTranslation: 'O you who covers himself, arise and warn.',
        keyPoints: [
          'Lived 63 years total: 40 before revelation, 23 during prophethood (13 Makkah, 10 Madinah).',
          'He was given prophethood with Surah al-Alaq ("Iqra’") and sent with Surah al-Muddaththir.',
          'His message was sent universally to all mankind and jinn.',
        ],
        clozeQuestions: [
          {
            id: 'usul-6-q1',
            promptEn: 'With which Surah was he sent as a Messenger?',
            arabicTemplate: 'نُبِّئَ بِـ «اقْرَأْ»، وَأُرْسِلَ بِـ «___».',
            englishTemplate: 'He was made a prophet with “Iqra’,” and sent with “___.”',
            correctOption: 'الْمُدَّثِّرِ',
            options: ['الْمُدَّثِّرِ', 'الفَاتِحَةِ', 'العَصْرِ', 'الْكَوْثَرِ'],
            hint: 'Begins with "Qum fa andhir" (Arise and warn).',
            explanation: 'Surah al-Muddaththir marked the command to arise and openly warn the people.',
          },
          {
            id: 'usul-6-q2',
            promptEn: 'How many years did the Prophet ﷺ live in total?',
            arabicTemplate: 'وَلَهُ مِنَ الْعُمُرِ ثَلَاثٌ وَ___ سَنَةً.',
            englishTemplate: 'He lived for sixty-___ years? (Complete the Arabic number for sixty.)',
            correctOption: 'سِتُّونَ',
            options: ['سِتُّونَ', 'خَمْسُونَ', 'أَرْبَعُونَ', 'سَبْعُونَ'],
            hint: '40 before revelation plus 23 after equals 63.',
            explanation: 'Thalathun wa sittuna sanah means sixty-three years.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Prophetic Lineage',
          instruction: 'Trace the lineage of Muhammad ﷺ backwards toward Ibrahim (peace be upon him).',
          items: [
            { id: 'l1', arabic: 'مُحَمَّدُ بْنُ عَبْدِ اللَّهِ', english: 'Muhammad ibn Abdullah' },
            { id: 'l2', arabic: 'عَبْدُ الْمُطَّلِبِ بْنُ هَاشِمٍ', english: 'Abd al-Muttalib ibn Hashim' },
            { id: 'l3', arabic: 'قُرَيْشٌ', english: 'Quraysh' },
            { id: 'l4', arabic: 'ذُرِّيَّةُ إِسْمَاعِيلَ بْنِ إِبْرَاهِيمَ', english: 'Descendants of Isma’il ibn Ibrahim' },
          ],
        },
      },
      ...USUL_EXTRA_STAGES,
    ],
  },
  {
    id: 'qawaid-al-arba',
    title: 'Al-Qawa’id al-Arba’',
    arabicTitle: 'القَوَاعِدُ الأَرْبَعُ',
    author: 'Muhammad ibn Abd al-Wahhab',
    authorArabic: 'محمد بن عبد الوهاب',
    scholarId: 'ibn-abd-al-wahhab',
    discipline: 'Aqidah',
    mustawa: 1,
    level: 'Foundational',
    description:
      'Four concise rules drawn directly from the Qur’an clarifying the distinction between true tawhid and shirk in worship.',
    motif: 'arch',
    stages: [
      {
        id: 'qawaid-1',
        number: 1,
        title: 'Opening Prayer & Pure Worship',
        arabicTitle: 'المُقَدِّمَةُ',
        summary: 'Three blessings asked for the student and why worship cannot be mixed with shirk.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'أَسْأَلُ اللَّهَ الْكَرِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَتَوَلَّاكَ فِي الدُّنْيَا وَالآخِرَةِ، وَأَنْ يَجْعَلَكَ مُبَارَكًا أَيْنَمَا كُنْتَ، وَأَنْ يَجْعَلَكَ مِمَّنْ إِذَا أُعْطِيَ شَكَرَ، وَإِذَا ابْتُلِيَ صَبَرَ، وَإِذَا أَذْنَبَ اسْتَغْفَرَ؛ فَإِنَّ هَؤُلَاءِ الثَّلَاثَ عُنْوَانُ السَّعَادَةِ.',
        transliteration:
          "As'alullahal-karim rabbal-'arshil-'azim an yatawallaka fid-dunya wal-akhirah, wa an yaj'alaka mubarakan aynama kunta, wa an yaj'alaka mimman idha u'tiya shakar, wa idhabtuliya sabar, wa idha adhnabastaghfar; fa inna ha'ula'ith-thalatha 'unwanus-sa'adah.",
        englishTranslation:
          'I ask Allah, the Generous, Lord of the Mighty Throne, to protect you in this life and the Hereafter, to make you blessed wherever you are, and to make you among those who are grateful when given, patient when tested, and seek forgiveness when they sin—for these three are the mark of happiness.',
        keyPoints: [
          'Gratitude when blessed, patience when tested, and repentance when sinning summarize the believer’s life.',
          'Just as prayer is invalidated by impurity, worship is invalidated when mixed with shirk.',
        ],
        clozeQuestions: [
          {
            id: 'qawaid-1-q1',
            promptEn: 'What does the believer do when tested?',
            arabicTemplate: 'وَإِذَا ابْتُلِيَ ___، وَإِذَا أَذْنَبَ اسْتَغْفَرَ.',
            englishTemplate: 'When tested he is ___, and when he sins he seeks forgiveness.',
            correctOption: 'صَبَرَ',
            options: ['صَبَرَ', 'شَكَرَ', 'غَضِبَ', 'نَسِيَ'],
            hint: 'Patience and steadfastness in hardship.',
            explanation: 'Sabara (he is patient) complements gratitude in ease and istighfar after error.',
          },
          {
            id: 'qawaid-1-q2',
            promptEn: 'What are these three qualities collectively called?',
            arabicTemplate: 'فَإِنَّ هَؤُلَاءِ الثَّلَاثَ ___ السَّعَادَةِ.',
            englishTemplate: 'For these three are the ___ of happiness.',
            correctOption: 'عُنْوَانُ',
            options: ['عُنْوَانُ', 'بِدَايَةُ', 'شَرْطُ', 'نِهَايَةُ'],
            hint: 'Literally "title" or "sign/mark."',
            explanation: '‘Unwan al-sa‘adah means the hallmark or banner of true happiness.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Three Marks of Happiness',
          instruction: 'Select the three states in the order written in the opening du‘a.',
          items: [
            { id: 'q1', arabic: 'إِذَا أُعْطِيَ شَكَرَ', english: 'When given, grateful' },
            { id: 'q2', arabic: 'إِذَا ابْتُلِيَ صَبَرَ', english: 'When tested, patient' },
            { id: 'q3', arabic: 'إِذَا أَذْنَبَ اسْتَغْفَرَ', english: 'When sinning, seeks forgiveness' },
          ],
        },
      },
      {
        id: 'qawaid-2',
        number: 2,
        title: 'Rule One: Affirming Lordship Alone',
        arabicTitle: 'القَاعِدَةُ الأُولَى',
        summary: 'Affirming that Allah creates and governs the universe does not alone enter one into Islam without singling Him out in worship.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'الْقَاعِدَةُ الأُولَى: أَنْ تَعْلَمَ أَنَّ الْكُفَّارَ الَّذِينَ قَاتَلَهُمْ رَسُولُ اللَّهِ ﷺ مُقِرُّونَ بِأَنَّ اللَّهَ تَعَالَى هُوَ الْخَالِقُ الْمُدَبِّرُ، وَأَنَّ ذَلِكَ لَمْ يُدْخِلْهُمْ فِي الإِسْلَامِ.',
        transliteration:
          "Al-qa'idatul-ula: an ta'lama annal-kuffaralladhina qatalahum rasulullahi ﷺ muqirruna bi'annallaha ta'ala huwal-khaliqu al-mudabbir, wa anna dhalika lam yudkhilhum fil-Islam.",
        englishTranslation:
          'The first rule: to know that the disbelievers whom the Messenger of Allah ﷺ fought affirmed that Allah is the Creator and Disposer of all affairs, yet that alone did not enter them into Islam.',
        evidenceRef: 'Surah Yunus (10:31)',
        evidenceArabic: '﴿قُلْ مَن يَرْزُقُكُم مِّنَ السَّمَاءِ وَالأَرْضِ... فَسَيَقُولُونَ اللَّهُ﴾',
        evidenceTranslation: 'Say: Who provides for you from the heaven and the earth? They will surely say: Allah.',
        keyPoints: [
          'Tawhid al-Rububiyyah (Lordship) must lead to Tawhid al-Uluhiyyah (Worship).',
          'Simply believing a Creator exists was already acknowledged by the Quraysh.',
        ],
        clozeQuestions: [
          {
            id: 'qawaid-2-q1',
            promptEn: 'What did those disbelievers already affirm about Allah?',
            arabicTemplate: 'مُقِرُّونَ بِأَنَّ اللَّهَ تَعَالَى هُوَ الْخَالِقُ ___.',
            englishTemplate: 'They affirmed that Allah is the Creator and ___.',
            correctOption: 'الْمُدَبِّرُ',
            options: ['الْمُدَبِّرُ', 'الْمَكْفُولُ', 'الْبَعِيدُ', 'الْغَائِبُ'],
            hint: 'The One who governs and manages all affairs.',
            explanation: 'Al-Mudabbir means the Disposer and Regulator of all cosmic affairs.',
          },
        ],
        sequenceChallenge: {
          title: 'Build the First Rule Argument',
          instruction: 'Order the three steps of the first rule.',
          items: [
            { id: 'r1-1', arabic: 'الْكُفَّارُ مُقِرُّونَ بِأَنَّ اللَّهَ الْخَالِقُ', english: 'They affirmed Allah as Creator' },
            { id: 'r1-2', arabic: 'وَبِأَنَّهُ الْمُدَبِّرُ لِلأَمْرِ', english: 'And Disposer of all affairs' },
            { id: 'r1-3', arabic: 'وَلَمْ يُدْخِلْهُمْ ذَلِكَ فِي الإِسْلَامِ', english: 'Yet that did not enter them into Islam' },
          ],
        },
      },
      {
        id: 'qawaid-3',
        number: 3,
        title: 'Rule Two: Intermediaries & Intercession',
        arabicTitle: 'القَاعِدَةُ الثَّانِيَةُ',
        summary: 'Why claims of seeking nearness or intercession through created beings violate direct devotion to Allah.',
        estimatedMinutes: 5,
        xpReward: 45,
        arabicText:
          'الْقَاعِدَةُ الثَّانِيَةُ: أَنَّهُمْ يَقُولُونَ: مَا دَعَوْنَاهُمْ وَتَوَجَّهْنَا إِلَيْهِمْ إِلَّا لِطَلَبِ الْقُرْبَةِ وَالشَّفَاعَةِ. وَالشَّفَاعَةُ شَفَاعَتَانِ: شَفَاعَةٌ مَنْفِيَّةٌ، وَشَفَاعَةٌ مُثْبَتَةٌ.',
        transliteration:
          "Al-qa'idatuth-thaniyah: annahum yaqulun: ma da'awnahum wa tawajjahna ilayhim illa li-talabil-qurbati wash-shafa'ah. Wash-shafa'atu shafa'atan: shafa'atun manfiyyah, wa shafa'atun muthbatah.",
        englishTranslation:
          'The second rule: they say, “We only call upon them and turn to them to seek nearness and intercession.” Intercession is of two types: negated intercession (sought from other than Allah) and affirmed intercession (sought from Allah alone, with His permission and pleasure).',
        evidenceRef: 'Surah al-Zumar (39:3)',
        evidenceArabic: '﴿مَا نَعْبُدُهُمْ إِلَّا لِيُقَرِّبُونَا إِلَى اللَّهِ زُلْفَى﴾',
        evidenceTranslation: 'We only worship them so that they may bring us nearer to Allah in position.',
        keyPoints: [
          'Affirmed intercession requires two conditions: Allah’s permission for the intercessor and His pleasure with the one receiving it.',
          'Intercession belongs entirely to Allah and is requested directly from Him.',
        ],
        clozeQuestions: [
          {
            id: 'qawaid-3-q1',
            promptEn: 'What are the two categories of intercession (shafa’ah)?',
            arabicTemplate: 'وَالشَّفَاعَةُ شَفَاعَتَانِ: شَفَاعَةٌ ___، وَشَفَاعَةٌ مُثْبَتَةٌ.',
            englishTemplate: 'Intercession is two types: ___ intercession and affirmed intercession.',
            correctOption: 'مَنْفِيَّةٌ',
            options: ['مَنْفِيَّةٌ', 'قَرِيبَةٌ', 'صَغِيرَةٌ', 'ظَاهِرَةٌ'],
            hint: 'Opposite of muthbatah (affirmed).',
            explanation: 'Manfiyyah means negated/rejected—any intercession sought from other than Allah.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Two Types of Intercession',
          instruction: 'Arrange them as stated in the second rule.',
          items: [
            { id: 'sh1', arabic: 'طَلَبُ الْقُرْبَةِ وَالشَّفَاعَةِ', english: 'Claim of seeking nearness and intercession' },
            { id: 'sh2', arabic: 'شَفَاعَةٌ مَنْفِيَّةٌ', english: 'Negated intercession' },
            { id: 'sh3', arabic: 'شَفَاعَةٌ مُثْبَتَةٌ', english: 'Affirmed intercession (with Allah’s permission)' },
          ],
        },
      },
      {
        id: 'qawaid-4',
        number: 4,
        title: 'Rule Three: Diverse Objects of Worship',
        arabicTitle: 'القَاعِدَةُ الثَّالِثَةُ',
        summary: 'The Prophet ﷺ did not differentiate between those who worshipped angels, prophets, saints, trees, or stars.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'الْقَاعِدَةُ الثَّالِثَةُ: أَنَّ النَّبِيَّ ﷺ ظَهَرَ عَلَى أُنَاسٍ مُتَفَرِّقِينَ فِي عِبَادَاتِهِمْ؛ مِنْهُمْ مَنْ يَعْبُدُ الْمَلَائِكَةَ، وَمِنْهُمْ مَنْ يَعْبُدُ الأَنْبِيَاءَ وَالصَّالِحِينَ، وَمِنْهُمْ مَنْ يَعْبُدُ الأَشْجَارَ وَالأَحْجَارَ، فَقَاتَلَهُمْ رَسُولُ اللَّهِ ﷺ وَلَمْ يُفَرِّقْ بَيْنَهُمْ.',
        transliteration:
          "Al-qa'idatuth-thalithah: annan-nabiyya ﷺ zahara 'ala unasin mutafarriqina fi 'ibadatihim; minhum man ya'budul-mala'ikah, wa minhum man ya'budul-anbiya'a was-salihin, wa minhum man ya'budul-ashjara wal-ahjar, fa qatalahum rasulullahi ﷺ wa lam yufarriq baynahum.",
        englishTranslation:
          'The third rule: the Prophet ﷺ appeared among people diverse in what they worshipped—some worshipped angels, some prophets and righteous people, some trees and stones—yet he fought them all without distinguishing between them.',
        evidenceRef: 'Surah al-Anfal (8:39)',
        evidenceArabic: '﴿وَقَاتِلُوهُمْ حَتَّى لَا تَكُونَ فِتْنَةٌ وَيَكُونَ الدِّينُ كُلُّهُ لِلَّهِ﴾',
        evidenceTranslation: 'Fight them until there is no fitnah and the religion, all of it, is for Allah.',
        keyPoints: [
          'The ruling of shirk depends on directing worship away from Allah, not the nobility of the created object.',
        ],
        clozeQuestions: [
          {
            id: 'qawaid-4-q1',
            promptEn: 'Did the Prophet ﷺ distinguish between those worshipping righteous saints versus stones?',
            arabicTemplate: 'فَقَاتَلَهُمْ رَسُولُ اللَّهِ ﷺ وَلَمْ ___ بَيْنَهُمْ.',
            englishTemplate: 'The Messenger of Allah ﷺ opposed them and did not ___ between them.',
            correctOption: 'يُفَرِّقْ',
            options: ['يُفَرِّقْ', 'يَجْمَعْ', 'يَنْظُرْ', 'يَصْبِرْ'],
            hint: 'Means to differentiate or separate.',
            explanation: 'Lam yufarriq baynahum — he made no distinction among them.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Groups Mentioned',
          instruction: 'Place the objects of worship in the sequence listed in Rule Three.',
          items: [
            { id: 'g1', arabic: 'الْمَلَائِكَةُ', english: 'The angels' },
            { id: 'g2', arabic: 'الأَنْبِيَاءُ وَالصَّالِحُونَ', english: 'Prophets and righteous ones' },
            { id: 'g3', arabic: 'الأَشْجَارُ وَالأَحْجَارُ', english: 'Trees and stones' },
          ],
        },
      },
      {
        id: 'qawaid-5',
        number: 5,
        title: 'Rule Four: Ease and Hardship',
        arabicTitle: 'القَاعِدَةُ الرَّابِعَةُ',
        summary: 'Contrasting sincere supplication during calamity with turning away from Allah during ease and distress alike.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'الْقَاعِدَةُ الرَّابِعَةُ: أَنَّ مُشْرِكِي زَمَانِنَا أَغْلَظُ شِرْكًا مِنَ الأَوَّلِينَ؛ لأَنَّ الأَوَّلِينَ يُشْرِكُونَ فِي الرَّخَاءِ وَيُخْلِصُونَ فِي الشِّدَّةِ، وَمُشْرِكُو زَمَانِنَا شِرْكُهُمْ دَائِمٌ فِي الرَّخَاءِ وَالشِّدَّةِ.',
        transliteration:
          "Al-qa'idatur-rabi'ah: anna mushriki zamanina aghlazu shirkan minal-awwalin; li'annal-awwalina yushrikuna fir-rakha'i wa yukhlisuna fish-shiddah, wa mushriku zamanina shirkuhum da'imun fir-rakha'i wash-shiddah.",
        englishTranslation:
          'The fourth rule: the polytheists of later times are graver in their shirk than the earlier ones; for the earlier ones committed shirk in times of ease yet were sincere to Allah in hardship, whereas later ones commit shirk constantly in both ease and hardship.',
        evidenceRef: 'Surah al-Ankabut (29:65)',
        evidenceArabic: '﴿فَإِذَا رَكِبُوا فِي الْفُلْكِ دَعَوُا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾',
        evidenceTranslation: 'And when they board a ship, they supplicate Allah, sincere to Him in religion.',
        keyPoints: [
          'This closing rule brings the entire treatise into sharp practical focus for the believer’s heart.',
        ],
        clozeQuestions: [
          {
            id: 'qawaid-5-q1',
            promptEn: 'How did the earlier polytheists turn to Allah during hardship?',
            arabicTemplate: 'يُشْرِكُونَ فِي الرَّخَاءِ وَيُخْلِصُونَ فِي ___.',
            englishTemplate: 'They committed shirk in ease and were sincere in ___.',
            correctOption: 'الشِّدَّةِ',
            options: ['الشِّدَّةِ', 'السَّفَرِ', 'النَّوْمِ', 'التِّجَارَةِ'],
            hint: 'Opposite of ease (al-rakha’).',
            explanation: 'Al-shiddah means severe hardship or distress, like being caught in a storm at sea.',
          },
        ],
        sequenceChallenge: {
          title: 'Complete the Comparison',
          instruction: 'Order the clauses of the fourth rule accurately.',
          items: [
            { id: 'c1', arabic: 'الأَوَّلُونَ يُشْرِكُونَ فِي الرَّخَاءِ', english: 'Earlier ones erred during ease' },
            { id: 'c2', arabic: 'وَيُخْلِصُونَ فِي الشِّدَّةِ', english: 'And turned sincerely in hardship' },
            { id: 'c3', arabic: 'وَالأَخِيرُونَ شِرْكُهُمْ دَائِمٌ', english: 'Later ones persist in both ease and hardship' },
          ],
        },
      },
    ],
  },
  {
    id: 'nawawi-forty',
    title: 'Al-Arba’un al-Nawawiyyah',
    arabicTitle: 'الأَرْبَعُونَ النَّوَوِيَّةُ',
    author: 'Imam Yahya ibn Sharaf al-Nawawi',
    authorArabic: 'الإمام يحيى بن شرف النووي',
    scholarId: 'al-nawawi',
    discipline: 'Hadith',
    mustawa: 1,
    level: 'Foundational',
    description:
      'Imam al-Nawawi’s treasured collection of concise prophetic narrations forming the bedrock of sincerity, creed, and character.',
    coverImage: MASHRABIYA_LIBRARY_IMAGE,
    motif: 'lattice',
    stages: [
      {
        id: 'nawawi-1',
        number: 1,
        title: 'Hadith 1: Actions Are by Intentions',
        arabicTitle: 'إنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
        summary: 'The cornerstone of sincerity: every deed is weighed by the intention behind it.',
        estimatedMinutes: 5,
        xpReward: 45,
        arabicText:
          'عَنْ أَمِيرِ الْمُؤْمِنِينَ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ».',
        transliteration:
          "An amiril-mu'minin 'Umar ibn al-Khattab (radiyallahu 'anhu) qal: sami'tu rasulallahi ﷺ yaqul: \"Innamal-a'malu bin-niyyat, wa innama li-kullimri'in ma nawa, fa man kanat hijratuhu ilallahi wa rasulihi fa hijratuhu ilallahi wa rasulih.\"",
        englishTranslation:
          'On the authority of Umar ibn al-Khattab (may Allah be pleased with him), who said: I heard the Messenger of Allah ﷺ say: “Actions are only by intentions, and every person shall have only that which they intended. So whoever’s migration was for Allah and His Messenger, then their migration is for Allah and His Messenger.”',
        evidenceRef: 'Sahih al-Bukhari (1) · Sahih Muslim (1907)',
        keyPoints: [
          'Scholars call this hadith one-third of Islamic knowledge because it governs all inward deeds.',
          'A single outward act becomes rewardable worship when purified with sincere intention.',
        ],
        clozeQuestions: [
          {
            id: 'nawawi-1-q1',
            promptEn: 'Fill in the key opening phrase of Hadith 1:',
            arabicTemplate: '«إِنَّمَا الأَعْمَالُ ___، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى».',
            englishTemplate: '“Actions are only by ___, and each person gets what they intended.”',
            correctOption: 'بِالنِّيَّاتِ',
            options: ['بِالنِّيَّاتِ', 'بِالأَمْوَالِ', 'بِالأَقْوَالِ', 'بِالأَزْمَانِ'],
            hint: 'Plural of niyyah (intention).',
            explanation: 'Bin-niyyat establishes that sincerity inside the heart determines the worth of every action.',
          },
        ],
        sequenceChallenge: {
          title: 'Reconstruct the Hadith Opening',
          instruction: 'Select the phrases in the exact sequence spoken by the Prophet ﷺ.',
          items: [
            { id: 'n1-1', arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ', english: 'Actions are by intentions' },
            { id: 'n1-2', arabic: 'وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى', english: 'Each person receives what they intended' },
            { id: 'n1-3', arabic: 'فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ', english: 'Whoever migrated for Allah and His Messenger' },
          ],
        },
      },
      {
        id: 'nawawi-3',
        number: 2,
        title: 'Hadith 3: The Five Pillars of Islam',
        arabicTitle: 'بُنِيَ الإِسْلَامُ عَلَى خَمْسٍ',
        summary: 'The structural foundation upon which the practice of Islam stands.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'عَنْ ابْنِ عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ: «بُنِيَ الإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَحَجِّ الْبَيْتِ، وَصَوْمِ رَمَضَانَ».',
        transliteration:
          "An Ibn 'Umar (radiyallahu 'anhuma) qal: sami'tu rasulallahi ﷺ yaqul: \"Buniyal-Islamu 'ala khams: shahadati an la ilaha illallahu wa anna Muhammadan rasulullah, wa iqamis-salah, wa ita'iz-zakah, wa hajjil-bayt, wa sawmi Ramadan.\"",
        englishTranslation:
          'On the authority of Ibn Umar (may Allah be pleased with them both), who said: I heard the Messenger of Allah ﷺ say: “Islam is built upon five: testifying that there is no deity worthy of worship except Allah and that Muhammad is the Messenger of Allah, establishing the prayer, paying zakat, performing pilgrimage to the House, and fasting Ramadan.”',
        evidenceRef: 'Sahih al-Bukhari (8) · Sahih Muslim (16)',
        keyPoints: [
          'The Prophet ﷺ uses the metaphor of a building resting on five essential columns.',
          'Notice the exact order in Ibn Umar’s narration: Hajj appears before fasting Ramadan.',
        ],
        clozeQuestions: [
          {
            id: 'nawawi-3-q1',
            promptEn: 'Which verb introduces establishing the prayer?',
            arabicTemplate: 'وَ___ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ.',
            englishTemplate: 'And ___ the prayer, and giving the zakat.',
            correctOption: 'إِقَامِ',
            options: ['إِقَامِ', 'تَرْكِ', 'حِفْظِ', 'نِسْيَانِ'],
            hint: 'Means upholding it properly and consistently, not merely performing it.',
            explanation: 'Iqam al-salah means establishing the prayer completely with its conditions, pillars, and humility.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Five Pillars (Ibn Umar’s Narration)',
          instruction: 'Carefully follow the exact order recorded in Hadith 3.',
          items: [
            { id: 'p1', arabic: 'شَهَادَةُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ', english: 'The Two Testimonies' },
            { id: 'p2', arabic: 'إِقَامُ الصَّلَاةِ', english: 'Establishing the prayer' },
            { id: 'p3', arabic: 'إِيتَاءُ الزَّكَاةِ', english: 'Giving zakat' },
            { id: 'p4', arabic: 'حَجُّ الْبَيْتِ', english: 'Pilgrimage to the House' },
            { id: 'p5', arabic: 'صَوْمُ رَمَضَانَ', english: 'Fasting Ramadan' },
          ],
        },
      },
      {
        id: 'nawawi-5',
        number: 3,
        title: 'Hadith 5: Following the Authentic Way',
        arabicTitle: 'مَنْ أَحْدَثَ فِي أَمْرِنَا',
        summary: 'The outward criterion for every deed: conformity to the prophetic guidance.',
        estimatedMinutes: 4,
        xpReward: 40,
        arabicText:
          'عَنْ عَائِشَةَ رَضِيَ اللَّهُ عَنْهَا قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ: «مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ». وَفِي رِوَايَةٍ لِمُسْلِمٍ: «مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ».',
        transliteration:
          "An 'A'ishah (radiyallahu 'anha) qalat: qala rasulullahi ﷺ: \"Man ahdatha fi amrina hadha ma laysa minhu fa huwa radd.\" Wa fi riwayatin li-Muslim: \"Man 'amila 'amalan laysa 'alayhi amruna fa huwa radd.\"",
        englishTranslation:
          'On the authority of Aisha (may Allah be pleased with her), who said: The Messenger of Allah ﷺ said: “Whoever introduces into this matter of ours that which is not from it will have it rejected.” In a narration of Muslim: “Whoever performs a deed not in accordance with our affair will have it rejected.”',
        evidenceRef: 'Sahih al-Bukhari (2697) · Sahih Muslim (1718)',
        keyPoints: [
          'Paired with Hadith 1, these two form the twin conditions for acceptance: sincerity (ikhlas) and following the Sunnah (mutaba‘ah).',
        ],
        clozeQuestions: [
          {
            id: 'nawawi-5-q1',
            promptEn: 'What is the outcome of an invented religious practice?',
            arabicTemplate: 'مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ ___.',
            englishTemplate: 'Whoever introduces into this affair what is not from it, it is ___.',
            correctOption: 'رَدٌّ',
            options: ['رَدٌّ', 'خَيْرٌ', 'عَمَلٌ', 'حَقٌّ'],
            hint: 'Means turned back / rejected.',
            explanation: 'Radd means rejected and unaccepted in the religion.',
          },
        ],
        sequenceChallenge: {
          title: 'Order the Twin Conditions of Accepted Deeds',
          instruction: 'Place the inward and outward criteria in sequence.',
          items: [
            { id: 'a1', arabic: 'الإِخْلَاصُ (إنما الأعمال بالنيات)', english: 'Sincerity (Hadith 1)' },
            { id: 'a2', arabic: 'الْمُتَابَعَةُ (ليس عليه أمرنا)', english: 'Conformity to the Sunnah (Hadith 5)' },
            { id: 'a3', arabic: 'قَبُولُ الْعَمَلِ بِإِذْنِ اللَّهِ', english: 'Acceptance by Allah' },
          ],
        },
      },
      {
        id: 'nawawi-13',
        number: 4,
        title: 'Hadith 13: Love for Your Brother',
        arabicTitle: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ',
        summary: 'True completeness of faith extends outward through genuine goodwill for others.',
        estimatedMinutes: 3,
        xpReward: 40,
        arabicText:
          'عَنْ أَنَسٍ رَضِيَ اللَّهُ عَنْهُ عَنِ النَّبِيِّ ﷺ قَالَ: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ».',
        transliteration:
          "An Anas (radiyallahu 'anhu) 'anin-nabiyyi ﷺ qal: \"La yu'minu ahadukum hatta yuhibba li-akhihi ma yuhibbu li-nafsih.\"",
        englishTranslation:
          'On the authority of Anas (may Allah be pleased with him), from the Prophet ﷺ, who said: “None of you truly believes until he loves for his brother what he loves for himself.”',
        evidenceRef: 'Sahih al-Bukhari (13) · Sahih Muslim (45)',
        keyPoints: [
          'This refers to completeness of faith (kamal al-iman), purifying the heart from envy and selfishness.',
        ],
        clozeQuestions: [
          {
            id: 'nawawi-13-q1',
            promptEn: 'Complete the concise prophetic teaching:',
            arabicTemplate: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ ___.',
            englishTemplate: 'None of you truly believes until he loves for his brother what he loves ___.',
            correctOption: 'لِنَفْسِهِ',
            options: ['لِنَفْسِهِ', 'لِمَالِهِ', 'لِقَوْمِهِ', 'لِاسْمِهِ'],
            hint: 'For his own self.',
            explanation: 'Li-nafsih means "for himself"—measuring goodwill for others by what one desires for oneself.',
          },
        ],
        sequenceChallenge: {
          title: 'Reconstruct Hadith 13',
          instruction: 'Select the clauses in their exact prophetic sequence.',
          items: [
            { id: 'h13-1', arabic: 'لَا يُؤْمِنُ أَحَدُكُمْ', english: 'None of you truly believes' },
            { id: 'h13-2', arabic: 'حَتَّى يُحِبَّ لأَخِيهِ', english: 'until he loves for his brother' },
            { id: 'h13-3', arabic: 'مَا يُحِبُّ لِنَفْسِهِ', english: 'what he loves for himself' },
          ],
        },
      },
      ...NAWAWI_EXTRA_STAGES,
    ],
  },
  TUHFA_BOOK,
  ILBIRI_BOOK,
  PRAYER_BOOK,
  ...ADDITIONAL_BOOKS,
  ...HIGHER_LEVEL_BOOKS,
  ...SELECTED_READINGS,
];

const curriculumOrder = CURRICULUM.flatMap(level=>level.items).filter((item): item is string=>typeof item==='string');
MUTUN_BOOKS.sort((a,b)=>curriculumOrder.indexOf(a.id)-curriculumOrder.indexOf(b.id));

export function findBookAndStage(stageId: string): {
  book: MatnBook;
  stage: MatnBook['stages'][number];
} | null {
  for (const book of MUTUN_BOOKS) {
    const stage = book.stages.find((s) => s.id === stageId);
    if (stage) return { book, stage };
  }
  return null;
}

export function getAllStages() {
  return MUTUN_BOOKS.flatMap((book) =>
    book.stages.map((stage) => ({ book, stage }))
  );
}
