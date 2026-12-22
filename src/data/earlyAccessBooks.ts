// Source-linked starter excerpts for early access. All translations, tashkeel and exercises are editorial drafts awaiting scholarly review.
// These modules intentionally do NOT claim to contain complete books or collections.
import type { MatnBook, StageSection } from '../types';
type Starter = Omit<MatnBook, 'stages'> & { stage: {id:string; title:string; arabicTitle:string; parts:[string,string][]; transliteration:string; blank:string; template:string; options:string[]; ref:string; note:string} };
const starters: Starter[] = [
  {
    "id": "daily-adhkar-adab",
    "title": "Daily Adhkar & Adab",
    "arabicTitle": "الأذكار والآداب",
    "author": "Rusukh editorial collection",
    "authorArabic": "مجموعة دراسية",
    "scholarId": "rusukh-editorial",
    "discipline": "Adab",
    "mustawa": 0,
    "level": "Foundational",
    "description": "Starter remembrance selected from Sahih al-Bukhari. This is not a complete daily adhkar collection; additional entries and scholarly review are pending.",
    "sourceUrl": "https://sunnah.com/bukhari/80/100",
    "sourceLabel": "Sahih al-Bukhari 6405",
    "motif": "star",
    "stage": {
      "id": "adhkar-1",
      "title": "Tasbih and praise",
      "arabicTitle": "التسبيح والتحميد",
      "parts": [
        [
          "سُبْحَانَ اللَّهِ",
          "Glory be to Allah"
        ],
        [
          "وَبِحَمْدِهِ",
          "and praise be to Him"
        ]
      ],
      "transliteration": "Subḥāna Allāhi wa biḥamdih.",
      "blank": "بِحَمْدِهِ",
      "template": "سُبْحَانَ اللَّهِ وَ___",
      "options": [
        "بِحَمْدِهِ",
        "كِتَابِهِ",
        "عِبَادِهِ"
      ],
      "ref": "Sahih al-Bukhari 6405 – phrase quoted from the narration.",
      "note": "This remembrance appears in the cited narration. Refer to the full hadith and a teacher for its context."
    }
  },
  {
    "id": "al-waraqat",
    "title": "Al-Waraqat fi Usul al-Fiqh",
    "arabicTitle": "الورقات في أصول الفقه",
    "author": "Imam Abd al-Malik al-Juwayni",
    "authorArabic": "عبد الملك الجويني",
    "scholarId": "al-juwayni",
    "discipline": "Fiqh",
    "mustawa": 4,
    "level": "Intermediate",
    "description": "Opening excerpt from the legal theory primer. The remaining chapters and editorial study aids await preparation and scholarly review.",
    "sourceUrl": "https://www.islambook.com/yo/library/10684?section=1",
    "sourceLabel": "Arabic text – opening section",
    "motif": "arch",
    "stage": {
      "id": "waraqat-1",
      "title": "Introduction to legal theory",
      "arabicTitle": "مقدمة أصول الفقه",
      "parts": [
        [
          "هَذِهِ الْوَرَقَاتُ تَشْتَمِلُ عَلَى مَعْرِفَةِ فُصُولٍ فِي أُصُولِ الْفِقْهِ",
          "These pages cover knowledge of chapters in the principles of jurisprudence."
        ],
        [
          "وَذَلِكَ لَفْظٌ مُؤَلَّفٌ مِنْ جُزْأَيْنِ مُفْرَدَيْنِ، أَحَدُهُمَا أُصُولٌ وَالْآخَرُ فِقْهٌ",
          "That expression is composed of two individual parts: one is principles, and the other is jurisprudence."
        ]
      ],
      "transliteration": "Hādhihi al-waraqātu tashtamilu ʿalā maʿrifati fuṣūlin fī uṣūli al-fiqh. Wa dhālika lafẓun muʾallafun min juzʾayni mufradayn, aḥaduhumā uṣūlun wa-al-ākharu fiqh.",
      "blank": "الْفِقْهِ",
      "template": "فُصُولٍ فِي أُصُولِ ___",
      "options": [
        "الْفِقْهِ",
        "النَّحْوِ",
        "الشِّعْرِ"
      ],
      "ref": "Al-Waraqat, opening section; wording follows the linked text (variants exist).",
      "note": "The author introduces the two components of the expression usul al-fiqh."
    }
  },
  {
    "id": "unwan-al-hikam",
    "title": "Unwan al-Hikam",
    "arabicTitle": "عنوان الحكم",
    "author": "Abu al-Fath al-Busti",
    "authorArabic": "أبو الفتح البستي",
    "scholarId": "al-busti",
    "discipline": "Adab",
    "mustawa": 4,
    "level": "Intermediate",
    "description": "Two opening verses of the poem of wisdom. Remaining verses and editorial study aids await review.",
    "sourceUrl": "https://data.madinaacademy.pk/wp-content/uploads/5th-Year/Al-Qasaid-Al-Muntakhabah-by-Al-Madinah-Al-Ilmiyyah.pdf#page=95",
    "sourceLabel": "Arabic poem, opening verses",
    "motif": "lattice",
    "stage": {
      "id": "hikam-1",
      "title": "What truly lasts",
      "arabicTitle": "ما يبقى",
      "parts": [
        [
          "زِيَادَةُ الْمَرْءِ فِي دُنْيَاهُ نُقْصَانُ ۞ وَرِبْحُهُ غَيْرُ مَحْضِ الْخَيْرِ خُسْرَانُ",
          "A person's worldly increase is loss, and gain other than pure goodness is failure."
        ],
        [
          "وَكُلُّ وِجْدَانِ حَظٍّ لَا ثَبَاتَ لَهُ ۞ فَإِنَّ مَعْنَاهُ فِي التَّحْقِيقِ فِقْدَانُ",
          "Every fortune that does not endure is, in reality, a loss."
        ]
      ],
      "transliteration": "Ziyādatu al-marʾi fī dunyāhu nuqṣānu, wa ribḥuhu ghayru maḥḍi al-khayri khusrānu. Wa kullu wijdāni ḥaẓẓin lā thabāta lahu, fa-inna maʿnāhu fī al-taḥqīqi fiqdānu.",
      "blank": "خُسْرَانُ",
      "template": "وَرِبْحُهُ غَيْرُ مَحْضِ الْخَيْرِ ___",
      "options": [
        "خُسْرَانُ",
        "عُمْرَانُ",
        "نُقْصَانُ"
      ],
      "ref": "Unwan al-Hikam, opening verses 1–2.",
      "note": "These are the poet's reflections on worldly gain, not a hadith."
    }
  },
  {
    "id": "al-rahbiyyah",
    "title": "Al-Rahbiyyah",
    "arabicTitle": "بغية الباحث عن جمل الموارث",
    "author": "Muhammad ibn Ali al-Rahbi",
    "authorArabic": "محمد بن علي الرحبي",
    "scholarId": "al-rahbi",
    "discipline": "Fiqh",
    "mustawa": 4,
    "level": "Intermediate",
    "description": "Opening verse of the inheritance poem. No practical inheritance calculations are provided yet; the remaining text requires teacher review.",
    "sourceUrl": "https://makhtutat.ibadica.org/s/makhtutat/item/5494",
    "sourceLabel": "Manuscript catalogue – opening verse",
    "motif": "lattice",
    "stage": {
      "id": "rahbiyyah-1",
      "title": "Opening praise",
      "arabicTitle": "مقدمة النظم",
      "parts": [
        [
          "أَوَّلُ مَا نَسْتَفْتِحُ الْمَقَالَا",
          "The first thing with which we open the discourse"
        ],
        [
          "بِذِكْرِ حَمْدِ رَبِّنَا تَعَالَى",
          "is mentioning praise of our Lord, Most High."
        ]
      ],
      "transliteration": "Awwalu mā nastaftiḥu al-maqālā, bidhikri ḥamdi rabbinā taʿālā.",
      "blank": "الْمَقَالَا",
      "template": "أَوَّلُ مَا نَسْتَفْتِحُ ___",
      "options": [
        "الْمَقَالَا",
        "الْكِتَابَا",
        "الْحِسَابَا"
      ],
      "ref": "Al-Rahbiyyah, first verse; manuscript catalogue reference.",
      "note": "The poem begins by praising Allah."
    }
  },
  {
    "id": "zad-al-mustaqni",
    "title": "Zad al-Mustaqni",
    "arabicTitle": "زاد المستقنع في اختصار المقنع",
    "author": "Musa al-Hajjawi",
    "authorArabic": "موسى الحجاوي",
    "scholarId": "al-hajjawi",
    "discipline": "Fiqh",
    "mustawa": 5,
    "level": "Advanced",
    "description": "Opening definition of purification from the Hanbali manual. This is an excerpt, not a complete fiqh course or a ruling for personal circumstances.",
    "sourceUrl": "https://maknoon.org/ai/bk/haotzams/haotzams.pdf#page=7",
    "sourceLabel": "Matn excerpt – Kitab al-Taharah",
    "motif": "arch",
    "stage": {
      "id": "zad-1",
      "title": "Definition of purification",
      "arabicTitle": "تعريف الطهارة",
      "parts": [
        [
          "وَهِيَ ارْتِفَاعُ الْحَدَثِ وَمَا فِي مَعْنَاهُ",
          "It is the removal of ritual impurity and what is equivalent to it,"
        ],
        [
          "وَزَوَالُ الْخَبَثِ",
          "and the removal of physical impurity."
        ]
      ],
      "transliteration": "Wa hiya irtifāʿu al-ḥadathi wa mā fī maʿnāhu, wa zawālu al-khabath.",
      "blank": "الْحَدَثِ",
      "template": "وَهِيَ ارْتِفَاعُ ___ وَمَا فِي مَعْنَاهُ",
      "options": [
        "الْحَدَثِ",
        "الْوَقْتِ",
        "الْعِلْمِ"
      ],
      "ref": "Zad al-Mustaqni, Kitab al-Taharah (opening definition).",
      "note": "This is the author's definition; study its applications and differences of opinion with a qualified teacher."
    }
  },
  {
    "id": "sahihayn-agreed",
    "title": "Hadith agreed upon",
    "arabicTitle": "المتفق عليه من الصحيحين",
    "author": "Rusukh selection from al-Bukhari and Muslim",
    "authorArabic": "مختارات من الصحيحين",
    "scholarId": "rusukh-editorial",
    "discipline": "Hadith",
    "mustawa": 6,
    "level": "Advanced",
    "description": "Starter excerpt from the hadith of intentions found in both Sahih collections. The wording follows al-Bukhari 1; full collection and review are pending.",
    "sourceUrl": "https://sunnah.com/bukhari:1",
    "sourceLabel": "Sahih al-Bukhari 1; Sahih Muslim 1907a",
    "motif": "star",
    "stage": {
      "id": "agreed-1",
      "title": "Actions and intentions",
      "arabicTitle": "الأعمال بالنيات",
      "parts": [
        [
          "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
          "Actions are only according to intentions,"
        ],
        [
          "وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
          "and each person has only what they intended."
        ]
      ],
      "transliteration": "Innamā al-aʿmālu bi-al-niyyāt, wa innamā li-kulli imriʾin mā nawā.",
      "blank": "بِالنِّيَّاتِ",
      "template": "إِنَّمَا الْأَعْمَالُ ___",
      "options": [
        "بِالنِّيَّاتِ",
        "بِالْأَقْوَالِ",
        "بِالْأَمْوَالِ"
      ],
      "ref": "Sahih al-Bukhari 1 (excerpt); compare Sahih Muslim 1907a, https://sunnah.com/muslim/33/222.",
      "note": "This is an excerpt of the narration, not its complete text. The wording of the two collections has variants."
    }
  }
];
export const EARLY_ACCESS_BOOKS: MatnBook[] = starters.map(({stage:s,...book}) => {
  const passage: StageSection = {
    id:s.id, number:1, title:s.title, arabicTitle:s.arabicTitle, summary:'Source-linked starter excerpt; scholarly review pending.',
    estimatedMinutes:4, xpReward:30,
    arabicText:s.parts.map(p=>p[0]).join('\n'),
    transliteration:s.transliteration, englishTranslation:s.parts.map(p=>p[1]).join(' '),
    evidenceRef:s.ref, keyPoints:[s.note,'Arabic vowel marks, translation and exercises are editorial study aids awaiting scholarly review.'],
    clozeQuestions:[{id:s.id+'-q1',promptEn:'Complete the quoted excerpt.',arabicTemplate:s.template,englishTemplate:'Choose the missing Arabic word.',correctOption:s.blank,options:s.options,hint:'Read the original excerpt again.',explanation:'Compare your answer with the source-linked Arabic passage.'}],
    sequenceChallenge:{title:'Reconstruct the excerpt',instruction:'Put these parts in the order shown in the original excerpt.',items:s.parts.map((p,i)=>({id:s.id+'-'+i,arabic:p[0],english:p[1]}))}
  };
  return {...book,stages:[passage]};
});
