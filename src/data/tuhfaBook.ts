import type { MatnBook } from '../types';

// Complete public-domain classical poem. Arabic sources cross-checked; English aids and exercises remain editorial drafts. Verse numbering follows Alukah; textual variants exist.
export const TUHFA_BOOK: MatnBook = {
  "id": "tuhfat-al-atfal",
  "title": "Tuhfat al-Atfal",
  "arabicTitle": "تُحْفَةُ الْأَطْفَالِ",
  "author": "Shaykh Sulayman al-Jamzuri",
  "authorArabic": "سليمان بن حسين الجمزوري",
  "scholarId": "al-jamzuri",
  "discipline": "Tajwid",
  "mustawa": 2,
  "level": "Foundational",
  "description": "The complete 61-verse classical tajwid poem, arranged in 13 memorization passages with Arabic text, English study aids and interactive exercises.",
  "motif": "lattice",
  "sourceUrl": "https://www.alukah.net/spotlight/1/57837/متن-تحفة-الأطفال-للشيخ-سليمان-الجمزوري-رحمه-الله/",
  "sourceLabel": "Arabic poem · Alukah text",
  "stages": [
    {
      "id": "tuhfa-1",
      "number": 1,
      "title": "Introduction",
      "arabicTitle": "المُقَدِّمَةُ",
      "summary": "Verses 1–5 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "يَقُولُ رَاجِي رَحْمَةِ الْغَفُورِ ۞ دَوْمًا سُلَيْمَانُ هُوَ الْجَمْزُورِي\nالْحَمْدُ لِلَّهِ مُصَلِّيًا عَلَى ۞ مُحَمَّدٍ وَآلِهِ وَمَنْ تَلَا\nوَبَعْدُ هَذَا النَّظْمُ لِلْمُرِيدِ ۞ فِي النُّونِ وَالتَّنْوِينِ وَالْمُدُودِ\nسَمَّيْتُهُ بِتُحْفَةِ الْأَطْفَالِ ۞ عَنْ شَيْخِنَا الْمِيهِيِّ ذِي الْكَمَالِ\nأَرْجُو بِهِ أَنْ يَنْفَعَ الطُّلَّابَا ۞ وَالْأَجْرَ وَالْقَبُولَ وَالثَّوَابَا",
      "transliteration": "Yaqūlu rājī raḥmati l-ghafūr / dawman Sulaymānu huwa l-Jamzūrī\nAl-ḥamdu lillāhi muṣalliyan ʿalā / Muḥammadin wa ālihi wa man talā\nWa baʿdu hādhā n-naẓmu lil-murīd / fī n-nūni wat-tanwīni wal-mudūd\nSammaytuhu bi-Tuḥfati l-Aṭfāl / ʿan shaykhinā l-Mīhiyyi dhī l-kamāl\nArjū bihi an yanfaʿa ṭ-ṭullābā / wal-ajra wal-qabūla wath-thawābā",
      "englishTranslation": "Sulayman al-Jamzuri, always hoping for the mercy of the All-Forgiving, says:\nPraise belongs to Allah; blessings upon Muhammad, his family and whoever recites.\nThis poem is for the student, concerning nun, tanwin and elongations.\nI named it Tuhfat al-Atfal, transmitting from our distinguished teacher al-Mihi.\nI hope that it benefits students, and for reward, acceptance and recompense.",
      "keyPoints": [
        "The author announces nun, tanwin and madd as topics and credits his teacher al-Mihi.",
        "Study the poem with a qualified reciter; these reading aids do not teach oral tajwid."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-1-q1",
          "promptEn": "Complete the title.",
          "arabicTemplate": "سَمَّيْتُهُ بِتُحْفَةِ ___",
          "englishTemplate": "I named it Tuhfat ___.",
          "correctOption": "الْأَطْفَالِ",
          "options": [
            "الْأَطْفَالِ",
            "الْقُرَّاءِ",
            "الطُّلَّابِ",
            "الْعُلَمَاءِ"
          ],
          "hint": "Recall the exact wording in the study passage.",
          "explanation": "The missing wording is الْأَطْفَالِ."
        },
        {
          "id": "tuhfa-1-q2",
          "promptEn": "Complete the announced subjects.",
          "arabicTemplate": "فِي النُّونِ وَالتَّنْوِينِ وَ___",
          "englishTemplate": "Concerning nun, tanwin and ___.",
          "correctOption": "الْمُدُودِ",
          "options": [
            "الْمُدُودِ",
            "الْحُرُوفِ",
            "الْكَلِمَاتِ",
            "الْوُقُوفِ"
          ],
          "hint": "Recall the exact wording in the study passage.",
          "explanation": "The missing wording is الْمُدُودِ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 1–5",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-1-v1",
            "arabic": "يَقُولُ رَاجِي رَحْمَةِ الْغَفُورِ ۞ دَوْمًا سُلَيْمَانُ هُوَ الْجَمْزُورِي",
            "english": "Sulayman al-Jamzuri, always hoping for the mercy of the All-Forgiving, says:"
          },
          {
            "id": "tuhfa-1-v2",
            "arabic": "الْحَمْدُ لِلَّهِ مُصَلِّيًا عَلَى ۞ مُحَمَّدٍ وَآلِهِ وَمَنْ تَلَا",
            "english": "Praise belongs to Allah; blessings upon Muhammad, his family and whoever recites."
          },
          {
            "id": "tuhfa-1-v3",
            "arabic": "وَبَعْدُ هَذَا النَّظْمُ لِلْمُرِيدِ ۞ فِي النُّونِ وَالتَّنْوِينِ وَالْمُدُودِ",
            "english": "This poem is for the student, concerning nun, tanwin and elongations."
          },
          {
            "id": "tuhfa-1-v4",
            "arabic": "سَمَّيْتُهُ بِتُحْفَةِ الْأَطْفَالِ ۞ عَنْ شَيْخِنَا الْمِيهِيِّ ذِي الْكَمَالِ",
            "english": "I named it Tuhfat al-Atfal, transmitting from our distinguished teacher al-Mihi."
          },
          {
            "id": "tuhfa-1-v5",
            "arabic": "أَرْجُو بِهِ أَنْ يَنْفَعَ الطُّلَّابَا ۞ وَالْأَجْرَ وَالْقَبُولَ وَالثَّوَابَا",
            "english": "I hope that it benefits students, and for reward, acceptance and recompense."
          }
        ]
      }
    },
    {
      "id": "tuhfa-2",
      "number": 2,
      "title": "Nun Sakinah, Tanwin & Izhar",
      "arabicTitle": "النُّونُ السَّاكِنَةُ وَالتَّنْوِينُ وَالإِظْهَارُ",
      "summary": "Verses 6–8 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "لِلنُّونِ إِنْ تَسْكُنْ وَلِلتَّنْوِينِ ۞ أَرْبَعُ أَحْكَامٍ فَخُذْ تَبْيِينِي\nفَالْأَوَّلُ الْإِظْهَارُ قَبْلَ أَحْرُفِ ۞ لِلْحَلْقِ سِتٌّ رُتِّبَتْ فَلْتَعْرِفِ\nهَمْزٌ فَهَاءٌ ثُمَّ عَيْنٌ حَاءُ ۞ مُهْمَلَتَانِ ثُمَّ غَيْنٌ خَاءُ",
      "transliteration": "Lin-nūni in taskun walit-tanwīn / arbaʿu aḥkāmin fa-khudh tabyīnī\nFal-awwalu l-iẓhāru qabla aḥruf / lil-ḥalqi sittun ruttibat faltaʿrif\nHamzun fahāʾun thumma ʿaynun ḥāʾ / muhmalatāni thumma ghaynun khāʾ",
      "englishTranslation": "For nun with sukun and for tanwin there are four rules; take my explanation.\nThe first is clear pronunciation before six throat letters, arranged for you to learn.\nHamzah, then ha, then undotted ayn and ha, followed by ghayn and kha.",
      "keyPoints": [
        "The six throat letters are ء هـ ع ح غ خ.",
        "Izhar is clear pronunciation; learn its sound from a teacher."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-2-q1",
          "promptEn": "How many rules are introduced?",
          "arabicTemplate": "___ أَحْكَامٍ فَخُذْ تَبْيِينِي",
          "englishTemplate": "There are ___ rules.",
          "correctOption": "أَرْبَعُ",
          "options": [
            "أَرْبَعُ",
            "ثَلَاثُ",
            "خَمْسُ",
            "سِتُّ"
          ],
          "hint": "Recall the exact wording in the study passage.",
          "explanation": "The missing wording is أَرْبَعُ."
        },
        {
          "id": "tuhfa-2-q2",
          "promptEn": "Name the first rule.",
          "arabicTemplate": "فَالْأَوَّلُ ___ قَبْلَ أَحْرُفِ",
          "englishTemplate": "The first is ___ before letters.",
          "correctOption": "الْإِظْهَارُ",
          "options": [
            "الْإِظْهَارُ",
            "الْإِدْغَامُ",
            "الْإِقْلَابُ",
            "الْإِخْفَاءُ"
          ],
          "hint": "Recall the exact wording in the study passage.",
          "explanation": "The missing wording is الْإِظْهَارُ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 6–8",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-2-v1",
            "arabic": "لِلنُّونِ إِنْ تَسْكُنْ وَلِلتَّنْوِينِ ۞ أَرْبَعُ أَحْكَامٍ فَخُذْ تَبْيِينِي",
            "english": "For nun with sukun and for tanwin there are four rules; take my explanation."
          },
          {
            "id": "tuhfa-2-v2",
            "arabic": "فَالْأَوَّلُ الْإِظْهَارُ قَبْلَ أَحْرُفِ ۞ لِلْحَلْقِ سِتٌّ رُتِّبَتْ فَلْتَعْرِفِ",
            "english": "The first is clear pronunciation before six throat letters, arranged for you to learn."
          },
          {
            "id": "tuhfa-2-v3",
            "arabic": "هَمْزٌ فَهَاءٌ ثُمَّ عَيْنٌ حَاءُ ۞ مُهْمَلَتَانِ ثُمَّ غَيْنٌ خَاءُ",
            "english": "Hamzah, then ha, then undotted ayn and ha, followed by ghayn and kha."
          }
        ]
      }
    },
    {
      "id": "tuhfa-3",
      "number": 3,
      "title": "Idgham: Merging",
      "arabicTitle": "الإِدْغَامُ",
      "summary": "Verses 9–12 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "وَالثَّانِي إِدْغَامٌ بِسِتَّةٍ أَتَتْ ۞ فِي يَرْمَلُونَ عِنْدَهُمْ قَدْ ثَبَتَتْ\nلَكِنَّهَا قِسْمَانِ قِسْمٌ يُدْغَمَا ۞ فِيهِ بِغُنَّةٍ بِيَنْمُو عُلِمَا\nإِلَّا إِذَا كَانَا بِكِلْمَةٍ فَلَا ۞ تُدْغِمْ كَدُنْيَا ثُمَّ صِنْوَانٍ تَلَا\nوَالثَّانِي إِدْغَامٌ بِغَيْرِ غُنَّهْ ۞ فِي اللَّامِ وَالرَّا ثُمَّ كَرِّرَنَّهْ",
      "transliteration": "Wath-thānī idghāmun bi-sittatin atat / fī yarmalūna ʿindahum qad thabatat\nLākinnahā qismāni qismun yudghamā / fīhi bi-ghunnatin bi-yanmū ʿulimā\nIllā idhā kānā bi-kilmatin falā / tudghim ka-dunyā thumma ṣinwānin talā\nWath-thānī idghāmun bi-ghayri ghunnah / fī l-lāmi war-rā thumma karrirannah",
      "englishTranslation": "The second is merging with six letters established in the word yarmalun.\nThey are two groups: one merges with nasal resonance, known by yanmu.\nExcept when both are in one word: do not merge, as in dunya and sinwan.\nThe second is merging without ghunnah, in lam and ra; repeat it.",
      "keyPoints": [
        "The mnemonic يَرْمَلُونَ contains the six letters.",
        "ي ن م و form the group with ghunnah; ل ر form the group without ghunnah.",
        "Study exceptions with a teacher."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-3-q1",
          "promptEn": "Recall the six-letter mnemonic.",
          "arabicTemplate": "فِي ___ عِنْدَهُمْ قَدْ ثَبَتَتْ",
          "englishTemplate": "They are established in ___.",
          "correctOption": "يَرْمَلُونَ",
          "options": [
            "يَرْمَلُونَ",
            "يَنْمُو",
            "نُوحِيهَا",
            "قُطْبُ جَدٍّ"
          ],
          "hint": "Recall the exact wording in the study passage.",
          "explanation": "The missing wording is يَرْمَلُونَ."
        },
        {
          "id": "tuhfa-3-q2",
          "promptEn": "Which letters merge without ghunnah?",
          "arabicTemplate": "فِي ___ ثُمَّ كَرِّرَنَّهْ",
          "englishTemplate": "In ___; repeat it.",
          "correctOption": "اللَّامِ وَالرَّا",
          "options": [
            "اللَّامِ وَالرَّا",
            "الْيَاءِ وَالنُّونِ",
            "الْمِيمِ وَالْوَاوِ",
            "الْبَاءِ وَالْفَاءِ"
          ],
          "hint": "Recall the exact wording in the study passage.",
          "explanation": "The missing wording is اللَّامِ وَالرَّا."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 9–12",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-3-v1",
            "arabic": "وَالثَّانِي إِدْغَامٌ بِسِتَّةٍ أَتَتْ ۞ فِي يَرْمَلُونَ عِنْدَهُمْ قَدْ ثَبَتَتْ",
            "english": "The second is merging with six letters established in the word yarmalun."
          },
          {
            "id": "tuhfa-3-v2",
            "arabic": "لَكِنَّهَا قِسْمَانِ قِسْمٌ يُدْغَمَا ۞ فِيهِ بِغُنَّةٍ بِيَنْمُو عُلِمَا",
            "english": "They are two groups: one merges with nasal resonance, known by yanmu."
          },
          {
            "id": "tuhfa-3-v3",
            "arabic": "إِلَّا إِذَا كَانَا بِكِلْمَةٍ فَلَا ۞ تُدْغِمْ كَدُنْيَا ثُمَّ صِنْوَانٍ تَلَا",
            "english": "Except when both are in one word: do not merge, as in dunya and sinwan."
          },
          {
            "id": "tuhfa-3-v4",
            "arabic": "وَالثَّانِي إِدْغَامٌ بِغَيْرِ غُنَّهْ ۞ فِي اللَّامِ وَالرَّا ثُمَّ كَرِّرَنَّهْ",
            "english": "The second is merging without ghunnah, in lam and ra; repeat it."
          }
        ]
      }
    },
    {
      "id": "tuhfa-4",
      "number": 4,
      "title": "Iqlab & Ikhfa",
      "arabicTitle": "الإِقْلَابُ وَالإِخْفَاءُ",
      "summary": "Verses 13–16 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "وَالثَّالِثُ الْإِقْلَابُ عِنْدَ الْبَاءِ ۞ مِيمًا بِغُنَّةٍ مَعَ الْإِخْفَاءِ\nوَالرَّابِعُ الْإِخْفَاءُ عِنْدَ الْفَاضِلِ ۞ مِنَ الْحُرُوفِ وَاجِبٌ لِلْفَاضِلِ\nفِي خَمْسَةٍ مِنْ بَعْدِ عَشْرٍ رَمْزُهَا ۞ فِي كَلِمِ هَذَا الْبَيْتِ قَدْ ضَمَّنْتُهَا\nصِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا ۞ دُمْ طَيِّبًا زِدْ فِي تُقَى ضَعْ ظَالِمًا",
      "transliteration": "Wath-thālithu l-iqlābu ʿinda l-bāʾ / mīman bi-ghunnatin maʿa l-ikhfāʾ\nWar-rābiʿu l-ikhfāʾu ʿinda l-fāḍil / mina l-ḥurūfi wājibun lil-fāḍil\nFī khamsatin min baʿdi ʿashrin ramzuhā / fī kalimi hādhā l-bayti qad ḍammantuhā\nṢif dhā thanā kam jāda shakhṣun qad samā / dum ṭayyiban zid fī tuqā ḍaʿ ẓālimā",
      "englishTranslation": "The third is conversion before ba, to mim with ghunnah and concealment.\nThe fourth is concealment before the remaining letters, required of the skilled reciter.\nThere are fifteen; I have embedded their symbols in the words of this verse.\nPraise a worthy person; how generous a noble person is! Stay good, increase in piety and humble the oppressor. (Letter mnemonic.)",
      "keyPoints": [
        "Iqlab occurs before ب.",
        "The mnemonic's initial letters are ص ذ ث ك ج ش ق س د ط ز ف ت ض ظ.",
        "Learn the actual sounds orally."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-4-q1",
          "promptEn": "Which letter triggers iqlab?",
          "arabicTemplate": "وَالثَّالِثُ الْإِقْلَابُ عِنْدَ ___",
          "englishTemplate": "The third is conversion before ___.",
          "correctOption": "الْبَاءِ",
          "options": [
            "الْبَاءِ",
            "الْمِيمِ",
            "الْوَاوِ",
            "الْقَافِ"
          ],
          "hint": "Recall the exact wording in the study passage.",
          "explanation": "The missing wording is الْبَاءِ."
        },
        {
          "id": "tuhfa-4-q2",
          "promptEn": "Complete the fourth rule.",
          "arabicTemplate": "وَالرَّابِعُ ___ عِنْدَ الْفَاضِلِ",
          "englishTemplate": "The fourth is ___.",
          "correctOption": "الْإِخْفَاءُ",
          "options": [
            "الْإِخْفَاءُ",
            "الْإِظْهَارُ",
            "الْإِقْلَابُ",
            "الْإِدْغَامُ"
          ],
          "hint": "Recall the exact wording in the study passage.",
          "explanation": "The missing wording is الْإِخْفَاءُ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 13–16",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-4-v1",
            "arabic": "وَالثَّالِثُ الْإِقْلَابُ عِنْدَ الْبَاءِ ۞ مِيمًا بِغُنَّةٍ مَعَ الْإِخْفَاءِ",
            "english": "The third is conversion before ba, to mim with ghunnah and concealment."
          },
          {
            "id": "tuhfa-4-v2",
            "arabic": "وَالرَّابِعُ الْإِخْفَاءُ عِنْدَ الْفَاضِلِ ۞ مِنَ الْحُرُوفِ وَاجِبٌ لِلْفَاضِلِ",
            "english": "The fourth is concealment before the remaining letters, required of the skilled reciter."
          },
          {
            "id": "tuhfa-4-v3",
            "arabic": "فِي خَمْسَةٍ مِنْ بَعْدِ عَشْرٍ رَمْزُهَا ۞ فِي كَلِمِ هَذَا الْبَيْتِ قَدْ ضَمَّنْتُهَا",
            "english": "There are fifteen; I have embedded their symbols in the words of this verse."
          },
          {
            "id": "tuhfa-4-v4",
            "arabic": "صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا ۞ دُمْ طَيِّبًا زِدْ فِي تُقَى ضَعْ ظَالِمًا",
            "english": "Praise a worthy person; how generous a noble person is! Stay good, increase in piety and humble the oppressor. (Letter mnemonic.)"
          }
        ]
      }
    },
    {
      "id": "tuhfa-5",
      "number": 5,
      "title": "Ghunnah & Mim Sakinah",
      "arabicTitle": "الغُنَّةُ وَأَحْكَامُ الْمِيمِ السَّاكِنَةِ",
      "summary": "Verses 17–23 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 8,
      "xpReward": 40,
      "arabicText": "وَغُنَّ مِيمًا ثُمَّ نُونًا شُدِّدَا ۞ وَسَمِّ كُلًّا حَرْفَ غُنَّةٍ بَدَا\nوَالْمِيمُ إِنْ تَسْكُنْ تَجِي قَبْلَ الْهِجَا ۞ لَا أَلِفٍ لَيِّنَةٍ لِذِي الْحِجَا\nأَحْكَامُهَا ثَلَاثَةٌ لِمَنْ ضَبَطْ ۞ إِخْفَاءٌ ادْغَامٌ وَإِظْهَارٌ فَقَطْ\nفَالْأَوَّلُ الْإِخْفَاءُ عِنْدَ الْبَاءِ ۞ وَسَمِّهِ الشَّفْوِيَّ لِلْقُرَّاءِ\nوَالثَّانِي إِدْغَامٌ بِمِثْلِهَا أَتَى ۞ وَسَمِّ إِدْغَامًا صَغِيرًا يَا فَتَى\nوَالثَّالِثُ الْإِظْهَارُ فِي الْبَقِيَّهْ ۞ مِنْ أَحْرُفٍ وَسَمِّهَا شَفْوِيَّهْ\nوَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي ۞ لِقُرْبِهَا وَلِاتِّحَادِ فَاعْرِفِ",
      "transliteration": "Wa ghunna mīman thumma nūnan shuddidā / wa sammi kullan ḥarfa ghunnatin badā\nWal-mīmu in taskun tajī qabla l-hijā / lā alifin layyinatin li-dhī l-ḥijā\nAḥkāmuhā thalāthatun liman ḍabaṭ / ikhfāʾun idghāmun wa iẓhārun faqaṭ\nFal-awwalu l-ikhfāʾu ʿinda l-bāʾ / wa sammihi sh-shafwiyya lil-qurrāʾ\nWath-thānī idghāmun bi-mithlihā atā / wa sammi idghāman ṣaghīran yā fatā\nWath-thālithu l-iẓhāru fī l-baqiyyah / min aḥrufin wa sammihā shafwiyyah\nWaḥdhar ladā wāwin wa fā an takhtafī / li-qurbihā walittiḥādi faʿrif",
      "englishTranslation": "Apply ghunnah to mim and nun when doubled; call each a letter of ghunnah.\nA mim with sukun comes before the alphabetic letters, except the soft alif, for the discerning student.\nIt has three rules: concealment, merging and clear pronunciation.\nThe first is concealment before ba; call it labial concealment for reciters.\nThe second is merging with its identical letter; call it minor merging, young student.\nThe third is clear pronunciation before the other letters; call it labial.\nBeware of concealing it before waw and fa because of closeness or shared articulation.",
      "keyPoints": [
        "Mim sakinah: ikhfa shafawi before ب, idgham before م, izhar shafawi before other letters.",
        "The opening verse concerns nun and mim with shaddah.",
        "Practice the sounds with a qualified reciter."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-5-q1",
          "promptEn": "How many rules apply to mim sakinah?",
          "arabicTemplate": "أَحْكَامُهَا ___ لِمَنْ ضَبَطْ",
          "englishTemplate": "Its rules are ___.",
          "correctOption": "ثَلَاثَةٌ",
          "options": [
            "ثَلَاثَةٌ",
            "أَرْبَعَةٌ",
            "خَمْسَةٌ",
            "سِتَّةٌ"
          ],
          "hint": "Recall the exact wording in the study passage.",
          "explanation": "The missing wording is ثَلَاثَةٌ."
        },
        {
          "id": "tuhfa-5-q2",
          "promptEn": "What causes labial concealment?",
          "arabicTemplate": "فَالْأَوَّلُ الْإِخْفَاءُ عِنْدَ ___",
          "englishTemplate": "The first is concealment before ___.",
          "correctOption": "الْبَاءِ",
          "options": [
            "الْبَاءِ",
            "الْوَاوِ",
            "الْفَاءِ",
            "الْمِيمِ"
          ],
          "hint": "Recall the exact wording in the study passage.",
          "explanation": "The missing wording is الْبَاءِ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 17–23",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-5-v1",
            "arabic": "وَغُنَّ مِيمًا ثُمَّ نُونًا شُدِّدَا ۞ وَسَمِّ كُلًّا حَرْفَ غُنَّةٍ بَدَا",
            "english": "Apply ghunnah to mim and nun when doubled; call each a letter of ghunnah."
          },
          {
            "id": "tuhfa-5-v2",
            "arabic": "وَالْمِيمُ إِنْ تَسْكُنْ تَجِي قَبْلَ الْهِجَا ۞ لَا أَلِفٍ لَيِّنَةٍ لِذِي الْحِجَا",
            "english": "A mim with sukun comes before the alphabetic letters, except the soft alif, for the discerning student."
          },
          {
            "id": "tuhfa-5-v3",
            "arabic": "أَحْكَامُهَا ثَلَاثَةٌ لِمَنْ ضَبَطْ ۞ إِخْفَاءٌ ادْغَامٌ وَإِظْهَارٌ فَقَطْ",
            "english": "It has three rules: concealment, merging and clear pronunciation."
          },
          {
            "id": "tuhfa-5-v4",
            "arabic": "فَالْأَوَّلُ الْإِخْفَاءُ عِنْدَ الْبَاءِ ۞ وَسَمِّهِ الشَّفْوِيَّ لِلْقُرَّاءِ",
            "english": "The first is concealment before ba; call it labial concealment for reciters."
          },
          {
            "id": "tuhfa-5-v5",
            "arabic": "وَالثَّانِي إِدْغَامٌ بِمِثْلِهَا أَتَى ۞ وَسَمِّ إِدْغَامًا صَغِيرًا يَا فَتَى",
            "english": "The second is merging with its identical letter; call it minor merging, young student."
          },
          {
            "id": "tuhfa-5-v6",
            "arabic": "وَالثَّالِثُ الْإِظْهَارُ فِي الْبَقِيَّهْ ۞ مِنْ أَحْرُفٍ وَسَمِّهَا شَفْوِيَّهْ",
            "english": "The third is clear pronunciation before the other letters; call it labial."
          },
          {
            "id": "tuhfa-5-v7",
            "arabic": "وَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي ۞ لِقُرْبِهَا وَلِاتِّحَادِ فَاعْرِفِ",
            "english": "Beware of concealing it before waw and fa because of closeness or shared articulation."
          }
        ]
      }
    },
    {
      "id": "tuhfa-6",
      "number": 6,
      "title": "Sun and Moon Letters; Lam of the Verb",
      "arabicTitle": "لَامُ أَلْ وَلَامُ الْفِعْلِ",
      "summary": "Verses 24–29 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 7,
      "xpReward": 40,
      "arabicText": "لِلَامِ أَلْ حَالَانِ قَبْلَ الْأَحْرُفِ ۞ أُولَاهُمَا إِظْهَارُهَا فَلْتَعْرِفِ\nقَبْلَ أَرْبَعٍ مَعْ عَشْرَةٍ خُذْ عِلْمَهُ ۞ مِنِ ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ\nثَانِيهِمَا إِدْغَامُهَا فِي أَرْبَعِ ۞ وَعَشْرَةٍ أَيْضًا وَرَمْزَهَا فَعِ\nطِبْ ثُمَّ صِلْ رَحِمًا تَفُزْ ضِفْ ذَا نِعَمْ ۞ دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ\nوَاللَّامُ الْأُولَى سَمِّهَا قَمَرِيَّهْ ۞ وَاللَّامُ الْأُخْرَى سَمِّهَا شَمْسِيَّهْ\nوَأَظْهِرَنَّ لَامَ فِعْلٍ مُطْلَقَا ۞ فِي نَحْوِ قُلْ نَعَمْ وَقُلْنَا وَالْتَقَى",
      "transliteration": "Li-lāmi al ḥālāni qabla l-aḥruf / ūlāhumā iẓhāruhā faltaʿrif\nQabla arbaʿin maʿ ʿashratin khudh ʿilmahu / mini ibghi ḥajjaka wa khaf ʿaqīmahu\nThānīhimā idghāmuhā fī arbaʿ / wa ʿashratin ayḍan wa ramzahā faʿi\nṬib thumma ṣil raḥiman tafuz ḍif dhā niʿam / daʿ sūʾa ẓannin zur sharīfan lil-karam\nWal-lāmu l-ūlā sammihā qamariyyah / wal-lāmu l-ukhrā sammihā shamsiyyah\nWa aẓhiranna lāma fiʿlin muṭlaqā / fī naḥwi qul naʿam wa qulnā waltaqā",
      "englishTranslation": "The lam of the definite article has two cases before letters; the first is its clear pronunciation.\nBefore fourteen letters; learn them from the mnemonic: ibghi hajjaka wa khaf aqimah.\nThe second is merging it into fourteen letters as well; memorize their mnemonic.\nBe good, maintain kinship and succeed; host a blessed person. Leave suspicion and visit an honorable person for generosity. (Letter mnemonic.)\nCall the first lam lunar and the other lam solar.\nPronounce the lam of a verb clearly, as in qul naʿam, qulnā and iltaqā.",
      "keyPoints": [
        "Each group contains fourteen letters. Lunar lam is pronounced; solar lam merges into the following letter.",
        "In verse 29, the general rule for a verb's lam has exceptions before another lam or ra; study these with a qualified reciter.",
        "The initials in the mnemonic verses are memory aids, not Quranic quotations."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-6-q1",
          "promptEn": "What is the first lam called?",
          "arabicTemplate": "وَاللَّامُ الْأُولَى سَمِّهَا ___",
          "englishTemplate": "Call the first lam ___.",
          "correctOption": "قَمَرِيَّهْ",
          "options": [
            "قَمَرِيَّهْ",
            "شَمْسِيَّهْ",
            "شَفْوِيَّهْ",
            "حَلْقِيَّهْ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is قَمَرِيَّهْ."
        },
        {
          "id": "tuhfa-6-q2",
          "promptEn": "What is the second lam called?",
          "arabicTemplate": "وَاللَّامُ الْأُخْرَى سَمِّهَا ___",
          "englishTemplate": "Call the other lam ___.",
          "correctOption": "شَمْسِيَّهْ",
          "options": [
            "شَمْسِيَّهْ",
            "قَمَرِيَّهْ",
            "شَفْوِيَّهْ",
            "حَلْقِيَّهْ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is شَمْسِيَّهْ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 24–29",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-6-v1",
            "arabic": "لِلَامِ أَلْ حَالَانِ قَبْلَ الْأَحْرُفِ ۞ أُولَاهُمَا إِظْهَارُهَا فَلْتَعْرِفِ",
            "english": "The lam of the definite article has two cases before letters; the first is its clear pronunciation."
          },
          {
            "id": "tuhfa-6-v2",
            "arabic": "قَبْلَ أَرْبَعٍ مَعْ عَشْرَةٍ خُذْ عِلْمَهُ ۞ مِنِ ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ",
            "english": "Before fourteen letters; learn them from the mnemonic: ibghi hajjaka wa khaf aqimah."
          },
          {
            "id": "tuhfa-6-v3",
            "arabic": "ثَانِيهِمَا إِدْغَامُهَا فِي أَرْبَعِ ۞ وَعَشْرَةٍ أَيْضًا وَرَمْزَهَا فَعِ",
            "english": "The second is merging it into fourteen letters as well; memorize their mnemonic."
          },
          {
            "id": "tuhfa-6-v4",
            "arabic": "طِبْ ثُمَّ صِلْ رَحِمًا تَفُزْ ضِفْ ذَا نِعَمْ ۞ دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ",
            "english": "Be good, maintain kinship and succeed; host a blessed person. Leave suspicion and visit an honorable person for generosity. (Letter mnemonic.)"
          },
          {
            "id": "tuhfa-6-v5",
            "arabic": "وَاللَّامُ الْأُولَى سَمِّهَا قَمَرِيَّهْ ۞ وَاللَّامُ الْأُخْرَى سَمِّهَا شَمْسِيَّهْ",
            "english": "Call the first lam lunar and the other lam solar."
          },
          {
            "id": "tuhfa-6-v6",
            "arabic": "وَأَظْهِرَنَّ لَامَ فِعْلٍ مُطْلَقَا ۞ فِي نَحْوِ قُلْ نَعَمْ وَقُلْنَا وَالْتَقَى",
            "english": "Pronounce the lam of a verb clearly, as in qul naʿam, qulnā and iltaqā."
          }
        ]
      }
    },
    {
      "id": "tuhfa-7",
      "number": 7,
      "title": "Identical, Close and Related Letters",
      "arabicTitle": "الْمِثْلَانِ وَالْمُتَقَارِبَانِ وَالْمُتَجَانِسَانِ",
      "summary": "Verses 30–34 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "إِنْ فِي الصِّفَاتِ وَالْمَخَارِجِ اتَّفَقْ ۞ حَرْفَانِ فَالْمِثْلَانِ فِيهِمَا أَحَقْ\nوَإِنْ يَكُونَا مَخْرَجًا تَقَارَبَا ۞ وَفِي الصِّفَاتِ اخْتَلَفَا يُلَقَّبَا\nمُتَقَارِبَيْنِ أَوْ يَكُونَا اتَّفَقَا ۞ فِي مَخْرَجٍ دُونَ الصِّفَاتِ حُقِّقَا\nبِالْمُتَجَانِسَيْنِ ثُمَّ إِنْ سَكَنْ ۞ أَوَّلُ كُلٍّ فَالصَّغِيرَ سَمِّيَنْ\nأَوْ حُرِّكَ الْحَرْفَانِ فِي كُلٍّ فَقُلْ ۞ كُلٌّ كَبِيرٌ وَافْهَمَنْهُ بِالْمُثُلْ",
      "transliteration": "In fī ṣ-ṣifāti wal-makhāriji ttafaq / ḥarfāni fal-mithlāni fīhimā aḥaqq\nWa in yakūnā makhrajan taqārabā / wa fī ṣ-ṣifāti khtalafā yulaqqabā\nMutaqāribayni aw yakūnā ttafaqā / fī makhrajin dūna ṣ-ṣifāti ḥuqqiqā\nBil-mutajānisayni thumma in sakan / awwalu kullin faṣ-ṣaghīra sammiyan\nAw ḥurrika l-ḥarfāni fī kullin faqul / kullun kabīrun wafhamanhu bil-muthul",
      "englishTranslation": "If two letters agree in their qualities and articulation points, they are called identical.\nIf their articulation points are close and their qualities differ, they are named\nclose letters; or if they share an articulation point but not the qualities, they are identified\nas related letters. If the first letter of a pair has sukun, call it the minor type.\nIf both letters have vowels, call it the major type; understand it through examples.",
      "keyPoints": [
        "This section introduces relationships by makhraj (articulation point) and sifah (quality).",
        "The minor type has a first letter with sukun; the major type has two vowelled letters.",
        "The classification does not mean every pair undergoes idgham in every reading."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-7-q1",
          "promptEn": "Letters identical in articulation and qualities are called what?",
          "arabicTemplate": "حَرْفَانِ فَ___ فِيهِمَا أَحَقْ",
          "englishTemplate": "Two such letters are ___.",
          "correctOption": "الْمِثْلَانِ",
          "options": [
            "الْمِثْلَانِ",
            "الْمُتَقَارِبَانِ",
            "الْمُتَجَانِسَانِ",
            "الْمَدَّانِ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is الْمِثْلَانِ."
        },
        {
          "id": "tuhfa-7-q2",
          "promptEn": "Which type has a first letter with sukun?",
          "arabicTemplate": "أَوَّلُ كُلٍّ فَ___ سَمِّيَنْ",
          "englishTemplate": "Name it the ___ type.",
          "correctOption": "الصَّغِيرَ",
          "options": [
            "الصَّغِيرَ",
            "الْكَبِيرَ",
            "الطَّبِيعِيَّ",
            "الْفَرْعِيَّ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is الصَّغِيرَ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 30–34",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-7-v1",
            "arabic": "إِنْ فِي الصِّفَاتِ وَالْمَخَارِجِ اتَّفَقْ ۞ حَرْفَانِ فَالْمِثْلَانِ فِيهِمَا أَحَقْ",
            "english": "If two letters agree in their qualities and articulation points, they are called identical."
          },
          {
            "id": "tuhfa-7-v2",
            "arabic": "وَإِنْ يَكُونَا مَخْرَجًا تَقَارَبَا ۞ وَفِي الصِّفَاتِ اخْتَلَفَا يُلَقَّبَا",
            "english": "If their articulation points are close and their qualities differ, they are named"
          },
          {
            "id": "tuhfa-7-v3",
            "arabic": "مُتَقَارِبَيْنِ أَوْ يَكُونَا اتَّفَقَا ۞ فِي مَخْرَجٍ دُونَ الصِّفَاتِ حُقِّقَا",
            "english": "close letters; or if they share an articulation point but not the qualities, they are identified"
          },
          {
            "id": "tuhfa-7-v4",
            "arabic": "بِالْمُتَجَانِسَيْنِ ثُمَّ إِنْ سَكَنْ ۞ أَوَّلُ كُلٍّ فَالصَّغِيرَ سَمِّيَنْ",
            "english": "as related letters. If the first letter of a pair has sukun, call it the minor type."
          },
          {
            "id": "tuhfa-7-v5",
            "arabic": "أَوْ حُرِّكَ الْحَرْفَانِ فِي كُلٍّ فَقُلْ ۞ كُلٌّ كَبِيرٌ وَافْهَمَنْهُ بِالْمُثُلْ",
            "english": "If both letters have vowels, call it the major type; understand it through examples."
          }
        ]
      }
    },
    {
      "id": "tuhfa-8",
      "number": 8,
      "title": "Natural and Secondary Madd",
      "arabicTitle": "الْمَدُّ الْأَصْلِيُّ وَالْفَرْعِيُّ",
      "summary": "Verses 35–38 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "وَالْمَدُّ أَصْلِيٌّ وَفَرْعِيٌّ لَهُ ۞ وَسَمِّ أَوَّلًا طَبِيعِيًّا وَهُو\nمَا لَا تَوَقُّفٌ لَهُ عَلَى سَبَبْ ۞ وَلَا بِدُونِهِ الْحُرُوفُ تُجْتَلَبْ\nبَلْ أَيُّ حَرْفٍ غَيْرُ هَمْزٍ أَوْ سُكُونْ ۞ جَا بَعْدَ مَدٍّ فَالطَّبِيعِيَّ يَكُونْ\nوَالْآخَرُ الْفَرْعِيُّ مَوْقُوفٌ عَلَى ۞ سَبَبْ كَهَمْزٍ أَوْ سُكُونٍ مُسْجَلَا",
      "transliteration": "Wal-maddu aṣliyyun wa farʿiyyun lahu / wa sammi awwalan ṭabīʿiyyan wa huwa\nMā lā tawaqqufun lahu ʿalā sabab / wa lā bidūnihi l-ḥurūfu tujtlab\nBal ayyu ḥarfin ghayru hamzin aw sukūn / jā baʿda maddin faṭ-ṭabīʿiyya yakūn\nWal-ākharu l-farʿiyyu mawqūfun ʿalā / sabab ka-hamzin aw sukūnin musjalā",
      "englishTranslation": "Elongation is primary and secondary; call the first natural. It is\nthat which depends on no additional cause, and without which its letters cannot be realized.\nRather, when any letter other than hamzah or sukun follows a madd letter, the madd is natural.\nThe other, secondary madd, depends upon a cause such as hamzah or sukun.",
      "keyPoints": [
        "Madd means elongation. Natural madd is distinguished from madd caused by hamzah or sukun.",
        "Use a qualified teacher to learn the durations and how the rules apply in your riwayah."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-8-q1",
          "promptEn": "What is primary madd called?",
          "arabicTemplate": "وَسَمِّ أَوَّلًا ___ وَهُو",
          "englishTemplate": "Call the first ___.",
          "correctOption": "طَبِيعِيًّا",
          "options": [
            "طَبِيعِيًّا",
            "فَرْعِيًّا",
            "لَازِمًا",
            "بَدَلًا"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is طَبِيعِيًّا."
        },
        {
          "id": "tuhfa-8-q2",
          "promptEn": "What are the two causes named?",
          "arabicTemplate": "سَبَبْ كَهَمْزٍ أَوْ ___ مُسْجَلَا",
          "englishTemplate": "A cause such as hamzah or ___.",
          "correctOption": "سُكُونٍ",
          "options": [
            "سُكُونٍ",
            "تَنْوِينٍ",
            "غُنَّةٍ",
            "إِظْهَارٍ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is سُكُونٍ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 35–38",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-8-v1",
            "arabic": "وَالْمَدُّ أَصْلِيٌّ وَفَرْعِيٌّ لَهُ ۞ وَسَمِّ أَوَّلًا طَبِيعِيًّا وَهُو",
            "english": "Elongation is primary and secondary; call the first natural. It is"
          },
          {
            "id": "tuhfa-8-v2",
            "arabic": "مَا لَا تَوَقُّفٌ لَهُ عَلَى سَبَبْ ۞ وَلَا بِدُونِهِ الْحُرُوفُ تُجْتَلَبْ",
            "english": "that which depends on no additional cause, and without which its letters cannot be realized."
          },
          {
            "id": "tuhfa-8-v3",
            "arabic": "بَلْ أَيُّ حَرْفٍ غَيْرُ هَمْزٍ أَوْ سُكُونْ ۞ جَا بَعْدَ مَدٍّ فَالطَّبِيعِيَّ يَكُونْ",
            "english": "Rather, when any letter other than hamzah or sukun follows a madd letter, the madd is natural."
          },
          {
            "id": "tuhfa-8-v4",
            "arabic": "وَالْآخَرُ الْفَرْعِيُّ مَوْقُوفٌ عَلَى ۞ سَبَبْ كَهَمْزٍ أَوْ سُكُونٍ مُسْجَلَا",
            "english": "The other, secondary madd, depends upon a cause such as hamzah or sukun."
          }
        ]
      }
    },
    {
      "id": "tuhfa-9",
      "number": 9,
      "title": "Madd and Lin Letters",
      "arabicTitle": "حُرُوفُ الْمَدِّ وَاللِّينِ",
      "summary": "Verses 39–41 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "حُرُوفُهُ ثَلَاثَةٌ فَعِيهَا ۞ مِنْ لَفْظِ وَايٍ وَهْيَ فِي نُوحِيهَا\nوَالْكَسْرُ قَبْلَ الْيَا وَقَبْلَ الْوَاوِ ضَمْ ۞ شَرْطٌ وَفَتْحٌ قَبْلَ أَلْفٍ يُلْتَزَمْ\nوَاللِّينُ مِنْهَا الْيَا وَوَاوٌ سُكِّنَا ۞ إِنِ انْفِتَاحٌ قَبْلَ كُلٍّ أُعْلِنَا",
      "transliteration": "Ḥurūfuhu thalāthatun faʿīhā / min lafẓi wāyin wahya fī nūḥīhā\nWal-kasru qabla l-yā wa qabla l-wāwi ḍam / sharṭun wa fatḥun qabla alfin yultazam\nWal-līnu minhā l-yā wa wāwun sukkinā / ini nfitāḥun qabla kullin uʿlinā",
      "englishTranslation": "Its letters are three; remember them from wāy, and they are contained in nūḥīhā.\nKasrah before ya, dammah before waw, and fathah before alif are required conditions.\nThe soft letters are ya and waw with sukun when each is preceded by fathah.",
      "keyPoints": [
        "The madd letters are alif, waw with sukun preceded by dammah, and ya with sukun preceded by kasrah.",
        "Waw and ya with sukun preceded by fathah are lin letters."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-9-q1",
          "promptEn": "How many letters of madd are there?",
          "arabicTemplate": "حُرُوفُهُ ___ فَعِيهَا",
          "englishTemplate": "Its letters are ___.",
          "correctOption": "ثَلَاثَةٌ",
          "options": [
            "ثَلَاثَةٌ",
            "أَرْبَعَةٌ",
            "خَمْسَةٌ",
            "سِتَّةٌ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is ثَلَاثَةٌ."
        },
        {
          "id": "tuhfa-9-q2",
          "promptEn": "Complete the mnemonic in the poem.",
          "arabicTemplate": "وَهْيَ فِي ___",
          "englishTemplate": "They are in ___.",
          "correctOption": "نُوحِيهَا",
          "options": [
            "نُوحِيهَا",
            "يَرْمَلُونَ",
            "يَنْمُو",
            "حَيٍّ طَاهِرٍ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is نُوحِيهَا."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 39–41",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-9-v1",
            "arabic": "حُرُوفُهُ ثَلَاثَةٌ فَعِيهَا ۞ مِنْ لَفْظِ وَايٍ وَهْيَ فِي نُوحِيهَا",
            "english": "Its letters are three; remember them from wāy, and they are contained in nūḥīhā."
          },
          {
            "id": "tuhfa-9-v2",
            "arabic": "وَالْكَسْرُ قَبْلَ الْيَا وَقَبْلَ الْوَاوِ ضَمْ ۞ شَرْطٌ وَفَتْحٌ قَبْلَ أَلْفٍ يُلْتَزَمْ",
            "english": "Kasrah before ya, dammah before waw, and fathah before alif are required conditions."
          },
          {
            "id": "tuhfa-9-v3",
            "arabic": "وَاللِّينُ مِنْهَا الْيَا وَوَاوٌ سُكِّنَا ۞ إِنِ انْفِتَاحٌ قَبْلَ كُلٍّ أُعْلِنَا",
            "english": "The soft letters are ya and waw with sukun when each is preceded by fathah."
          }
        ]
      }
    },
    {
      "id": "tuhfa-10",
      "number": 10,
      "title": "The Rulings of Madd",
      "arabicTitle": "أَحْكَامُ الْمَدِّ",
      "summary": "Verses 42–47 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 7,
      "xpReward": 40,
      "arabicText": "لِلْمَدِّ أَحْكَامٌ ثَلَاثَةٌ تَدُومْ ۞ وَهْيَ الْوُجُوبُ وَالْجَوَازُ وَاللُّزُومْ\nفَوَاجِبٌ إِنْ جَاءَ هَمْزٌ بَعْدَ مَدْ ۞ فِي كِلْمَةٍ وَذَا بِمُتَّصِلٍ يُعَدْ\nوَجَائِزٌ مَدٌّ وَقَصْرٌ إِنْ فُصِلْ ۞ كُلٌّ بِكِلْمَةٍ وَهَذَا الْمُنْفَصِلْ\nوَمِثْلُ ذَا إِنْ عَرَضَ السُّكُونُ ۞ وَقْفًا كَتَعْلَمُونَ نَسْتَعِينُ\nأَوْ قُدِّمَ الْهَمْزُ عَلَى الْمَدِّ وَذَا ۞ بَدَلْ كَآمَنُوا وَإِيمَانًا خُذَا\nوَلَازِمٌ إِنِ السُّكُونُ أُصِّلَا ۞ وَصْلًا وَوَقْفًا بَعْدَ مَدٍّ طُوِّلَا",
      "transliteration": "Lil-maddi aḥkāmun thalāthatun tadūm / wahya l-wujūbu wal-jawāzu wal-luzūm\nFa-wājibun in jāʾa hamzun baʿda madd / fī kilmatin wa dhā bimuttaṣilin yuʿad\nWa jāʾizun maddun wa qaṣrun in fuṣil / kullun bikilmatin wa hādhā l-munfaṣil\nWa mithlu dhā in ʿaraḍa s-sukūnu / waqfan kataʿlamūna nastaʿīn\nAw quddima l-hamzu ʿala l-maddi wa dhā / badal ka-āmanū wa īmānan khudhā\nWa lāzimun ini s-sukūnu uṣṣilā / waṣlan wa waqfan baʿda maddin ṭuwwilā",
      "englishTranslation": "Madd has three enduring rulings: obligatory, permissible and necessary.\nIt is obligatory when hamzah follows madd within one word; this is called connected madd.\nLengthening and shortening are permissible if each is in a separate word; this is separated madd.\nLikewise when sukun occurs temporarily on stopping, as in taʿlamun and nastaʿin.\nOr hamzah comes before madd; this is badal, as in āmanū and īmānan.\nMadd is necessary when a permanent sukun follows it in both continuation and stopping.",
      "keyPoints": [
        "Muttaṣil has hamzah in the same word; munfaṣil has it in the next word.",
        "Temporary sukun at a stop is different from permanent sukun.",
        "The modes of elongation and shortening depend on the established narration and transmission; learn their lengths orally."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-10-q1",
          "promptEn": "What is madd followed by hamzah in the same word called?",
          "arabicTemplate": "فِي كِلْمَةٍ وَذَا بِ___ يُعَدْ",
          "englishTemplate": "In one word; it is termed ___.",
          "correctOption": "مُتَّصِلٍ",
          "options": [
            "مُتَّصِلٍ",
            "مُنْفَصِلٍ",
            "بَدَلٍ",
            "طَبِيعِيٍّ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is مُتَّصِلٍ."
        },
        {
          "id": "tuhfa-10-q2",
          "promptEn": "Name the madd preceded by hamzah.",
          "arabicTemplate": "أَوْ قُدِّمَ الْهَمْزُ عَلَى الْمَدِّ وَذَا ___",
          "englishTemplate": "When hamzah precedes madd, this is ___.",
          "correctOption": "بَدَلْ",
          "options": [
            "بَدَلْ",
            "مُتَّصِلْ",
            "مُنْفَصِلْ",
            "لِينْ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is بَدَلْ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 42–47",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-10-v1",
            "arabic": "لِلْمَدِّ أَحْكَامٌ ثَلَاثَةٌ تَدُومْ ۞ وَهْيَ الْوُجُوبُ وَالْجَوَازُ وَاللُّزُومْ",
            "english": "Madd has three enduring rulings: obligatory, permissible and necessary."
          },
          {
            "id": "tuhfa-10-v2",
            "arabic": "فَوَاجِبٌ إِنْ جَاءَ هَمْزٌ بَعْدَ مَدْ ۞ فِي كِلْمَةٍ وَذَا بِمُتَّصِلٍ يُعَدْ",
            "english": "It is obligatory when hamzah follows madd within one word; this is called connected madd."
          },
          {
            "id": "tuhfa-10-v3",
            "arabic": "وَجَائِزٌ مَدٌّ وَقَصْرٌ إِنْ فُصِلْ ۞ كُلٌّ بِكِلْمَةٍ وَهَذَا الْمُنْفَصِلْ",
            "english": "Lengthening and shortening are permissible if each is in a separate word; this is separated madd."
          },
          {
            "id": "tuhfa-10-v4",
            "arabic": "وَمِثْلُ ذَا إِنْ عَرَضَ السُّكُونُ ۞ وَقْفًا كَتَعْلَمُونَ نَسْتَعِينُ",
            "english": "Likewise when sukun occurs temporarily on stopping, as in taʿlamun and nastaʿin."
          },
          {
            "id": "tuhfa-10-v5",
            "arabic": "أَوْ قُدِّمَ الْهَمْزُ عَلَى الْمَدِّ وَذَا ۞ بَدَلْ كَآمَنُوا وَإِيمَانًا خُذَا",
            "english": "Or hamzah comes before madd; this is badal, as in āmanū and īmānan."
          },
          {
            "id": "tuhfa-10-v6",
            "arabic": "وَلَازِمٌ إِنِ السُّكُونُ أُصِّلَا ۞ وَصْلًا وَوَقْفًا بَعْدَ مَدٍّ طُوِّلَا",
            "english": "Madd is necessary when a permanent sukun follows it in both continuation and stopping."
          }
        ]
      }
    },
    {
      "id": "tuhfa-11",
      "number": 11,
      "title": "Four Types of Madd Lazim",
      "arabicTitle": "أَقْسَامُ الْمَدِّ اللَّازِمِ",
      "summary": "Verses 48–52 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "أَقْسَامُ لَازِمٍ لَدَيْهِمْ أَرْبَعَهْ ۞ وَتِلْكَ كِلْمِيٌّ وَحَرْفِيٌّ مَعَهْ\nكِلَاهُمَا مُخَفَّفٌ مُثَقَّلُ ۞ فَهَذِهِ أَرْبَعَةٌ تُفَصَّلُ\nفَإِنْ بِكِلْمَةٍ سُكُونٌ اجْتَمَعْ ۞ مَعْ حَرْفِ مَدٍّ فَهْوَ كِلْمِيٌّ وَقَعْ\nأَوْ فِي ثُلَاثِيِّ الْحُرُوفِ وُجِدَا ۞ وَالْمَدُّ وَسْطُهُ فَحَرْفِيٌّ بَدَا\nكِلَاهُمَا مُثَقَّلٌ إِنْ أُدْغِمَا ۞ مُخَفَّفٌ كُلٌّ إِذَا لَمْ يُدْغَمَا",
      "transliteration": "Aqsāmu lāzimin ladayhim arbaʿah / wa tilka kilmiyyun wa ḥarfiyyun maʿah\nKilāhumā mukhaffafun muthaqqalu / fa-hādhihi arbaʿatun tufaṣṣalu\nFa-in bikilmatin sukūnun ijtamaʿ / maʿ ḥarfi maddin fahuwa kilmiyyun waqaʿ\nAw fī thulāthiyyi l-ḥurūfi wujidā / wal-maddu wasṭuhu faḥarfiyyun badā\nKilāhumā muthaqqalun in udghimā / mukhaffafun kullun idhā lam yudghamā",
      "englishTranslation": "The categories of necessary madd are four: word-based and letter-based.\nBoth have a light and a heavy type; these are the four to be detailed.\nWhen sukun occurs with a madd letter in a word, it is word-based madd.\nIf they occur in a letter spelled with three letters, with madd in its middle, it is letter-based.\nEither is heavy when merging occurs and light when merging does not occur.",
      "keyPoints": [
        "The two distinctions (word/letter and heavy/light) create four kinds of madd lazim.",
        "In the text, tathqil corresponds to merging, takhfif to the absence of merging."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-11-q1",
          "promptEn": "How many categories are listed?",
          "arabicTemplate": "أَقْسَامُ لَازِمٍ لَدَيْهِمْ ___",
          "englishTemplate": "The categories of necessary madd are ___.",
          "correctOption": "أَرْبَعَهْ",
          "options": [
            "أَرْبَعَهْ",
            "ثَلَاثَهْ",
            "خَمْسَهْ",
            "سِتَّهْ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is أَرْبَعَهْ."
        },
        {
          "id": "tuhfa-11-q2",
          "promptEn": "What is the contrasting category to mukhaffaf?",
          "arabicTemplate": "كِلَاهُمَا مُخَفَّفٌ ___",
          "englishTemplate": "Both are light or ___.",
          "correctOption": "مُثَقَّلُ",
          "options": [
            "مُثَقَّلُ",
            "مُتَّصِلُ",
            "مُنْفَصِلُ",
            "طَبِيعِيٌّ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is مُثَقَّلُ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 48–52",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-11-v1",
            "arabic": "أَقْسَامُ لَازِمٍ لَدَيْهِمْ أَرْبَعَهْ ۞ وَتِلْكَ كِلْمِيٌّ وَحَرْفِيٌّ مَعَهْ",
            "english": "The categories of necessary madd are four: word-based and letter-based."
          },
          {
            "id": "tuhfa-11-v2",
            "arabic": "كِلَاهُمَا مُخَفَّفٌ مُثَقَّلُ ۞ فَهَذِهِ أَرْبَعَةٌ تُفَصَّلُ",
            "english": "Both have a light and a heavy type; these are the four to be detailed."
          },
          {
            "id": "tuhfa-11-v3",
            "arabic": "فَإِنْ بِكِلْمَةٍ سُكُونٌ اجْتَمَعْ ۞ مَعْ حَرْفِ مَدٍّ فَهْوَ كِلْمِيٌّ وَقَعْ",
            "english": "When sukun occurs with a madd letter in a word, it is word-based madd."
          },
          {
            "id": "tuhfa-11-v4",
            "arabic": "أَوْ فِي ثُلَاثِيِّ الْحُرُوفِ وُجِدَا ۞ وَالْمَدُّ وَسْطُهُ فَحَرْفِيٌّ بَدَا",
            "english": "If they occur in a letter spelled with three letters, with madd in its middle, it is letter-based."
          },
          {
            "id": "tuhfa-11-v5",
            "arabic": "كِلَاهُمَا مُثَقَّلٌ إِنْ أُدْغِمَا ۞ مُخَفَّفٌ كُلٌّ إِذَا لَمْ يُدْغَمَا",
            "english": "Either is heavy when merging occurs and light when merging does not occur."
          }
        ]
      }
    },
    {
      "id": "tuhfa-12",
      "number": 12,
      "title": "Madd in the Opening Letters",
      "arabicTitle": "الْمَدُّ الْحَرْفِيُّ وَفَوَاتِحُ السُّوَرِ",
      "summary": "Verses 53–57 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "وَاللَّازِمُ الْحَرْفِيُّ أَوَّلَ السُّوَرْ ۞ وُجُودُهُ وَفِي ثَمَانٍ انْحَصَرْ\nيَجْمَعُهَا حُرُوفُ كَمْ عَسَلْ نَقَصْ ۞ وَعَيْنُ ذُو وَجْهَيْنِ وَالطُّولُ أَخَصْ\nوَمَا سِوَى الْحَرْفِ الثُّلَاثِي لَا أَلِفْ ۞ فَمَدُّهُ مَدًّا طَبِيعِيًّا أُلِفْ\nوَذَاكَ أَيْضًا فِي فَوَاتِحِ السُّوَرْ ۞ فِي لَفْظِ حَيٍّ طَاهِرٍ قَدِ انْحَصَرْ\nوَيَجْمَعُ الْفَوَاتِحَ الْأَرْبَعْ عَشَرْ ۞ صِلْهُ سُحَيْرًا مَنْ قَطَعْكَ ذَا اشْتَهَرْ",
      "transliteration": "Wal-lāzimu l-ḥarfiyyu awwala s-suwar / wujūduhu wa fī thamānin inḥaṣar\nYajmaʿuhā ḥurūfu kam ʿasal naqaṣ / wa ʿaynu dhū wajhayni waṭ-ṭūlu akhaṣṣ\nWa mā siwa l-ḥarfi th-thulāthī lā alif / famadduhu maddan ṭabīʿiyyan ulif\nWa dhāka ayḍan fī fawātiḥi s-suwar / fī lafẓi ḥayyin ṭāhirin qadi nḥaṣar\nWa yajmaʿu l-fawātiḥa l-arbaʿ ʿashar / ṣilhu suḥayran man qaṭaʿka dhā shtahar",
      "englishTranslation": "Letter-based necessary madd is found at the beginnings of surahs, confined to eight letters.\nThe letters of kam ʿasal naqaṣ collect them; ayn has two modes, with the longer being preferred.\nWhat is not spelled with three letters, apart from alif, has natural madd.\nThis too occurs among the surah openings, contained in the phrase ḥayy ṭāhir.\nThe famous mnemonic ṣilhu suḥayran man qaṭaʿka gathers the fourteen opening letters.",
      "keyPoints": [
        "The mnemonic كم عسل نقص gathers eight letters of this class, including ayn with its special treatment.",
        "حي طاهر gathers the five letters associated with natural madd in the openings; alif is separate.",
        "Oral instruction is especially important for reciting the disjointed letters at the openings of surahs."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-12-q1",
          "promptEn": "What is the mnemonic for the eight letters?",
          "arabicTemplate": "يَجْمَعُهَا حُرُوفُ ___",
          "englishTemplate": "Their letters are gathered in ___.",
          "correctOption": "كَمْ عَسَلْ نَقَصْ",
          "options": [
            "كَمْ عَسَلْ نَقَصْ",
            "حَيٍّ طَاهِرٍ",
            "يَرْمَلُونَ",
            "نُوحِيهَا"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is كَمْ عَسَلْ نَقَصْ."
        },
        {
          "id": "tuhfa-12-q2",
          "promptEn": "What mnemonic collects the five natural-madd opening letters?",
          "arabicTemplate": "فِي لَفْظِ ___ قَدِ انْحَصَرْ",
          "englishTemplate": "They are confined to the phrase ___.",
          "correctOption": "حَيٍّ طَاهِرٍ",
          "options": [
            "حَيٍّ طَاهِرٍ",
            "كَمْ عَسَلْ نَقَصْ",
            "يَنْمُو",
            "يَرْمَلُونَ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is حَيٍّ طَاهِرٍ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 53–57",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-12-v1",
            "arabic": "وَاللَّازِمُ الْحَرْفِيُّ أَوَّلَ السُّوَرْ ۞ وُجُودُهُ وَفِي ثَمَانٍ انْحَصَرْ",
            "english": "Letter-based necessary madd is found at the beginnings of surahs, confined to eight letters."
          },
          {
            "id": "tuhfa-12-v2",
            "arabic": "يَجْمَعُهَا حُرُوفُ كَمْ عَسَلْ نَقَصْ ۞ وَعَيْنُ ذُو وَجْهَيْنِ وَالطُّولُ أَخَصْ",
            "english": "The letters of kam ʿasal naqaṣ collect them; ayn has two modes, with the longer being preferred."
          },
          {
            "id": "tuhfa-12-v3",
            "arabic": "وَمَا سِوَى الْحَرْفِ الثُّلَاثِي لَا أَلِفْ ۞ فَمَدُّهُ مَدًّا طَبِيعِيًّا أُلِفْ",
            "english": "What is not spelled with three letters, apart from alif, has natural madd."
          },
          {
            "id": "tuhfa-12-v4",
            "arabic": "وَذَاكَ أَيْضًا فِي فَوَاتِحِ السُّوَرْ ۞ فِي لَفْظِ حَيٍّ طَاهِرٍ قَدِ انْحَصَرْ",
            "english": "This too occurs among the surah openings, contained in the phrase ḥayy ṭāhir."
          },
          {
            "id": "tuhfa-12-v5",
            "arabic": "وَيَجْمَعُ الْفَوَاتِحَ الْأَرْبَعْ عَشَرْ ۞ صِلْهُ سُحَيْرًا مَنْ قَطَعْكَ ذَا اشْتَهَرْ",
            "english": "The famous mnemonic ṣilhu suḥayran man qaṭaʿka gathers the fourteen opening letters."
          }
        ]
      }
    },
    {
      "id": "tuhfa-13",
      "number": 13,
      "title": "Conclusion of the Poem",
      "arabicTitle": "الْخَاتِمَةُ",
      "summary": "Verses 58–61 · Memorize and revisit this section of the poem.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "وَتَمَّ ذَا النَّظْمُ بِحَمْدِ اللَّهِ ۞ عَلَى تَمَامِهِ بِلَا تَنَاهِي\nأَبْيَاتُهُ نَدٌّ بَدَا لِذِ النُّهَى ۞ تَارِيخُهَا بُشْرَى لِمَنْ يُتْقِنُهَا\nثُمَّ الصَّلَاةُ وَالسَّلَامُ أَبَدَا ۞ عَلَى خِتَامِ الْأَنْبِيَاءِ أَحْمَدَا\nوَالْآلِ وَالصَّحْبِ وَكُلِّ تَابِعِ ۞ وَكُلِّ قَارِئٍ وَكُلِّ سَامِعِ",
      "transliteration": "Wa tamma dhā n-naẓmu biḥamdi llāh / ʿalā tamāmihi bilā tanāhī\nAbyātuhu naddun badā lidhin-nuhā / tārīkhuhā bushrā liman yutqinuhā\nThumma ṣ-ṣalātu was-salāmu abadā / ʿalā khitāmi l-anbiyāʾi Aḥmadā\nWal-āli waṣ-ṣaḥbi wa kulli tābiʿ / wa kulli qāriʾin wa kulli sāmiʿ",
      "englishTranslation": "This poem is completed, with unending praise of Allah for its completion.\nIts verses are numbered by the words naddun badā for the discerning; their date is encoded in bushrā liman yutqinuhā.\nThen perpetual blessings and peace upon Ahmad, the last of the prophets.\nAnd upon his family, companions, every follower, every reader and every listener.",
      "keyPoints": [
        "The traditional abjad calculation of ند بدا gives 61; بشرى لمن يتقنها encodes 1198 AH.",
        "Some editions place the verse-count line after the closing blessings; this study sequence follows the Alukah numbering.",
        "Completing these verses is a memorization milestone, not a certification of tajwid proficiency."
      ],
      "clozeQuestions": [
        {
          "id": "tuhfa-13-q1",
          "promptEn": "Complete the opening of the conclusion.",
          "arabicTemplate": "وَتَمَّ ذَا النَّظْمُ بِحَمْدِ ___",
          "englishTemplate": "The poem was completed with praise of ___.",
          "correctOption": "اللَّهِ",
          "options": [
            "اللَّهِ",
            "النَّاظِمِ",
            "الشَّيْخِ",
            "الْقَارِئِ"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is اللَّهِ."
        },
        {
          "id": "tuhfa-13-q2",
          "promptEn": "Complete the prayer for blessings and peace.",
          "arabicTemplate": "عَلَى خِتَامِ الْأَنْبِيَاءِ ___",
          "englishTemplate": "Upon the last of the prophets, ___.",
          "correctOption": "أَحْمَدَا",
          "options": [
            "أَحْمَدَا",
            "إِبْرَاهِيمَا",
            "مُوسَى",
            "عِيسَى"
          ],
          "hint": "Recall the wording of the passage.",
          "explanation": "The missing wording is أَحْمَدَا."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct verses 58–61",
        "instruction": "Arrange the verses in the order of the poem.",
        "items": [
          {
            "id": "tuhfa-13-v1",
            "arabic": "وَتَمَّ ذَا النَّظْمُ بِحَمْدِ اللَّهِ ۞ عَلَى تَمَامِهِ بِلَا تَنَاهِي",
            "english": "This poem is completed, with unending praise of Allah for its completion."
          },
          {
            "id": "tuhfa-13-v2",
            "arabic": "أَبْيَاتُهُ نَدٌّ بَدَا لِذِ النُّهَى ۞ تَارِيخُهَا بُشْرَى لِمَنْ يُتْقِنُهَا",
            "english": "Its verses are numbered by the words naddun badā for the discerning; their date is encoded in bushrā liman yutqinuhā."
          },
          {
            "id": "tuhfa-13-v3",
            "arabic": "ثُمَّ الصَّلَاةُ وَالسَّلَامُ أَبَدَا ۞ عَلَى خِتَامِ الْأَنْبِيَاءِ أَحْمَدَا",
            "english": "Then perpetual blessings and peace upon Ahmad, the last of the prophets."
          },
          {
            "id": "tuhfa-13-v4",
            "arabic": "وَالْآلِ وَالصَّحْبِ وَكُلِّ تَابِعِ ۞ وَكُلِّ قَارِئٍ وَكُلِّ سَامِعِ",
            "english": "And upon his family, companions, every follower, every reader and every listener."
          }
        ]
      }
    }
  ]
};
