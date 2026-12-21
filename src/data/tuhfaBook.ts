import type { MatnBook } from '../types';

// Public-domain classical poem; Arabic wording cross-checked with multiple editions. English aids are editorial drafts.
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
  "description": "A classical tajwid poem for students of Quranic recitation. This study edition includes verses 1–23 of the 61-verse poem: the introduction, nun and tanwin, ghunnah, and mim sakinah.",
  "motif": "lattice",
  "sourceUrl": "https://takw.in/reader.php?matn=%D8%AA%D8%AD%D9%81%D8%A9-%D8%A7%D9%84%D8%A3%D8%B7%D9%81%D8%A7%D9%84",
  "sourceLabel": "Arabic poem · Takwin text",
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
    }
  ]
};
