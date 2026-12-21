import type { MatnBook } from '../types';

// Classical Arabic matn excerpts; English aids are editorial drafts.
export const PRAYER_BOOK: MatnBook = {
  "id": "shurut-al-salah",
  "title": "Shurut al-Salah",
  "arabicTitle": "شُرُوطُ الصَّلَاةِ وَأَرْكَانُهَا وَوَاجِبَاتُهَا",
  "author": "Muhammad ibn Abd al-Wahhab",
  "authorArabic": "محمد بن عبد الوهاب",
  "scholarId": "ibn-abd-al-wahhab",
  "discipline": "Fiqh",
  "mustawa": 2,
  "level": "Foundational",
  "description": "A concise manual on the conditions, pillars and obligations of prayer. Memorize the three core lists; the detailed explanations are not yet included.",
  "motif": "arch",
  "sourceUrl": "https://islamhouse.com/ar/books/264151/",
  "sourceLabel": "Arabic source edition · IslamHouse",
  "stages": [
    {
      "id": "shurut-salah-1",
      "number": 1,
      "title": "The Nine Conditions of Prayer",
      "arabicTitle": "شُرُوطُ الصَّلَاةِ التِّسْعَةُ",
      "summary": "Memorize the author's opening list of the nine conditions of prayer as presented in this primer.",
      "estimatedMinutes": 5,
      "xpReward": 40,
      "arabicText": "شُرُوطُ الصَّلَاةِ تِسْعَةٌ: الإِسْلَامُ، وَالْعَقْلُ، وَالتَّمْيِيزُ، وَرَفْعُ الْحَدَثِ، وَإِزَالَةُ النَّجَاسَةِ، وَسَتْرُ الْعَوْرَةِ، وَدُخُولُ الْوَقْتِ، وَاسْتِقْبَالُ الْقِبْلَةِ، وَالنِّيَّةُ.",
      "transliteration": "Shurutu as-salati tis'atun: al-Islamu, wal-'aqlu, wat-tamyizu, wa raf'u al-hadathi, wa izalatu an-najasati, wa satru al-'awrati, wa dukhulu al-waqti, wa istiqbalu al-qiblati, wan-niyyatu.",
      "englishTranslation": "The conditions of prayer are nine: Islam, sound mind, discernment, removal of ritual impurity, removal of physical impurity, covering the required parts of the body, the entrance of the prayer time, facing the qiblah, and intention.",
      "keyPoints": [
        "This is the list as presented in the author's introductory Hanbali primer; details are studied with a qualified teacher.",
        "Distinguish purification from ritual impurity and removal of physical impurity.",
        "Memorize the order, then study the explanations of each condition."
      ],
      "clozeQuestions": [
        {
          "id": "shurut-salah-1-q1",
          "promptEn": "How many conditions does the author list?",
          "arabicTemplate": "شُرُوطُ الصَّلَاةِ ___.",
          "englishTemplate": "The conditions of prayer are ___.",
          "correctOption": "تِسْعَةٌ",
          "options": [
            "ثَلَاثَةٌ",
            "تِسْعَةٌ",
            "خَمْسَةٌ",
            "سَبْعَةٌ"
          ],
          "hint": "Count the items in the list.",
          "explanation": "The opening sentence identifies nine conditions."
        },
        {
          "id": "shurut-salah-1-q2",
          "promptEn": "Recall the condition that follows entry of the prayer time.",
          "arabicTemplate": "وَدُخُولُ الْوَقْتِ، وَ___، وَالنِّيَّةُ.",
          "englishTemplate": "The entrance of the prayer time, ___, and intention.",
          "correctOption": "اسْتِقْبَالُ الْقِبْلَةِ",
          "options": [
            "رَفْعُ الْحَدَثِ",
            "سَتْرُ الْعَوْرَةِ",
            "اسْتِقْبَالُ الْقِبْلَةِ",
            "إِزَالَةُ النَّجَاسَةِ"
          ],
          "hint": "It refers to the direction faced during prayer.",
          "explanation": "Facing the qiblah appears immediately before intention in this list."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct the List of Nine Conditions",
        "instruction": "Arrange the three groups in the order used in the opening passage.",
        "items": [
          {
            "id": "shurut-group-1",
            "arabic": "الإِسْلَامُ، وَالْعَقْلُ، وَالتَّمْيِيزُ",
            "english": "Islam, sound mind, discernment"
          },
          {
            "id": "shurut-group-2",
            "arabic": "وَرَفْعُ الْحَدَثِ، وَإِزَالَةُ النَّجَاسَةِ، وَسَتْرُ الْعَوْرَةِ",
            "english": "Removal of ritual impurity, physical impurity, and covering the required parts of the body"
          },
          {
            "id": "shurut-group-3",
            "arabic": "وَدُخُولُ الْوَقْتِ، وَاسْتِقْبَالُ الْقِبْلَةِ، وَالنِّيَّةُ",
            "english": "Entry of prayer time, facing the qiblah, intention"
          }
        ]
      }
    },
    {
      "id": "shurut-salah-2",
      "number": 2,
      "title": "The Fourteen Pillars of Prayer",
      "arabicTitle": "أَرْكَانُ الصَّلَاةِ",
      "summary": "Memorize the author's list in its textual order, as recorded in the linked Arabic edition.",
      "estimatedMinutes": 6,
      "xpReward": 40,
      "arabicText": "وَأَرْكَانُ الصَّلَاةِ أَرْبَعَةَ عَشَرَ: الْقِيَامُ مَعَ الْقُدْرَةِ، وَتَكْبِيرَةُ الْإِحْرَامِ، وَقِرَاءَةُ الْفَاتِحَةِ، وَالرُّكُوعُ، وَالرَّفْعُ مِنْهُ، وَالسُّجُودُ عَلَى الْأَعْضَاءِ السَّبْعَةِ، وَالِاعْتِدَالُ مِنْهُ، وَالْجَلْسَةُ بَيْنَ السَّجْدَتَيْنِ، وَالطُّمَأْنِينَةُ فِي جَمِيعِ الْأَرْكَانِ، وَالتَّرْتِيبُ، وَالتَّشَهُّدُ الْأَخِيرُ، وَالْجُلُوسُ لَهُ، وَالصَّلَاةُ عَلَى النَّبِيِّ ﷺ، وَالتَّسْلِيمَتَانِ.",
      "transliteration": "Wa arkānu ṣ-ṣalāti arbaʿata ʿashar: al-qiyāmu maʿa l-qudrah, wa takbīratu l-iḥrām, wa qirāʾatu l-fātiḥah; war-rukūʿ, war-rafʿu minhu, was-sujūdu ʿala l-aʿḍāʾi s-sabʿah, wal-iʿtidālu minhu, wal-jalsatu bayna s-sajdatayn; waṭ-ṭumaʾnīnatu fī jamīʿi l-arkān, wat-tartīb; wat-tashahhudu l-akhīr, wal-julūsu lahu, waṣ-ṣalātu ʿala n-nabiyyi ﷺ, wat-taslīmatān",
      "englishTranslation": "The pillars of prayer are fourteen: standing when able, the opening takbir, reciting al-Fatihah; bowing, rising from it, prostrating on the seven body parts, rising from it upright, sitting between the two prostrations; tranquillity in all the pillars, and their order; the final tashahhud, sitting for it, invoking blessings upon the Prophet ﷺ, and the two taslims.",
      "keyPoints": [
        "This is the order of the author's list, not a demonstration of an entire prayer.",
        "The opening takbir is counted among the pillars; the other takbirs appear in the obligations list.",
        "Learn the application with a qualified teacher."
      ],
      "clozeQuestions": [
        {
          "id": "shurut-salah-2-q1",
          "promptEn": "How many pillars are listed?",
          "arabicTemplate": "وَأَرْكَانُ الصَّلَاةِ ___",
          "englishTemplate": "The pillars of prayer are ___.",
          "correctOption": "أَرْبَعَةَ عَشَرَ",
          "options": [
            "أَرْبَعَةَ عَشَرَ",
            "تِسْعَةٌ",
            "ثَمَانِيَةٌ",
            "عَشَرَةٌ"
          ],
          "hint": "Recall the wording in the passage.",
          "explanation": "The missing wording is أَرْبَعَةَ عَشَرَ."
        },
        {
          "id": "shurut-salah-2-q2",
          "promptEn": "Complete the pillar describing stillness.",
          "arabicTemplate": "وَ___ فِي جَمِيعِ الْأَرْكَانِ",
          "englishTemplate": "And ___ in all the pillars.",
          "correctOption": "الطُّمَأْنِينَةُ",
          "options": [
            "الطُّمَأْنِينَةُ",
            "النِّيَّةُ",
            "الطَّهَارَةُ",
            "الْقِرَاءَةُ"
          ],
          "hint": "Recall the wording in the passage.",
          "explanation": "The missing wording is الطُّمَأْنِينَةُ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct The Fourteen Pillars of Prayer",
        "instruction": "Arrange the groups in the order in which the author lists them.",
        "items": [
          {
            "id": "shurut-salah-2-g1",
            "arabic": "الْقِيَامُ مَعَ الْقُدْرَةِ، وَتَكْبِيرَةُ الْإِحْرَامِ، وَقِرَاءَةُ الْفَاتِحَةِ",
            "english": "standing when able, the opening takbir, reciting al-Fatihah"
          },
          {
            "id": "shurut-salah-2-g2",
            "arabic": "وَالرُّكُوعُ، وَالرَّفْعُ مِنْهُ، وَالسُّجُودُ عَلَى الْأَعْضَاءِ السَّبْعَةِ، وَالِاعْتِدَالُ مِنْهُ، وَالْجَلْسَةُ بَيْنَ السَّجْدَتَيْنِ",
            "english": "bowing, rising from it, prostrating on the seven body parts, rising from it upright, sitting between the two prostrations"
          },
          {
            "id": "shurut-salah-2-g3",
            "arabic": "وَالطُّمَأْنِينَةُ فِي جَمِيعِ الْأَرْكَانِ، وَالتَّرْتِيبُ",
            "english": "tranquillity in all the pillars, and their order"
          },
          {
            "id": "shurut-salah-2-g4",
            "arabic": "وَالتَّشَهُّدُ الْأَخِيرُ، وَالْجُلُوسُ لَهُ، وَالصَّلَاةُ عَلَى النَّبِيِّ ﷺ، وَالتَّسْلِيمَتَانِ",
            "english": "the final tashahhud, sitting for it, invoking blessings upon the Prophet ﷺ, and the two taslims"
          }
        ]
      }
    },
    {
      "id": "shurut-salah-3",
      "number": 3,
      "title": "The Eight Obligations of Prayer",
      "arabicTitle": "وَاجِبَاتُ الصَّلَاةِ",
      "summary": "Memorize the author's list in its textual order, as recorded in the linked Arabic edition.",
      "estimatedMinutes": 6,
      "xpReward": 40,
      "arabicText": "وَالْوَاجِبَاتُ ثَمَانِيَةٌ: جَمِيعُ التَّكْبِيرَاتِ غَيْرَ تَكْبِيرَةِ الْإِحْرَامِ، وَقَوْلُ: سُبْحَانَ رَبِّيَ الْعَظِيمِ فِي الرُّكُوعِ، وَقَوْلُ: سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ لِلْإِمَامِ وَالْمُنْفَرِدِ، وَقَوْلُ رَبَّنَا وَلَكَ الْحَمْدُ لِلْكُلِّ، وَقَوْلُ: سُبْحَانَ رَبِّيَ الْأَعْلَى فِي السُّجُودِ، وَقَوْلُ: رَبِّ اغْفِرْ لِي بَيْنَ السَّجْدَتَيْنِ، وَالتَّشَهُّدُ الْأَوَّلُ وَالْجُلُوسُ لَهُ.",
      "transliteration": "Wal-wājibātu thamāniyah: jamīʿu t-takbīrāti ghayra takbīrati l-iḥrām, wa qawlu subḥāna rabbiya l-ʿaẓīmi fī r-rukūʿ; wa qawlu samiʿa llāhu liman ḥamidahu lil-imāmi wal-munfarid, wa qawlu rabbanā wa laka l-ḥamdu lil-kull; wa qawlu subḥāna rabbiya l-aʿlā fī s-sujūd, wa qawlu rabbi-ghfir lī bayna s-sajdatayn; wat-tashahhudu l-awwalu wal-julūsu lahu",
      "englishTranslation": "The obligations are eight: all takbirs other than the opening takbir, and saying Subhana rabbiya al-azim while bowing; saying Samiʿa Allahu liman hamidah for the imam and the person praying alone, and saying Rabbana wa laka al-hamd for all; saying Subhana rabbiya al-aʿla while prostrating, and saying Rabbi-ghfir li between the two prostrations; the first tashahhud and sitting for it.",
      "keyPoints": [
        "Distinguish the opening takbir from the other takbirs in the author's classification.",
        "The first tashahhud is among the obligations; the final tashahhud appears in the pillars.",
        "Consult a qualified teacher about the application of the text."
      ],
      "clozeQuestions": [
        {
          "id": "shurut-salah-3-q1",
          "promptEn": "How many obligations are listed?",
          "arabicTemplate": "وَالْوَاجِبَاتُ ___",
          "englishTemplate": "The obligations are ___.",
          "correctOption": "ثَمَانِيَةٌ",
          "options": [
            "ثَمَانِيَةٌ",
            "تِسْعَةٌ",
            "عَشَرَةٌ",
            "أَرْبَعَةَ عَشَرَ"
          ],
          "hint": "Recall the wording in the passage.",
          "explanation": "The missing wording is ثَمَانِيَةٌ."
        },
        {
          "id": "shurut-salah-3-q2",
          "promptEn": "Which tashahhud appears in this list?",
          "arabicTemplate": "وَالتَّشَهُّدُ ___ وَالْجُلُوسُ لَهُ",
          "englishTemplate": "The ___ tashahhud and sitting for it.",
          "correctOption": "الْأَوَّلُ",
          "options": [
            "الْأَوَّلُ",
            "الْأَخِيرُ",
            "الثَّالِثُ",
            "الرَّابِعُ"
          ],
          "hint": "Recall the wording in the passage.",
          "explanation": "The missing wording is الْأَوَّلُ."
        }
      ],
      "sequenceChallenge": {
        "title": "Reconstruct The Eight Obligations of Prayer",
        "instruction": "Arrange the groups in the order in which the author lists them.",
        "items": [
          {
            "id": "shurut-salah-3-g1",
            "arabic": "جَمِيعُ التَّكْبِيرَاتِ غَيْرَ تَكْبِيرَةِ الْإِحْرَامِ، وَقَوْلُ: سُبْحَانَ رَبِّيَ الْعَظِيمِ فِي الرُّكُوعِ",
            "english": "all takbirs other than the opening takbir, and saying Subhana rabbiya al-azim while bowing"
          },
          {
            "id": "shurut-salah-3-g2",
            "arabic": "وَقَوْلُ: سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ لِلْإِمَامِ وَالْمُنْفَرِدِ، وَقَوْلُ رَبَّنَا وَلَكَ الْحَمْدُ لِلْكُلِّ",
            "english": "saying Samiʿa Allahu liman hamidah for the imam and the person praying alone, and saying Rabbana wa laka al-hamd for all"
          },
          {
            "id": "shurut-salah-3-g3",
            "arabic": "وَقَوْلُ: سُبْحَانَ رَبِّيَ الْأَعْلَى فِي السُّجُودِ، وَقَوْلُ: رَبِّ اغْفِرْ لِي بَيْنَ السَّجْدَتَيْنِ",
            "english": "saying Subhana rabbiya al-aʿla while prostrating, and saying Rabbi-ghfir li between the two prostrations"
          },
          {
            "id": "shurut-salah-3-g4",
            "arabic": "وَالتَّشَهُّدُ الْأَوَّلُ وَالْجُلُوسُ لَهُ",
            "english": "the first tashahhud and sitting for it"
          }
        ]
      }
    }
  ]
};
