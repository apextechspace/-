import type { MatnBook } from '../types';

// Classical Arabic matn excerpt, checked against the linked edition. English aids are editorial drafts.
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
  "description": "A concise manual on the conditions, pillars and obligations of prayer. This first study module introduces the nine conditions listed by the author.",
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
    }
  ]
};
