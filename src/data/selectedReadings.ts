import type { MatnBook } from '../types';

// Selected excerpts only. Translations, classifications and exercises await scholarly review.
export const SELECTED_READINGS: MatnBook[] = [
  {
    "id": "daily-adhkar-adab",
    "title": "Daily Adhkar & Adab",
    "arabicTitle": "الأذكار والآداب",
    "author": "Rusukh study collection",
    "authorArabic": "مجموعة دراسية",
    "discipline": "Adab",
    "description": "Short selections on daily remembrance and speech.",
    "scholarId": "",
    "mustawa": 0,
    "level": "Foundational",
    "motif": "arch",
    "stages": [
      {
        "id": "daily-adhkar-adab-reading-1",
        "number": 1,
        "title": "A phrase of remembrance",
        "arabicTitle": "ذِكْرٌ يَوْمِيٌّ",
        "summary": "Practise this phrase slowly. Read the full narration for the number of repetitions.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
        "englishTranslation": "Glory be to Allah and praise belongs to Him",
        "transliteration": "Subḥāna llāhi wa-biḥamdihī",
        "referenceUrl": "https://sunnah.com/bukhari:6405",
        "referenceLabel": "Sahih al-Bukhari 6405",
        "keyPoints": [
          "Practise this phrase slowly. Read the full narration for the number of repetitions.",
          "Check the wording against Sahih al-Bukhari 6405 before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "daily-adhkar-adab-reading-1-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "سُبْحَانَ اللَّهِ ___",
            "englishTemplate": "Glory be to Allah ___",
            "correctOption": "وَبِحَمْدِهِ",
            "options": [
              "وَبِحَمْدِهِ",
              "سُبْحَانَ",
              "اللَّهِ"
            ],
            "hint": "Recall the phrase meaning “and praise belongs to Him”.",
            "explanation": "Glory be to Allah and praise belongs to Him"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "daily-adhkar-adab-reading-1-0",
              "arabic": "سُبْحَانَ اللَّهِ",
              "english": "Glory be to Allah"
            },
            {
              "id": "daily-adhkar-adab-reading-1-1",
              "arabic": "وَبِحَمْدِهِ",
              "english": "and praise belongs to Him"
            }
          ]
        }
      },
      {
        "id": "daily-adhkar-adab-reading-2",
        "number": 2,
        "title": "Choosing our words",
        "arabicTitle": "أَدَبُ الْكَلَامِ",
        "summary": "Name a situation in which staying silent would be kinder. Read the preceding conditions in the source.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
        "englishTranslation": "Let him say something good or remain silent",
        "transliteration": "Fal-yaqul khayran aw li-yaṣmut",
        "referenceUrl": "https://sunnah.com/bukhari:6018",
        "referenceLabel": "Sahih al-Bukhari 6018",
        "keyPoints": [
          "Name a situation in which staying silent would be kinder. Read the preceding conditions in the source.",
          "Check the wording against Sahih al-Bukhari 6018 before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "daily-adhkar-adab-reading-2-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "فَلْيَقُلْ ___ أَوْ لِيَصْمُتْ",
            "englishTemplate": "Let him say ___ or remain silent",
            "correctOption": "خَيْرًا",
            "options": [
              "خَيْرًا",
              "فَلْيَقُلْ",
              "أَوْ"
            ],
            "hint": "Recall the phrase meaning “something good”.",
            "explanation": "Let him say something good or remain silent"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "daily-adhkar-adab-reading-2-0",
              "arabic": "فَلْيَقُلْ",
              "english": "Let him say"
            },
            {
              "id": "daily-adhkar-adab-reading-2-1",
              "arabic": "خَيْرًا",
              "english": "something good"
            },
            {
              "id": "daily-adhkar-adab-reading-2-2",
              "arabic": "أَوْ لِيَصْمُتْ",
              "english": "or remain silent"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "al-waraqat",
    "title": "Al-Waraqat fi Usul al-Fiqh",
    "arabicTitle": "الورقات في أصول الفقه",
    "author": "Imam Abd al-Malik al-Juwayni",
    "authorArabic": "الإمام عبد الملك الجويني",
    "discipline": "Usul al-Fiqh",
    "description": "A foundational introduction to the principles of Islamic jurisprudence.",
    "scholarId": "",
    "mustawa": 4,
    "level": "Advanced",
    "motif": "arch",
    "stages": [
      {
        "id": "al-waraqat-reading-1",
        "number": 1,
        "title": "The definition of fiqh",
        "arabicTitle": "تَعْرِيفُ الْفِقْهِ",
        "summary": "Identify the qualification at the end of al-Juwayni’s definition. Ask your teacher how it limits the term.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "وَالْفِقْهُ مَعْرِفَةُ الْأَحْكَامِ الشَّرْعِيَّةِ الَّتِي طَرِيقُهَا الِاجْتِهَادُ",
        "englishTranslation": "Fiqh is knowledge of the rulings of sacred law arrived at through juristic reasoning",
        "transliteration": "Wa-l-fiqhu maʿrifatu l-aḥkāmi sh-sharʿiyyati llatī ṭarīquhā l-ijtihād",
        "referenceUrl": "https://maqraah.net/corpus/library/40/?lang=ar",
        "referenceLabel": "Al-Waraqat fi Usul al-Fiqh",
        "keyPoints": [
          "Identify the qualification at the end of al-Juwayni’s definition. Ask your teacher how it limits the term.",
          "Check the wording against Al-Waraqat fi Usul al-Fiqh before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "al-waraqat-reading-1-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "وَالْفِقْهُ مَعْرِفَةُ ___ الشَّرْعِيَّةِ الَّتِي طَرِيقُهَا الِاجْتِهَادُ",
            "englishTemplate": "Fiqh is knowledge of ___ arrived at through juristic reasoning",
            "correctOption": "الْأَحْكَامِ",
            "options": [
              "الْأَحْكَامِ",
              "وَالْفِقْهُ",
              "مَعْرِفَةُ"
            ],
            "hint": "Recall the phrase meaning “the rulings of sacred law”.",
            "explanation": "Fiqh is knowledge of the rulings of sacred law arrived at through juristic reasoning"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "al-waraqat-reading-1-0",
              "arabic": "وَالْفِقْهُ مَعْرِفَةُ",
              "english": "Fiqh is knowledge of"
            },
            {
              "id": "al-waraqat-reading-1-1",
              "arabic": "الْأَحْكَامِ الشَّرْعِيَّةِ",
              "english": "the rulings of sacred law"
            },
            {
              "id": "al-waraqat-reading-1-2",
              "arabic": "الَّتِي طَرِيقُهَا الِاجْتِهَادُ",
              "english": "arrived at through juristic reasoning"
            }
          ]
        }
      },
      {
        "id": "al-waraqat-reading-2",
        "number": 2,
        "title": "Seven categories",
        "arabicTitle": "أَقْسَامُ الْأَحْكَامِ",
        "summary": "Separate the first five categories from the final pair. Discuss how their functions differ.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "وَالْأَحْكَامُ الشَّرْعِيَّةُ سَبْعَةٌ: الْوَاجِبُ وَالْمَنْدُوبُ وَالْمُبَاحُ وَالْمَحْظُورُ وَالْمَكْرُوهُ وَالصَّحِيحُ وَالْبَاطِلُ",
        "englishTranslation": "The legal categories are seven: obligatory, recommended, permissible, prohibited, disliked, valid and invalid",
        "transliteration": "Wa-l-aḥkāmu sh-sharʿiyyatu sabʿah: al-wājibu wa-l-mandūbu wa-l-mubāḥu wa-l-maḥẓūru wa-l-makrūhu wa-ṣ-ṣaḥīḥu wa-l-bāṭil",
        "referenceUrl": "https://maqraah.net/corpus/library/40/?lang=ar",
        "referenceLabel": "Al-Waraqat fi Usul al-Fiqh",
        "keyPoints": [
          "Separate the first five categories from the final pair. Discuss how their functions differ.",
          "Check the wording against Al-Waraqat fi Usul al-Fiqh before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "al-waraqat-reading-2-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "وَالْأَحْكَامُ الشَّرْعِيَّةُ سَبْعَةٌ: الْوَاجِبُ وَالْمَنْدُوبُ ___ وَالْمَحْظُورُ وَالْمَكْرُوهُ وَالصَّحِيحُ وَالْبَاطِلُ",
            "englishTemplate": "The legal categories are seven: ___ prohibited, disliked, valid and invalid",
            "correctOption": "وَالْمُبَاحُ",
            "options": [
              "وَالْمُبَاحُ",
              "وَالْأَحْكَامُ",
              "الشَّرْعِيَّةُ"
            ],
            "hint": "Recall the phrase meaning “obligatory, recommended, permissible,”.",
            "explanation": "The legal categories are seven: obligatory, recommended, permissible, prohibited, disliked, valid and invalid"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "al-waraqat-reading-2-0",
              "arabic": "وَالْأَحْكَامُ الشَّرْعِيَّةُ سَبْعَةٌ:",
              "english": "The legal categories are seven:"
            },
            {
              "id": "al-waraqat-reading-2-1",
              "arabic": "الْوَاجِبُ وَالْمَنْدُوبُ وَالْمُبَاحُ",
              "english": "obligatory, recommended, permissible,"
            },
            {
              "id": "al-waraqat-reading-2-2",
              "arabic": "وَالْمَحْظُورُ وَالْمَكْرُوهُ",
              "english": "prohibited, disliked,"
            },
            {
              "id": "al-waraqat-reading-2-3",
              "arabic": "وَالصَّحِيحُ وَالْبَاطِلُ",
              "english": "valid and invalid"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "unwan-al-hikam",
    "title": "Unwan al-Hikam",
    "arabicTitle": "عنوان الحكم",
    "author": "Abu al-Fath al-Busti",
    "authorArabic": "أبو الفتح البستي",
    "discipline": "Adab",
    "description": "A classical poem of wisdom and ethical counsel.",
    "scholarId": "",
    "mustawa": 4,
    "level": "Advanced",
    "motif": "arch",
    "stages": [
      {
        "id": "unwan-al-hikam-reading-1",
        "number": 1,
        "title": "Gain and loss",
        "arabicTitle": "الرِّبْحُ وَالْخُسْرَانُ",
        "summary": "Find the two pairs of opposites in the opening verse. Read the poem as moral counsel.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "زِيَادَةُ الْمَرْءِ فِي دُنْيَاهُ نُقْصَانُ وَرِبْحُهُ غَيْرَ مَحْضِ الْخَيْرِ خُسْرَانُ",
        "englishTranslation": "A person’s increase in worldly things is a decrease and gain apart from pure good is loss",
        "transliteration": "Ziyādatu l-marʾi fī dunyāhu nuqṣānu wa-ribḥuhu ghayra maḥḍi l-khayri khusrān",
        "referenceUrl": "https://ar.wikisource.org/wiki/عنوان_الحكم",
        "referenceLabel": "Unwan al-Hikam",
        "keyPoints": [
          "Find the two pairs of opposites in the opening verse. Read the poem as moral counsel.",
          "Check the wording against Unwan al-Hikam before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "unwan-al-hikam-reading-1-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "زِيَادَةُ الْمَرْءِ فِي دُنْيَاهُ ___ وَرِبْحُهُ غَيْرَ مَحْضِ الْخَيْرِ خُسْرَانُ",
            "englishTemplate": "A person’s increase ___ and gain apart from pure good is loss",
            "correctOption": "نُقْصَانُ",
            "options": [
              "نُقْصَانُ",
              "زِيَادَةُ",
              "الْمَرْءِ"
            ],
            "hint": "Recall the phrase meaning “in worldly things is a decrease”.",
            "explanation": "A person’s increase in worldly things is a decrease and gain apart from pure good is loss"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "unwan-al-hikam-reading-1-0",
              "arabic": "زِيَادَةُ الْمَرْءِ",
              "english": "A person’s increase"
            },
            {
              "id": "unwan-al-hikam-reading-1-1",
              "arabic": "فِي دُنْيَاهُ نُقْصَانُ",
              "english": "in worldly things is a decrease"
            },
            {
              "id": "unwan-al-hikam-reading-1-2",
              "arabic": "وَرِبْحُهُ غَيْرَ مَحْضِ الْخَيْرِ",
              "english": "and gain apart from pure good"
            },
            {
              "id": "unwan-al-hikam-reading-1-3",
              "arabic": "خُسْرَانُ",
              "english": "is loss"
            }
          ]
        }
      },
      {
        "id": "unwan-al-hikam-reading-2",
        "number": 2,
        "title": "What lasts?",
        "arabicTitle": "دَوَامُ الْحَظِّ",
        "summary": "Compare the sounds and meanings of wijdān and fuqdān in this verse.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "وَكُلُّ وِجْدَانِ حَظٍّ لَا ثَبَاتَ لَهُ فَإِنَّ مَعْنَاهُ فِي التَّحْقِيقِ فُقْدَانُ",
        "englishTranslation": "Every acquisition of good fortune that does not last amounts in truth to loss",
        "transliteration": "Wa-kullu wijdāni ḥaẓẓin lā thabāta lahu fa-inna maʿnāhu fī t-taḥqīqi fuqdān",
        "referenceUrl": "https://ar.wikisource.org/wiki/عنوان_الحكم",
        "referenceLabel": "Unwan al-Hikam",
        "keyPoints": [
          "Compare the sounds and meanings of wijdān and fuqdān in this verse.",
          "Check the wording against Unwan al-Hikam before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "unwan-al-hikam-reading-2-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "وَكُلُّ وِجْدَانِ حَظٍّ لَا ___ لَهُ فَإِنَّ مَعْنَاهُ فِي التَّحْقِيقِ فُقْدَانُ",
            "englishTemplate": "Every acquisition of good fortune ___ amounts in truth to loss",
            "correctOption": "ثَبَاتَ",
            "options": [
              "ثَبَاتَ",
              "وَكُلُّ",
              "وِجْدَانِ"
            ],
            "hint": "Recall the phrase meaning “that does not last”.",
            "explanation": "Every acquisition of good fortune that does not last amounts in truth to loss"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "unwan-al-hikam-reading-2-0",
              "arabic": "وَكُلُّ وِجْدَانِ حَظٍّ",
              "english": "Every acquisition of good fortune"
            },
            {
              "id": "unwan-al-hikam-reading-2-1",
              "arabic": "لَا ثَبَاتَ لَهُ",
              "english": "that does not last"
            },
            {
              "id": "unwan-al-hikam-reading-2-2",
              "arabic": "فَإِنَّ مَعْنَاهُ",
              "english": "amounts"
            },
            {
              "id": "unwan-al-hikam-reading-2-3",
              "arabic": "فِي التَّحْقِيقِ فُقْدَانُ",
              "english": "in truth to loss"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "al-rahbiyyah",
    "title": "Al-Rahbiyyah",
    "arabicTitle": "بغية الباحث عن جمل الموارث",
    "author": "Muhammad ibn Ali al-Rahbi",
    "authorArabic": "محمد بن علي الرحبي",
    "discipline": "Inheritance",
    "description": "A didactic poem introducing the Islamic science of inheritance.",
    "scholarId": "",
    "mustawa": 4,
    "level": "Advanced",
    "motif": "arch",
    "stages": [
      {
        "id": "al-rahbiyyah-reading-1",
        "number": 1,
        "title": "Opening praise",
        "arabicTitle": "مُقَدِّمَةُ الرَّحَبِيَّةِ",
        "summary": "Memorize the opening two lines as paired half-lines. Notice the rhyme before moving to the rules of inheritance.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "أَوَّلُ مَا نَسْتَفْتِحُ الْمَقَالَا بِذِكْرِ حَمْدِ رَبِّنَا تَعَالَى فَالْحَمْدُ لِلَّهِ عَلَى مَا أَنْعَمَا حَمْدًا بِهِ يَجْلُو عَنِ الْقَلْبِ الْعَمَى",
        "englishTranslation": "We begin our discourse by praising our exalted Lord. All praise is Allah’s for His gifts, a praise through which He clears blindness from the heart.",
        "transliteration": "Awwalu mā nastaftiḥu l-maqālā bi-dhikri ḥamdi rabbinā taʿālā. Fa-l-ḥamdu lillāhi ʿalā mā anʿamā ḥamdan bihi yajlū ʿani l-qalbi l-ʿamā",
        "referenceUrl": "https://islamhouse.com/ar/books/2832286/",
        "referenceLabel": "Al-Rahbiyyah",
        "keyPoints": [
          "Memorize the opening two lines as paired half-lines. Notice the rhyme before moving to the rules of inheritance.",
          "Check the wording against Al-Rahbiyyah before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "al-rahbiyyah-reading-1-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "أَوَّلُ مَا نَسْتَفْتِحُ الْمَقَالَا بِذِكْرِ حَمْدِ رَبِّنَا تَعَالَى فَالْحَمْدُ لِلَّهِ عَلَى مَا أَنْعَمَا حَمْدًا بِهِ يَجْلُو عَنِ ___ الْعَمَى",
            "englishTemplate": "We begin our discourse by praising our exalted Lord. All praise is Allah’s for His gifts, ___",
            "correctOption": "الْقَلْبِ",
            "options": [
              "الْقَلْبِ",
              "أَوَّلُ",
              "نَسْتَفْتِحُ"
            ],
            "hint": "Recall the phrase meaning “a praise through which He clears blindness from the heart.”.",
            "explanation": "We begin our discourse by praising our exalted Lord. All praise is Allah’s for His gifts, a praise through which He clears blindness from the heart."
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "al-rahbiyyah-reading-1-0",
              "arabic": "أَوَّلُ مَا نَسْتَفْتِحُ الْمَقَالَا",
              "english": "We begin our discourse"
            },
            {
              "id": "al-rahbiyyah-reading-1-1",
              "arabic": "بِذِكْرِ حَمْدِ رَبِّنَا تَعَالَى",
              "english": "by praising our exalted Lord."
            },
            {
              "id": "al-rahbiyyah-reading-1-2",
              "arabic": "فَالْحَمْدُ لِلَّهِ عَلَى مَا أَنْعَمَا",
              "english": "All praise is Allah’s for His gifts,"
            },
            {
              "id": "al-rahbiyyah-reading-1-3",
              "arabic": "حَمْدًا بِهِ يَجْلُو عَنِ الْقَلْبِ الْعَمَى",
              "english": "a praise through which He clears blindness from the heart."
            }
          ]
        }
      }
    ]
  },
  {
    "id": "zad-al-mustaqni",
    "title": "Zad al-Mustaqni",
    "arabicTitle": "زاد المستقنع في اختصار المقنع",
    "author": "Musa al-Hajjawi",
    "authorArabic": "موسى الحجاوي",
    "discipline": "Fiqh",
    "description": "A concise advanced manual of Hanbali jurisprudence.",
    "scholarId": "",
    "mustawa": 5,
    "level": "Advanced",
    "motif": "arch",
    "stages": [
      {
        "id": "zad-al-mustaqni-reading-1",
        "number": 1,
        "title": "Defining purification",
        "arabicTitle": "تَعْرِيفُ الطَّهَارَةِ",
        "summary": "Read the opening of the chapter on purification. Ask a teacher for an example of each term in this Hanbali definition.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "وَهِيَ ارْتِفَاعُ الْحَدَثِ وَمَا فِي مَعْنَاهُ وَزَوَالُ الْخَبَثِ",
        "englishTranslation": "It is the lifting of ritual impurity and what is equivalent to it and the removal of physical impurity",
        "transliteration": "Wa-hiya irtifāʿu l-ḥadathi wa-mā fī maʿnāhu wa-zawālu l-khabath",
        "referenceUrl": "https://islamcontent.com/storage/contents/16034/ar-2832686-zad-alkhamis-alqasim-hawashy-third.pdf#page=33",
        "referenceLabel": "Zad al-Mustaqni",
        "keyPoints": [
          "Read the opening of the chapter on purification. Ask a teacher for an example of each term in this Hanbali definition.",
          "Check the wording against Zad al-Mustaqni before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "zad-al-mustaqni-reading-1-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "وَهِيَ ارْتِفَاعُ ___ وَمَا فِي مَعْنَاهُ وَزَوَالُ الْخَبَثِ",
            "englishTemplate": "___ and what is equivalent to it and the removal of physical impurity",
            "correctOption": "الْحَدَثِ",
            "options": [
              "الْحَدَثِ",
              "وَهِيَ",
              "ارْتِفَاعُ"
            ],
            "hint": "Recall the phrase meaning “It is the lifting of ritual impurity”.",
            "explanation": "It is the lifting of ritual impurity and what is equivalent to it and the removal of physical impurity"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "zad-al-mustaqni-reading-1-0",
              "arabic": "وَهِيَ ارْتِفَاعُ الْحَدَثِ",
              "english": "It is the lifting of ritual impurity"
            },
            {
              "id": "zad-al-mustaqni-reading-1-1",
              "arabic": "وَمَا فِي مَعْنَاهُ",
              "english": "and what is equivalent to it"
            },
            {
              "id": "zad-al-mustaqni-reading-1-2",
              "arabic": "وَزَوَالُ الْخَبَثِ",
              "english": "and the removal of physical impurity"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "sahihayn-agreed",
    "title": "Hadith agreed upon",
    "arabicTitle": "المتفق عليه من الصحيحين",
    "author": "Imam al-Bukhari & Imam Muslim",
    "authorArabic": "البخاري ومسلم",
    "discipline": "Hadith",
    "description": "Compare narrations in the two Sahih collections. Classification pending review.",
    "scholarId": "",
    "mustawa": 6,
    "level": "Advanced",
    "motif": "arch",
    "stages": [
      {
        "id": "sahihayn-agreed-reading-1",
        "number": 1,
        "title": "Speech and faith",
        "arabicTitle": "الْإِيمَانُ وَالْقَوْلُ",
        "summary": "Compare the position of this clause in Bukhari 6018 and Muslim 47a. Keep each account’s wording separate.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
        "englishTranslation": "Whoever believes in Allah and the Last Day should speak good or stay silent",
        "transliteration": "Man kāna yuʾminu bi-llāhi wa-l-yawmi l-ākhiri fal-yaqul khayran aw li-yaṣmut",
        "referenceUrl": "https://sunnah.com/muslim:47a",
        "referenceLabel": "Sahih Muslim 47a",
        "keyPoints": [
          "Compare the position of this clause in Bukhari 6018 and Muslim 47a. Keep each account’s wording separate.",
          "Check the wording against Sahih Muslim 47a before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "sahihayn-agreed-reading-1-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ ___ أَوْ لِيَصْمُتْ",
            "englishTemplate": "Whoever believes in Allah and the Last Day ___ or stay silent",
            "correctOption": "خَيْرًا",
            "options": [
              "خَيْرًا",
              "مَنْ",
              "كَانَ"
            ],
            "hint": "Recall the phrase meaning “should speak good”.",
            "explanation": "Whoever believes in Allah and the Last Day should speak good or stay silent"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "sahihayn-agreed-reading-1-0",
              "arabic": "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ",
              "english": "Whoever believes in Allah"
            },
            {
              "id": "sahihayn-agreed-reading-1-1",
              "arabic": "وَالْيَوْمِ الْآخِرِ",
              "english": "and the Last Day"
            },
            {
              "id": "sahihayn-agreed-reading-1-2",
              "arabic": "فَلْيَقُلْ خَيْرًا",
              "english": "should speak good"
            },
            {
              "id": "sahihayn-agreed-reading-1-3",
              "arabic": "أَوْ لِيَصْمُتْ",
              "english": "or stay silent"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "bukhari-afrad",
    "title": "Unique narrations of al-Bukhari",
    "arabicTitle": "أفراد البخاري",
    "author": "Imam Muhammad al-Bukhari",
    "authorArabic": "الإمام محمد البخاري",
    "discipline": "Hadith",
    "description": "Selected reports from Sahih al-Bukhari. Classification pending review.",
    "scholarId": "",
    "mustawa": 6,
    "level": "Advanced",
    "motif": "arch",
    "stages": [
      {
        "id": "bukhari-afrad-reading-1",
        "number": 1,
        "title": "Two blessings",
        "arabicTitle": "نِعْمَتَانِ",
        "summary": "Which dual pronoun refers back to the opening noun? Identify the two blessings before reading the last phrase.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ الصِّحَّةُ وَالْفَرَاغُ",
        "englishTranslation": "Two blessings are undervalued by many people: health and free time",
        "transliteration": "Niʿmatāni maghbūnun fīhimā kathīrun mina n-nāsi aṣ-ṣiḥḥatu wa-l-farāgh",
        "referenceUrl": "https://sunnah.com/bukhari:6412",
        "referenceLabel": "Sahih al-Bukhari 6412",
        "keyPoints": [
          "Which dual pronoun refers back to the opening noun? Identify the two blessings before reading the last phrase.",
          "Check the wording against Sahih al-Bukhari 6412 before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "bukhari-afrad-reading-1-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ ___ وَالْفَرَاغُ",
            "englishTemplate": "Two blessings are undervalued by many people: ___",
            "correctOption": "الصِّحَّةُ",
            "options": [
              "الصِّحَّةُ",
              "نِعْمَتَانِ",
              "مَغْبُونٌ"
            ],
            "hint": "Recall the phrase meaning “health and free time”.",
            "explanation": "Two blessings are undervalued by many people: health and free time"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "bukhari-afrad-reading-1-0",
              "arabic": "نِعْمَتَانِ مَغْبُونٌ فِيهِمَا",
              "english": "Two blessings are undervalued by"
            },
            {
              "id": "bukhari-afrad-reading-1-1",
              "arabic": "كَثِيرٌ مِنَ النَّاسِ",
              "english": "many people:"
            },
            {
              "id": "bukhari-afrad-reading-1-2",
              "arabic": "الصِّحَّةُ وَالْفَرَاغُ",
              "english": "health and free time"
            }
          ]
        }
      },
      {
        "id": "bukhari-afrad-reading-2",
        "number": 2,
        "title": "Learning and teaching",
        "arabicTitle": "تَعَلُّمُ الْقُرْآنِ",
        "summary": "Read the report from Uthman and distinguish the two verbs formed from the same root.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
        "englishTranslation": "The best among you are those who learn the Quran and teach it",
        "transliteration": "Khayrukum man taʿallama l-Qurʾāna wa-ʿallamahu",
        "referenceUrl": "https://sunnah.com/bukhari:5027",
        "referenceLabel": "Sahih al-Bukhari 5027",
        "keyPoints": [
          "Read the report from Uthman and distinguish the two verbs formed from the same root.",
          "Check the wording against Sahih al-Bukhari 5027 before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "bukhari-afrad-reading-2-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "خَيْرُكُمْ مَنْ تَعَلَّمَ ___ وَعَلَّمَهُ",
            "englishTemplate": "The best among you ___ and teach it",
            "correctOption": "الْقُرْآنَ",
            "options": [
              "الْقُرْآنَ",
              "خَيْرُكُمْ",
              "مَنْ"
            ],
            "hint": "Recall the phrase meaning “are those who learn the Quran”.",
            "explanation": "The best among you are those who learn the Quran and teach it"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "bukhari-afrad-reading-2-0",
              "arabic": "خَيْرُكُمْ",
              "english": "The best among you"
            },
            {
              "id": "bukhari-afrad-reading-2-1",
              "arabic": "مَنْ تَعَلَّمَ الْقُرْآنَ",
              "english": "are those who learn the Quran"
            },
            {
              "id": "bukhari-afrad-reading-2-2",
              "arabic": "وَعَلَّمَهُ",
              "english": "and teach it"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "muslim-afrad",
    "title": "Unique narrations of Muslim",
    "arabicTitle": "أفراد مسلم",
    "author": "Imam Muslim ibn al-Hajjaj",
    "authorArabic": "الإمام مسلم بن الحجاج",
    "discipline": "Hadith",
    "description": "Selected excerpts from Sahih Muslim. Classification pending review.",
    "scholarId": "",
    "mustawa": 6,
    "level": "Advanced",
    "motif": "arch",
    "stages": [
      {
        "id": "muslim-afrad-reading-1",
        "number": 1,
        "title": "Purification and praise",
        "arabicTitle": "الطُّهُورُ وَالْحَمْدُ",
        "summary": "This is the opening of a longer narration. Read the source and find the next image involving heaven and earth.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "الطُّهُورُ شَطْرُ الْإِيمَانِ وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ",
        "englishTranslation": "Purification is half of faith and the words “Praise be to Allah” fill the scale",
        "transliteration": "Aṭ-ṭuhūru shaṭru l-īmāni wa-l-ḥamdu lillāhi tamlaʾu l-mīzān",
        "referenceUrl": "https://sunnah.com/muslim:223",
        "referenceLabel": "Sahih Muslim 223",
        "keyPoints": [
          "This is the opening of a longer narration. Read the source and find the next image involving heaven and earth.",
          "Check the wording against Sahih Muslim 223 before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "muslim-afrad-reading-1-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "الطُّهُورُ شَطْرُ الْإِيمَانِ وَالْحَمْدُ لِلَّهِ تَمْلَأُ ___",
            "englishTemplate": "Purification is half of faith and the words “Praise be to Allah” ___",
            "correctOption": "الْمِيزَانَ",
            "options": [
              "الْمِيزَانَ",
              "الطُّهُورُ",
              "شَطْرُ"
            ],
            "hint": "Recall the phrase meaning “fill the scale”.",
            "explanation": "Purification is half of faith and the words “Praise be to Allah” fill the scale"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "muslim-afrad-reading-1-0",
              "arabic": "الطُّهُورُ شَطْرُ الْإِيمَانِ",
              "english": "Purification is half of faith"
            },
            {
              "id": "muslim-afrad-reading-1-1",
              "arabic": "وَالْحَمْدُ لِلَّهِ",
              "english": "and the words “Praise be to Allah”"
            },
            {
              "id": "muslim-afrad-reading-1-2",
              "arabic": "تَمْلَأُ الْمِيزَانَ",
              "english": "fill the scale"
            }
          ]
        }
      },
      {
        "id": "muslim-afrad-reading-2",
        "number": 2,
        "title": "The path of knowledge",
        "arabicTitle": "طَرِيقُ الْعِلْمِ",
        "summary": "Notice how the image of a path connects the beginning and end of this excerpt. Read the rest of the report.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
        "englishTranslation": "Whoever takes a path seeking knowledge on it, Allah thereby makes easy for him a path to Paradise",
        "transliteration": "Wa-man salaka ṭarīqan yaltamisu fīhi ʿilman sahhala llāhu lahu bihi ṭarīqan ilā l-jannah",
        "referenceUrl": "https://sunnah.com/muslim:2699a",
        "referenceLabel": "Sahih Muslim 2699a",
        "keyPoints": [
          "Notice how the image of a path connects the beginning and end of this excerpt. Read the rest of the report.",
          "Check the wording against Sahih Muslim 2699a before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "muslim-afrad-reading-2-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ ___ سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
            "englishTemplate": "Whoever takes a path ___ Allah thereby makes easy for him a path to Paradise",
            "correctOption": "عِلْمًا",
            "options": [
              "عِلْمًا",
              "وَمَنْ",
              "سَلَكَ"
            ],
            "hint": "Recall the phrase meaning “seeking knowledge on it,”.",
            "explanation": "Whoever takes a path seeking knowledge on it, Allah thereby makes easy for him a path to Paradise"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "muslim-afrad-reading-2-0",
              "arabic": "وَمَنْ سَلَكَ طَرِيقًا",
              "english": "Whoever takes a path"
            },
            {
              "id": "muslim-afrad-reading-2-1",
              "arabic": "يَلْتَمِسُ فِيهِ عِلْمًا",
              "english": "seeking knowledge on it,"
            },
            {
              "id": "muslim-afrad-reading-2-2",
              "arabic": "سَهَّلَ اللَّهُ لَهُ بِهِ",
              "english": "Allah thereby makes easy for him"
            },
            {
              "id": "muslim-afrad-reading-2-3",
              "arabic": "طَرِيقًا إِلَى الْجَنَّةِ",
              "english": "a path to Paradise"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "zawaid-hadith",
    "title": "Additional Hadith Readings",
    "arabicTitle": "قِرَاءَاتٌ مِنْ جَامِعِ التِّرْمِذِيِّ",
    "author": "Imam al-Tirmidhi",
    "authorArabic": "الإمام الترمذي",
    "discipline": "Hadith",
    "description": "Selected reports from Jamiʿ al-Tirmidhi. Check grading with a teacher. Classification pending review.",
    "scholarId": "",
    "mustawa": 6,
    "level": "Advanced",
    "motif": "arch",
    "stages": [
      {
        "id": "zawaid-hadith-reading-1",
        "number": 1,
        "title": "A simple charity",
        "arabicTitle": "التَّبَسُّمُ",
        "summary": "Find two more acts in the full report and check its grading with a teacher.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ",
        "englishTranslation": "Your smile in your brother’s face counts as charity for you",
        "transliteration": "Tabassumuka fī wajhi akhīka laka ṣadaqah",
        "referenceUrl": "https://sunnah.com/tirmidhi:1956",
        "referenceLabel": "Jamiʿ al-Tirmidhi 1956",
        "keyPoints": [
          "Find two more acts in the full report and check its grading with a teacher.",
          "Check the wording against Jamiʿ al-Tirmidhi 1956 before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "zawaid-hadith-reading-1-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ ___",
            "englishTemplate": "Your smile in your brother’s face ___",
            "correctOption": "صَدَقَةٌ",
            "options": [
              "صَدَقَةٌ",
              "تَبَسُّمُكَ",
              "وَجْهِ"
            ],
            "hint": "Recall the phrase meaning “counts as charity for you”.",
            "explanation": "Your smile in your brother’s face counts as charity for you"
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "zawaid-hadith-reading-1-0",
              "arabic": "تَبَسُّمُكَ",
              "english": "Your smile"
            },
            {
              "id": "zawaid-hadith-reading-1-1",
              "arabic": "فِي وَجْهِ أَخِيكَ",
              "english": "in your brother’s face"
            },
            {
              "id": "zawaid-hadith-reading-1-2",
              "arabic": "لَكَ صَدَقَةٌ",
              "english": "counts as charity for you"
            }
          ]
        }
      },
      {
        "id": "zawaid-hadith-reading-2",
        "number": 2,
        "title": "Leaving doubt",
        "arabicTitle": "تَرْكُ الرِّيبَةِ",
        "summary": "Compare the affirmative and negative clauses. Read the collection’s grading and discuss it with your teacher.",
        "estimatedMinutes": 4,
        "xpReward": 30,
        "arabicText": "دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ فَإِنَّ الصِّدْقَ طُمَأْنِينَةٌ وَإِنَّ الْكَذِبَ رِيبَةٌ",
        "englishTranslation": "Leave what gives you doubt for what does not. Truthfulness brings peace of mind and lying brings doubt.",
        "transliteration": "Daʿ mā yarībuka ilā mā lā yarībuka fa-inna ṣ-ṣidqa ṭumaʾnīnatun wa-inna l-kadhiba rībah",
        "referenceUrl": "https://sunnah.com/tirmidhi:2518",
        "referenceLabel": "Jamiʿ al-Tirmidhi 2518",
        "keyPoints": [
          "Compare the affirmative and negative clauses. Read the collection’s grading and discuss it with your teacher.",
          "Check the wording against Jamiʿ al-Tirmidhi 2518 before memorizing."
        ],
        "clozeQuestions": [
          {
            "id": "zawaid-hadith-reading-2-recall",
            "promptEn": "Which word completes the passage?",
            "arabicTemplate": "دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ فَإِنَّ ___ طُمَأْنِينَةٌ وَإِنَّ الْكَذِبَ رِيبَةٌ",
            "englishTemplate": "Leave what gives you doubt for what does not. ___ and lying brings doubt.",
            "correctOption": "الصِّدْقَ",
            "options": [
              "الصِّدْقَ",
              "دَعْ",
              "يَرِيبُكَ"
            ],
            "hint": "Recall the phrase meaning “Truthfulness brings peace of mind”.",
            "explanation": "Leave what gives you doubt for what does not. Truthfulness brings peace of mind and lying brings doubt."
          }
        ],
        "sequenceChallenge": {
          "title": "Restore the passage",
          "instruction": "Choose the phrases in their reading order.",
          "items": [
            {
              "id": "zawaid-hadith-reading-2-0",
              "arabic": "دَعْ مَا يَرِيبُكَ",
              "english": "Leave what gives you doubt"
            },
            {
              "id": "zawaid-hadith-reading-2-1",
              "arabic": "إِلَى مَا لَا يَرِيبُكَ",
              "english": "for what does not."
            },
            {
              "id": "zawaid-hadith-reading-2-2",
              "arabic": "فَإِنَّ الصِّدْقَ طُمَأْنِينَةٌ",
              "english": "Truthfulness brings peace of mind"
            },
            {
              "id": "zawaid-hadith-reading-2-3",
              "arabic": "وَإِنَّ الْكَذِبَ رِيبَةٌ",
              "english": "and lying brings doubt."
            }
          ]
        }
      }
    ]
  }
];
