// Opening 30 verses; editorial English renderings and practice activities, pending scholarly review.
import type { MatnBook } from '../types';

export const ILBIRI_BOOK: MatnBook = {
  "id": "ta-iyyat-al-ilbiri",
  "title": "Manzumat al-Ilbiri",
  "arabicTitle": "مَنْظُومَةُ أَبِي إِسْحَاقَ الإِلْبِيرِيِّ",
  "author": "Abu Ishaq Ibrahim al-Ilbiri",
  "authorArabic": "أبو إسحاق إبراهيم الإلبيري",
  "scholarId": "al-ilbiri",
  "discipline": "Adab",
  "mustawa": 3,
  "level": "Intermediate",
  "description": "An Andalusian didactic poem on the pursuit of beneficial knowledge, sincerity, diligence and acting upon what one learns. This edition currently contains the opening 30 verses in six memorization passages; the remainder is planned.",
  "motif": "lattice",
  "sourceUrl": "https://www.maqraah.net/corpus/library/56/",
  "sourceLabel": "Arabic poem · Maqraah text",
  "stages": [
    {
      "id": "ilbiri-1",
      "number": 1,
      "title": "Time & heedlessness",
      "arabicTitle": "الوقت والغفلة",
      "summary": "Verses 1–5: the passage of time and the danger of heedlessness.",
      "estimatedMinutes": 7,
      "xpReward": 40,
      "arabicText": "تَفُتُّ فُؤَادَكَ الأَيَّامُ فَتَّا ۞ وَتَنْحِتُ جِسْمَكَ السَّاعَاتُ نَحْتَا\nوَتَدْعُوكَ المَنُونُ دُعَاءَ صِدْقٍ ۞ أَلَا يَا صَاحِ أَنْتَ أُرِيدُ أَنْتَا\nأَرَاكَ تُحِبُّ عِرْسًا ذَاتَ غَدْرٍ ۞ أَبَتَّ طَلَاقَهَا الأَكْيَاسُ بَتَّا\nتَنَامُ الدَّهْرَ وَيْحَكَ فِي غَطِيطٍ ۞ بِهَا حَتَّى إِذَا مِتَّ انْتَبَهْتَا\nفَكَمْ ذَا أَنْتَ مَخْدُوعٌ وَحَتَّى ۞ مَتَى لَا تَرْعَوِي عَنْهَا وَحَتَّى",
      "transliteration": "Tafuttu fu'adaka al-ayyamu fatta / wa tanhitu jismaka al-sa'atu nahta\nWa tad'uka al-manunu du'a'a sidqin / ala ya sahi anta uridu anta\nAraka tuhibbu 'irsan dhata ghadrin / abatta talaqaha al-akyasu batta\nTanamu al-dahra wayhaka fi ghatitin / biha hatta idha mitta intabahta\nFa kam dha anta makhdu'un wa hatta / mata la tar'awi 'anha wa hatta",
      "englishTranslation": "Days wear away your heart, and hours carve away your body.\nDeath calls you with a truthful call: O companion, it is you I seek.\nI see you loving a treacherous bride whom the wise have decisively divorced.\nAlas, you sleep soundly through life in her embrace, until death awakens you.\nHow long will you be deceived, and until when will you fail to turn away?",
      "keyPoints": [
        "The opening uses the wearing away of the body as a reminder of mortality.",
        "The bride is a poetic metaphor for deceptive worldly attachment, not a statement about marriage.",
        "The poet calls the reader to use their remaining time wisely."
      ],
      "clozeQuestions": [
        {
          "id": "ilbiri-1-q1",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "تَفُتُّ فُؤَادَكَ ___ فَتَّا ۞ وَتَنْحِتُ جِسْمَكَ السَّاعَاتُ نَحْتَا",
          "englishTemplate": "The ___ wear away your heart.",
          "correctOption": "الأَيَّامُ",
          "options": [
            "السَّاعَاتُ",
            "الأَعْوَامُ",
            "الأَيَّامُ"
          ],
          "hint": "The verse begins with days.",
          "explanation": "Days wear away your heart, and hours carve away your body."
        },
        {
          "id": "ilbiri-1-q2",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "وَتَدْعُوكَ ___ دُعَاءَ صِدْقٍ ۞ أَلَا يَا صَاحِ أَنْتَ أُرِيدُ أَنْتَا",
          "englishTemplate": "___ calls you truthfully.",
          "correctOption": "المَنُونُ",
          "options": [
            "اللَّيْلُ",
            "المَنُونُ",
            "الدَّهْرُ"
          ],
          "hint": "The word refers to death.",
          "explanation": "Death calls you with a truthful call: O companion, it is you I seek."
        }
      ],
      "sequenceChallenge": {
        "title": "Restore the verse order",
        "instruction": "Arrange these five verses in the order they appear in the poem.",
        "items": [
          {
            "id": "ilbiri-1-v1",
            "arabic": "تَفُتُّ فُؤَادَكَ الأَيَّامُ فَتَّا ۞ وَتَنْحِتُ جِسْمَكَ السَّاعَاتُ نَحْتَا",
            "english": "Days wear away your heart, and hours carve away your body."
          },
          {
            "id": "ilbiri-1-v2",
            "arabic": "وَتَدْعُوكَ المَنُونُ دُعَاءَ صِدْقٍ ۞ أَلَا يَا صَاحِ أَنْتَ أُرِيدُ أَنْتَا",
            "english": "Death calls you with a truthful call: O companion, it is you I seek."
          },
          {
            "id": "ilbiri-1-v3",
            "arabic": "أَرَاكَ تُحِبُّ عِرْسًا ذَاتَ غَدْرٍ ۞ أَبَتَّ طَلَاقَهَا الأَكْيَاسُ بَتَّا",
            "english": "I see you loving a treacherous bride whom the wise have decisively divorced."
          },
          {
            "id": "ilbiri-1-v4",
            "arabic": "تَنَامُ الدَّهْرَ وَيْحَكَ فِي غَطِيطٍ ۞ بِهَا حَتَّى إِذَا مِتَّ انْتَبَهْتَا",
            "english": "Alas, you sleep soundly through life in her embrace, until death awakens you."
          },
          {
            "id": "ilbiri-1-v5",
            "arabic": "فَكَمْ ذَا أَنْتَ مَخْدُوعٌ وَحَتَّى ۞ مَتَى لَا تَرْعَوِي عَنْهَا وَحَتَّى",
            "english": "How long will you be deceived, and until when will you fail to turn away?"
          }
        ]
      }
    },
    {
      "id": "ilbiri-2",
      "number": 2,
      "title": "A call to knowledge",
      "arabicTitle": "الدعوة إلى العلم",
      "summary": "Verses 6–10: the poet describes learning as guidance, dignity and lasting benefit.",
      "estimatedMinutes": 7,
      "xpReward": 40,
      "arabicText": "أَبَا بَكْرٍ دَعَوْتُكَ لَوْ أَجَبْتَا ۞ إِلَى مَا فِيهِ حَظُّكَ إِنْ عَقَلْتَا\nإِلَى عِلْمٍ تَكُونُ بِهِ إِمَامًا ۞ مُطَاعًا إِنْ نَهَيْتَ وَإِنْ أَمَرْتَا\nوَيَجْلُو مَا بِعَيْنِكَ مِنْ عَشَاهَا ۞ وَيَهْدِيكَ السَّبِيلَ إِذَا ضَلَلْتَا\nوَتَحْمِلُ مِنْهُ فِي نَادِيكَ تَاجًا ۞ وَيَكْسُوكَ الجَمَالَ إِذَا اغْتَرَبْتَا\nيَنَالُكَ نَفْعُهُ مَا دُمْتَ حَيًّا ۞ وَيَبْقَى ذُخْرُهُ لَكَ إِنْ ذَهَبْتَا",
      "transliteration": "Aba Bakrin da'awtuka law ajabta / ila ma fihi hazzuka in 'aqalta\nIla 'ilmin takunu bihi imaman / muta'an in nahayta wa in amarta\nWa yajlu ma bi'aynika min 'ashaha / wa yahdika al-sabila idha dalalta\nWa tahmilu minhu fi nadika tajan / wa yaksuka al-jamala idha ightarabta\nYanaluka naf'uhu ma dumta hayyan / wa yabqa dhukhruhu laka in dhahabta",
      "englishTranslation": "Abu Bakr, I have called you, would that you answer, to what benefits you if you understand.\nTo knowledge by which you may become a guide whose counsel is heeded.\nIt clears the dimness of your sight and guides you to the path when you lose your way.\nFrom it you wear a crown among your companions, and it clothes you in beauty when abroad.\nIts benefit reaches you throughout life, and its stored good remains for you when you depart.",
      "keyPoints": [
        "The poem addresses Abu Bakr directly.",
        "Knowledge is presented as a means of clearing confusion and finding direction.",
        "Beneficial learning can leave a legacy beyond one's lifetime."
      ],
      "clozeQuestions": [
        {
          "id": "ilbiri-2-q1",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "إِلَى ___ تَكُونُ بِهِ إِمَامًا ۞ مُطَاعًا إِنْ نَهَيْتَ وَإِنْ أَمَرْتَا",
          "englishTemplate": "To ___ by which you may become a guide.",
          "correctOption": "عِلْمٍ",
          "options": [
            "مَالٍ",
            "جَاهٍ",
            "عِلْمٍ"
          ],
          "hint": "The central subject of the poem is knowledge.",
          "explanation": "To knowledge by which you may become a guide whose counsel is heeded."
        },
        {
          "id": "ilbiri-2-q2",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "يَنَالُكَ ___ مَا دُمْتَ حَيًّا ۞ وَيَبْقَى ذُخْرُهُ لَكَ إِنْ ذَهَبْتَا",
          "englishTemplate": "Its ___ reaches you throughout your life.",
          "correctOption": "نَفْعُهُ",
          "options": [
            "مَالُهُ",
            "نَفْعُهُ",
            "ذِكْرُهُ"
          ],
          "hint": "The word means its benefit.",
          "explanation": "Its benefit reaches you throughout life, and its stored good remains for you when you depart."
        }
      ],
      "sequenceChallenge": {
        "title": "Restore the verse order",
        "instruction": "Arrange these five verses in the order they appear in the poem.",
        "items": [
          {
            "id": "ilbiri-2-v1",
            "arabic": "أَبَا بَكْرٍ دَعَوْتُكَ لَوْ أَجَبْتَا ۞ إِلَى مَا فِيهِ حَظُّكَ إِنْ عَقَلْتَا",
            "english": "Abu Bakr, I have called you, would that you answer, to what benefits you if you understand."
          },
          {
            "id": "ilbiri-2-v2",
            "arabic": "إِلَى عِلْمٍ تَكُونُ بِهِ إِمَامًا ۞ مُطَاعًا إِنْ نَهَيْتَ وَإِنْ أَمَرْتَا",
            "english": "To knowledge by which you may become a guide whose counsel is heeded."
          },
          {
            "id": "ilbiri-2-v3",
            "arabic": "وَيَجْلُو مَا بِعَيْنِكَ مِنْ عَشَاهَا ۞ وَيَهْدِيكَ السَّبِيلَ إِذَا ضَلَلْتَا",
            "english": "It clears the dimness of your sight and guides you to the path when you lose your way."
          },
          {
            "id": "ilbiri-2-v4",
            "arabic": "وَتَحْمِلُ مِنْهُ فِي نَادِيكَ تَاجًا ۞ وَيَكْسُوكَ الجَمَالَ إِذَا اغْتَرَبْتَا",
            "english": "From it you wear a crown among your companions, and it clothes you in beauty when abroad."
          },
          {
            "id": "ilbiri-2-v5",
            "arabic": "يَنَالُكَ نَفْعُهُ مَا دُمْتَ حَيًّا ۞ وَيَبْقَى ذُخْرُهُ لَكَ إِنْ ذَهَبْتَا",
            "english": "Its benefit reaches you throughout life, and its stored good remains for you when you depart."
          }
        ]
      }
    },
    {
      "id": "ilbiri-3",
      "number": 3,
      "title": "The treasure of learning",
      "arabicTitle": "كنز العلم",
      "summary": "Verses 11–15: knowledge becomes more valuable through sharing and sincere effort.",
      "estimatedMinutes": 7,
      "xpReward": 40,
      "arabicText": "هُوَ العَضْبُ المُهَنَّدُ لَيْسَ يَنْبُو ۞ تُصِيبُ بِهِ مَقَاتِلَ مَنْ ضَرَبْتَا\nوَكَنْزٌ لَا تَخَافُ عَلَيْهِ لِصًّا ۞ خَفِيفُ الحَمْلِ يُوجَدُ حَيْثُ كُنْتَا\nيَزِيدُ بِكَثْرَةِ الإِنْفَاقِ مِنْهُ ۞ وَيَنْقُصُ إِنْ بِهِ كَفًّا شَدَدْتَا\nفَلَوْ قَدْ ذُقْتَ مِنْ حَلْوَاهُ طَعْمًا ۞ لَآثَرْتَ التَّعَلُّمَ وَاجْتَهَدْتَا\nوَلَمْ يَشْغَلْكَ عَنْهُ هَوًى مُطَاعٌ ۞ وَلَا دُنْيَا بِزُخْرُفِهَا فُتِنْتَا",
      "transliteration": "Huwa al-'adbu al-muhannadu laysa yanbu / tusibu bihi maqatila man darabta\nWa kanzun la takhafu 'alayhi lissan / khafifu al-hamli yujadu haythu kunta\nYazidu bikathrati al-infaqi minhu / wa yanqusu in bihi kaffan shadadta\nFalaw qad dhuqta min halwahu ta'man / la'atharta al-ta'alluma wajtahadta\nWa lam yashghalka 'anhu hawan muta'un / wa la dunya bizukhrufiha futinta",
      "englishTranslation": "It is a keen, finely forged blade that does not glance off; with it you strike true at the vital points of those you strike.\nIt is a treasure you need not fear a thief stealing, light to carry wherever you are.\nIt grows when you spend freely from it and diminishes if you close your hand over it.\nIf you tasted its sweetness, you would prefer learning and strive for it.\nNeither an obeyed desire nor the glitter of worldly life would distract you from it.",
      "keyPoints": [
        "The blade is a literary metaphor for the strength and precision of knowledge.",
        "Knowledge is compared to a treasure that travels with its owner.",
        "Sharing knowledge is portrayed as increasing rather than depleting it."
      ],
      "clozeQuestions": [
        {
          "id": "ilbiri-3-q1",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "وَ___ لَا تَخَافُ عَلَيْهِ لِصًّا ۞ خَفِيفُ الحَمْلِ يُوجَدُ حَيْثُ كُنْتَا",
          "englishTemplate": "It is a ___ you need not fear being stolen.",
          "correctOption": "كَنْزٌ",
          "options": [
            "تَاجٌ",
            "ثَوْبٌ",
            "كَنْزٌ"
          ],
          "hint": "The poet compares knowledge to treasure.",
          "explanation": "It is a treasure you need not fear a thief stealing, light to carry wherever you are."
        },
        {
          "id": "ilbiri-3-q2",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "___ بِكَثْرَةِ الإِنْفَاقِ مِنْهُ ۞ وَيَنْقُصُ إِنْ بِهِ كَفًّا شَدَدْتَا",
          "englishTemplate": "It ___ through generous sharing.",
          "correctOption": "يَزِيدُ",
          "options": [
            "يَنْقُصُ",
            "يَزِيدُ",
            "يَضِيعُ"
          ],
          "hint": "The treasure grows through sharing.",
          "explanation": "It grows when you spend freely from it and diminishes if you close your hand over it."
        }
      ],
      "sequenceChallenge": {
        "title": "Restore the verse order",
        "instruction": "Arrange these five verses in the order they appear in the poem.",
        "items": [
          {
            "id": "ilbiri-3-v1",
            "arabic": "هُوَ العَضْبُ المُهَنَّدُ لَيْسَ يَنْبُو ۞ تُصِيبُ بِهِ مَقَاتِلَ مَنْ ضَرَبْتَا",
            "english": "It is a keen, finely forged blade that does not glance off; with it you strike true at the vital points of those you strike."
          },
          {
            "id": "ilbiri-3-v2",
            "arabic": "وَكَنْزٌ لَا تَخَافُ عَلَيْهِ لِصًّا ۞ خَفِيفُ الحَمْلِ يُوجَدُ حَيْثُ كُنْتَا",
            "english": "It is a treasure you need not fear a thief stealing, light to carry wherever you are."
          },
          {
            "id": "ilbiri-3-v3",
            "arabic": "يَزِيدُ بِكَثْرَةِ الإِنْفَاقِ مِنْهُ ۞ وَيَنْقُصُ إِنْ بِهِ كَفًّا شَدَدْتَا",
            "english": "It grows when you spend freely from it and diminishes if you close your hand over it."
          },
          {
            "id": "ilbiri-3-v4",
            "arabic": "فَلَوْ قَدْ ذُقْتَ مِنْ حَلْوَاهُ طَعْمًا ۞ لَآثَرْتَ التَّعَلُّمَ وَاجْتَهَدْتَا",
            "english": "If you tasted its sweetness, you would prefer learning and strive for it."
          },
          {
            "id": "ilbiri-3-v5",
            "arabic": "وَلَمْ يَشْغَلْكَ عَنْهُ هَوًى مُطَاعٌ ۞ وَلَا دُنْيَا بِزُخْرُفِهَا فُتِنْتَا",
            "english": "Neither an obeyed desire nor the glitter of worldly life would distract you from it."
          }
        ]
      }
    },
    {
      "id": "ilbiri-4",
      "number": 4,
      "title": "Diligence & accountability",
      "arabicTitle": "الجد والمحاسبة",
      "summary": "Verses 16–20: perseverance and putting knowledge into practice.",
      "estimatedMinutes": 7,
      "xpReward": 40,
      "arabicText": "وَلَا أَلْهَاكَ عَنْهُ أَنِيقُ رَوْضٍ ۞ وَلَا خِدْرٌ بِرَبْرَبِهِ كَلِفْتَا\nفَقُوتُ الرُّوحِ أَرْوَاحُ المَعَانِي ۞ وَلَيْسَ بِأَنْ طَعِمْتَ وَأَنْ شَرِبْتَا\nفَوَاظِبْهُ وَخُذْ بِالجِدِّ فِيهِ ۞ فَإِنْ أَعْطَاكَهُ اللَّهُ أَخَذْتَا\nوَإِنْ أُوتِيتَ فِيهِ طُولَ بَاعٍ ۞ وَقَالَ النَّاسُ إِنَّكَ قَدْ سَبَقْتَا\nفَلَا تَأْمَنْ سُؤَالَ اللَّهِ عَنْهُ ۞ بِتَوْبِيخٍ عَلِمْتَ فَهَلْ عَمِلْتَا",
      "transliteration": "Wa la alhaka 'anhu aniqu rawdin / wa la khidrun birabrabihi kalifta\nFa qutu al-ruhi arwahu al-ma'ani / wa laysa bi'an ta'imta wa an sharibta\nFa wazibhu wa khudh bil-jiddi fihi / fa in a'takahu Allahu akhadhta\nWa in utita fihi tula ba'in / wa qala al-nasu innaka qad sabaqta\nFa la ta'man su'ala Allahi 'anhu / bitawbikhin 'alimta fahal 'amilta",
      "englishTranslation": "Neither a beautiful garden nor a chamber whose beauties captivate you would divert you from it.\nThe nourishment of the soul is the essence of meanings, not merely eating and drinking.\nPersevere in it and take it seriously; if Allah grants it to you, you will receive it.\nEven if you gain great mastery and people say you have surpassed others,\nDo not feel safe from Allah questioning you reproachfully: you knew, but did you act?",
      "keyPoints": [
        "The poet distinguishes intellectual and spiritual nourishment from mere physical enjoyment.",
        "Consistent study is encouraged without neglecting legitimate responsibilities.",
        "Acclaim is not a substitute for acting upon knowledge."
      ],
      "clozeQuestions": [
        {
          "id": "ilbiri-4-q1",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "فَقُوتُ ___ أَرْوَاحُ المَعَانِي ۞ وَلَيْسَ بِأَنْ طَعِمْتَ وَأَنْ شَرِبْتَا",
          "englishTemplate": "The nourishment of the ___ is the essence of meanings.",
          "correctOption": "الرُّوحِ",
          "options": [
            "الجِسْمِ",
            "العَيْنِ",
            "الرُّوحِ"
          ],
          "hint": "The poet describes inner nourishment.",
          "explanation": "The nourishment of the soul is the essence of meanings, not merely eating and drinking."
        },
        {
          "id": "ilbiri-4-q2",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "فَلَا تَأْمَنْ سُؤَالَ اللَّهِ عَنْهُ ۞ بِتَوْبِيخٍ عَلِمْتَ فَهَلْ ___",
          "englishTemplate": "You knew, but did you ___?",
          "correctOption": "عَمِلْتَا",
          "options": [
            "فَهِمْتَا",
            "عَمِلْتَا",
            "سَبَقْتَا"
          ],
          "hint": "The final question concerns action.",
          "explanation": "Do not feel safe from Allah questioning you reproachfully: you knew, but did you act?"
        }
      ],
      "sequenceChallenge": {
        "title": "Restore the verse order",
        "instruction": "Arrange these five verses in the order they appear in the poem.",
        "items": [
          {
            "id": "ilbiri-4-v1",
            "arabic": "وَلَا أَلْهَاكَ عَنْهُ أَنِيقُ رَوْضٍ ۞ وَلَا خِدْرٌ بِرَبْرَبِهِ كَلِفْتَا",
            "english": "Neither a beautiful garden nor a chamber whose beauties captivate you would divert you from it."
          },
          {
            "id": "ilbiri-4-v2",
            "arabic": "فَقُوتُ الرُّوحِ أَرْوَاحُ المَعَانِي ۞ وَلَيْسَ بِأَنْ طَعِمْتَ وَأَنْ شَرِبْتَا",
            "english": "The nourishment of the soul is the essence of meanings, not merely eating and drinking."
          },
          {
            "id": "ilbiri-4-v3",
            "arabic": "فَوَاظِبْهُ وَخُذْ بِالجِدِّ فِيهِ ۞ فَإِنْ أَعْطَاكَهُ اللَّهُ أَخَذْتَا",
            "english": "Persevere in it and take it seriously; if Allah grants it to you, you will receive it."
          },
          {
            "id": "ilbiri-4-v4",
            "arabic": "وَإِنْ أُوتِيتَ فِيهِ طُولَ بَاعٍ ۞ وَقَالَ النَّاسُ إِنَّكَ قَدْ سَبَقْتَا",
            "english": "Even if you gain great mastery and people say you have surpassed others,"
          },
          {
            "id": "ilbiri-4-v5",
            "arabic": "فَلَا تَأْمَنْ سُؤَالَ اللَّهِ عَنْهُ ۞ بِتَوْبِيخٍ عَلِمْتَ فَهَلْ عَمِلْتَا",
            "english": "Do not feel safe from Allah questioning you reproachfully: you knew, but did you act?"
          }
        ]
      }
    },
    {
      "id": "ilbiri-5",
      "number": 5,
      "title": "Taqwa & good conduct",
      "arabicTitle": "التقوى والإحسان",
      "summary": "Verses 21–25: the aim of knowledge is reverence for Allah and good character.",
      "estimatedMinutes": 7,
      "xpReward": 40,
      "arabicText": "فَرَأْسُ العِلْمِ تَقْوَى اللَّهِ حَقًّا ۞ وَلَيْسَ بِأَنْ يُقَالَ لَقَدْ رَأَسْتَا\nوَضَافِي ثَوْبِكَ الإِحْسَانُ لَا أَنْ ۞ تُرَى ثَوْبَ الإِسَاءَةِ قَدْ لَبِسْتَا\nإِذَا مَا لَمْ يُفِدْكَ العِلْمُ خَيْرًا ۞ فَخَيْرٌ مِنْهُ أَنْ لَوْ قَدْ جَهِلْتَا\nوَإِنْ أَلْقَاكَ فَهْمُكَ فِي مَهَاوٍ ۞ فَلَيْتَكَ ثُمَّ لَيْتَكَ مَا فَهِمْتَا\nسَتَجْنِي مِنْ ثِمَارِ العَجْزِ جَهْلًا ۞ وَتَصْغُرُ فِي العُيُونِ وَإِنْ كَبِرْتَا",
      "transliteration": "Fa ra'su al-'ilmi taqwa Allahi haqqan / wa laysa bi'an yuqala laqad ra'asta\nWa dafi thawbika al-ihsanu la an / tura thawba al-isa'ati qad labista\nIdha ma lam yufidka al-'ilmu khayran / fakhayrun minhu an law qad jahilta\nWa in alqaka fahmuka fi mahawin / falaytaka thumma laytaka ma fahimta\nSatajni min thimari al-'ajzi jahlan / wa tasghuru fi al-'uyuni wa in kabirta",
      "englishTranslation": "The summit of knowledge is truly reverence for Allah, not being spoken of as a leader.\nYour ample garment should be excellence in conduct, not the garment of wrongdoing.\nIf knowledge brings you no good, then ignorance would have been better than that.\nIf your understanding casts you into abysses, would that you had never understood.\nYou will reap ignorance from the fruits of indolence and shrink in people's eyes even as you grow older.",
      "keyPoints": [
        "The poet places taqwa above reputation and leadership.",
        "Excellence in conduct is compared to a garment.",
        "These lines criticize learning that produces no good or leads to wrongdoing."
      ],
      "clozeQuestions": [
        {
          "id": "ilbiri-5-q1",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "فَرَأْسُ العِلْمِ ___ اللَّهِ حَقًّا ۞ وَلَيْسَ بِأَنْ يُقَالَ لَقَدْ رَأَسْتَا",
          "englishTemplate": "The summit of knowledge is ___ of Allah.",
          "correctOption": "تَقْوَى",
          "options": [
            "ذِكْرُ",
            "مَحَبَّةُ",
            "تَقْوَى"
          ],
          "hint": "The verse names taqwa.",
          "explanation": "The summit of knowledge is truly reverence for Allah, not being spoken of as a leader."
        },
        {
          "id": "ilbiri-5-q2",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "وَضَافِي ثَوْبِكَ ___ لَا أَنْ ۞ تُرَى ثَوْبَ الإِسَاءَةِ قَدْ لَبِسْتَا",
          "englishTemplate": "Your ample garment is ___.",
          "correctOption": "الإِحْسَانُ",
          "options": [
            "العِلْمُ",
            "الإِحْسَانُ",
            "المَالُ"
          ],
          "hint": "The word means excellence or good conduct.",
          "explanation": "Your ample garment should be excellence in conduct, not the garment of wrongdoing."
        }
      ],
      "sequenceChallenge": {
        "title": "Restore the verse order",
        "instruction": "Arrange these five verses in the order they appear in the poem.",
        "items": [
          {
            "id": "ilbiri-5-v1",
            "arabic": "فَرَأْسُ العِلْمِ تَقْوَى اللَّهِ حَقًّا ۞ وَلَيْسَ بِأَنْ يُقَالَ لَقَدْ رَأَسْتَا",
            "english": "The summit of knowledge is truly reverence for Allah, not being spoken of as a leader."
          },
          {
            "id": "ilbiri-5-v2",
            "arabic": "وَضَافِي ثَوْبِكَ الإِحْسَانُ لَا أَنْ ۞ تُرَى ثَوْبَ الإِسَاءَةِ قَدْ لَبِسْتَا",
            "english": "Your ample garment should be excellence in conduct, not the garment of wrongdoing."
          },
          {
            "id": "ilbiri-5-v3",
            "arabic": "إِذَا مَا لَمْ يُفِدْكَ العِلْمُ خَيْرًا ۞ فَخَيْرٌ مِنْهُ أَنْ لَوْ قَدْ جَهِلْتَا",
            "english": "If knowledge brings you no good, then ignorance would have been better than that."
          },
          {
            "id": "ilbiri-5-v4",
            "arabic": "وَإِنْ أَلْقَاكَ فَهْمُكَ فِي مَهَاوٍ ۞ فَلَيْتَكَ ثُمَّ لَيْتَكَ مَا فَهِمْتَا",
            "english": "If your understanding casts you into abysses, would that you had never understood."
          },
          {
            "id": "ilbiri-5-v5",
            "arabic": "سَتَجْنِي مِنْ ثِمَارِ العَجْزِ جَهْلًا ۞ وَتَصْغُرُ فِي العُيُونِ وَإِنْ كَبِرْتَا",
            "english": "You will reap ignorance from the fruits of indolence and shrink in people's eyes even as you grow older."
          }
        ]
      }
    },
    {
      "id": "ilbiri-6",
      "number": 6,
      "title": "Begin before regret",
      "arabicTitle": "المبادرة قبل الندم",
      "summary": "Verses 26–30: take the opportunity to learn rather than postponing it.",
      "estimatedMinutes": 7,
      "xpReward": 40,
      "arabicText": "وَتُفْقَدُ إِنْ جَهِلْتَ وَأَنْتَ بَاقٍ ۞ وَتُوجَدُ إِنْ عَلِمْتَ وَإِنْ فُقِدْتَا\nوَتَذْكُرُ قَوْلَتِي لَكَ بَعْدَ حِينٍ ۞ وَتَغْبِطُهَا إِذَا عَنْهَا شُغِلْتَا\nوَسَوْفَ تَعَضُّ مِنْ نَدَمٍ عَلَيْهَا ۞ وَمَا تُغْنِي النَّدَامَةُ إِنْ نَدِمْتَا\nإِذَا أَبْصَرْتَ صَحْبَكَ فِي سَمَاءٍ ۞ قَدِ ارْتَفَعُوا عَلَيْكَ وَقَدْ سَفُلْتَا\nفَرَاجِعْهَا وَدَعْ عَنْكَ الهُوَيْنَا ۞ فَمَا بِالبُطْءِ تُدْرِكُ مَا طَلَبْتَا",
      "transliteration": "Wa tufqadu in jahilta wa anta baqin / wa tujadu in 'alimta wa in fuqidta\nWa tadhkuru qawlati laka ba'da hinin / wa taghbituha idha 'anha shugilta\nWa sawfa ta'addu min nadamin 'alayha / wa ma tughni al-nadamatu in nadimta\nIdha absarta sahbaka fi sama'in / qadi irtafa'u 'alayka wa qad safulta\nFaraji'ha wa da' 'anka al-huwayna / fama bil-but'i tudriku ma talabta",
      "englishTranslation": "You may be absent in effect through ignorance even while alive, and present through knowledge even after you are gone.\nYou will recall my words after a time and appreciate them when you have been distracted from them.\nYou will bite in regret over them, but regret will be of no avail.\nWhen you see your companions up high, having risen while you remained below,\nReturn to this counsel and leave sluggishness, for you will not attain your aim through delay.",
      "keyPoints": [
        "Learning is portrayed as a source of lasting presence beyond one's lifetime.",
        "Regret is contrasted with action while there is still time.",
        "Use the comparison with peers as a prompt for self-improvement, not envy."
      ],
      "clozeQuestions": [
        {
          "id": "ilbiri-6-q1",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "وَتُفْقَدُ إِنْ جَهِلْتَ وَأَنْتَ بَاقٍ ۞ وَتُوجَدُ إِنْ ___ وَإِنْ فُقِدْتَا",
          "englishTemplate": "You may remain present through what you ___ even after you are gone.",
          "correctOption": "عَلِمْتَ",
          "options": [
            "جَهِلْتَ",
            "سَمِعْتَ",
            "عَلِمْتَ"
          ],
          "hint": "The poet contrasts knowledge with ignorance.",
          "explanation": "You may be absent in effect through ignorance even while alive, and present through knowledge even after you are gone."
        },
        {
          "id": "ilbiri-6-q2",
          "promptEn": "Complete the line with the original Arabic word.",
          "arabicTemplate": "فَرَاجِعْهَا وَدَعْ عَنْكَ الهُوَيْنَا ۞ فَمَا ___ تُدْرِكُ مَا طَلَبْتَا",
          "englishTemplate": "You will not attain what you seek through ___.",
          "correctOption": "بِالبُطْءِ",
          "options": [
            "بِالجِدِّ",
            "بِالبُطْءِ",
            "بِالعَزْمِ"
          ],
          "hint": "The concluding line warns against delay.",
          "explanation": "Return to this counsel and leave sluggishness, for you will not attain your aim through delay."
        }
      ],
      "sequenceChallenge": {
        "title": "Restore the verse order",
        "instruction": "Arrange these five verses in the order they appear in the poem.",
        "items": [
          {
            "id": "ilbiri-6-v1",
            "arabic": "وَتُفْقَدُ إِنْ جَهِلْتَ وَأَنْتَ بَاقٍ ۞ وَتُوجَدُ إِنْ عَلِمْتَ وَإِنْ فُقِدْتَا",
            "english": "You may be absent in effect through ignorance even while alive, and present through knowledge even after you are gone."
          },
          {
            "id": "ilbiri-6-v2",
            "arabic": "وَتَذْكُرُ قَوْلَتِي لَكَ بَعْدَ حِينٍ ۞ وَتَغْبِطُهَا إِذَا عَنْهَا شُغِلْتَا",
            "english": "You will recall my words after a time and appreciate them when you have been distracted from them."
          },
          {
            "id": "ilbiri-6-v3",
            "arabic": "وَسَوْفَ تَعَضُّ مِنْ نَدَمٍ عَلَيْهَا ۞ وَمَا تُغْنِي النَّدَامَةُ إِنْ نَدِمْتَا",
            "english": "You will bite in regret over them, but regret will be of no avail."
          },
          {
            "id": "ilbiri-6-v4",
            "arabic": "إِذَا أَبْصَرْتَ صَحْبَكَ فِي سَمَاءٍ ۞ قَدِ ارْتَفَعُوا عَلَيْكَ وَقَدْ سَفُلْتَا",
            "english": "When you see your companions up high, having risen while you remained below,"
          },
          {
            "id": "ilbiri-6-v5",
            "arabic": "فَرَاجِعْهَا وَدَعْ عَنْكَ الهُوَيْنَا ۞ فَمَا بِالبُطْءِ تُدْرِكُ مَا طَلَبْتَا",
            "english": "Return to this counsel and leave sluggishness, for you will not attain your aim through delay."
          }
        ]
      }
    }
  ]
};
