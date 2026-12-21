// Proposed Rusukh curriculum. Level placements are editorial, pending scholarly review.
export interface PlannedText {
  id: string;
  title: string;
  arabicTitle: string;
  author: string;
  authorArabic: string;
  discipline: string;
  description: string;
  source?: string;
  sourceLabel?: string;
}
export interface CurriculumLevel {
  level: number;
  name: string;
  ar: string;
  focus: string;
  summary: string;
  items: Array<string | PlannedText>;
}
export const CURRICULUM: CurriculumLevel[] = [
  {
    "level": 0,
    "name": "Preparatory",
    "ar": "المستوى التمهيدي",
    "focus": "Daily remembrance & character",
    "summary": "Build the habits and manners of a student of knowledge before undertaking longer memorization texts.",
    "items": [
      {
        "id": "daily-adhkar-adab",
        "title": "Daily Adhkar & Adab",
        "arabicTitle": "الأذكار والآداب",
        "author": "Rusukh study collection (planned)",
        "authorArabic": "مجموعة دراسية",
        "discipline": "Adab",
        "description": "A short, independently prepared collection of verified remembrances and prophetic manners."
      }
    ]
  },
  {
    "level": 1,
    "name": "Level 1",
    "ar": "المستوى الأول",
    "focus": "Foundations",
    "summary": "Establish the foundations of creed, worship and essential prophetic teachings.",
    "items": [
      "usul-al-thalatha",
      "qawaid-al-arba",
      "nawaqid-al-islam",
      "nawawi-forty"
    ]
  },
  {
    "level": 2,
    "name": "Level 2",
    "ar": "المستوى الثاني",
    "focus": "Worship & recitation",
    "summary": "Strengthen tawhid, the practice of prayer, Quranic recitation and the manners of seeking knowledge.",
    "items": [
      {
        "id": "tuhfat-al-atfal",
        "title": "Tuhfat al-Atfal",
        "arabicTitle": "تحفة الأطفال",
        "author": "Sulayman al-Jamzuri",
        "authorArabic": "سليمان الجمزوري",
        "discipline": "Tajwid",
        "description": "A foundational poem on the rules of Quranic recitation.",
        "source": "https://islamhouse.com/ar/books/2101"
      },
      "shurut-al-salah",
      "kitab-al-tawhid",
      "hilyat-talib-al-ilm"
    ]
  },
  {
    "level": 3,
    "name": "Level 3",
    "ar": "المستوى الثالث",
    "focus": "Tools of knowledge",
    "summary": "Develop the foundations of hadith terminology, Arabic grammar, scholarly adab and creed.",
    "items": [
      "bayquniyyah",
      {
        "id": "ta-iyyat-al-ilbiri",
        "title": "Manzumat al-Ilbiri",
        "arabicTitle": "منظومة أبي إسحاق الإلبيري",
        "author": "Abu Ishaq Ibrahim al-Ilbiri",
        "authorArabic": "أبو إسحاق الإلبيري",
        "discipline": "Adab",
        "description": "A didactic poem encouraging beneficial knowledge, humility and action.",
        "source": "https://maqraah.net/corpus/library/56/"
      },
      "ajurrumiyyah",
      "wasitiyyah"
    ]
  },
  {
    "level": 4,
    "name": "Level 4",
    "ar": "المستوى الرابع",
    "focus": "Depth & understanding",
    "summary": "Study legal methodology, inheritance, moral wisdom, intermediate grammar and a classical creed.",
    "items": [
      {
        "id": "al-waraqat",
        "title": "Al-Waraqat fi Usul al-Fiqh",
        "arabicTitle": "الورقات في أصول الفقه",
        "author": "Imam Abd al-Malik al-Juwayni",
        "authorArabic": "الإمام عبد الملك الجويني",
        "discipline": "Usul al-Fiqh",
        "description": "A foundational introduction to the principles of Islamic jurisprudence.",
        "source": "https://islamhouse.com/ar/books/244320/"
      },
      {
        "id": "unwan-al-hikam",
        "title": "Unwan al-Hikam",
        "arabicTitle": "عنوان الحكم",
        "author": "Abu al-Fath al-Busti",
        "authorArabic": "أبو الفتح البستي",
        "discipline": "Adab",
        "description": "A classical poem of wisdom and ethical counsel.",
        "source": "https://www.bibliotheque.nat.tn/CATG/doc/SYRACUSE/6173607"
      },
      {
        "id": "al-rahbiyyah",
        "title": "Al-Rahbiyyah",
        "arabicTitle": "بغية الباحث عن جمل الموارث",
        "author": "Muhammad ibn Ali al-Rahbi",
        "authorArabic": "محمد بن علي الرحبي",
        "discipline": "Inheritance",
        "description": "A didactic poem introducing the Islamic science of inheritance.",
        "source": "https://islamhouse.com/ar/books/2832286/"
      },
      "tahawiyyah",
      "qatr-al-nada"
    ]
  },
  {
    "level": 5,
    "name": "Level 5",
    "ar": "المستوى الخامس",
    "focus": "Advanced classical study",
    "summary": "Advance to longer classical works and systematic study under qualified teachers.",
    "items": [
      "bulugh-al-maram",
      {
        "id": "zad-al-mustaqni",
        "title": "Zad al-Mustaqni",
        "arabicTitle": "زاد المستقنع في اختصار المقنع",
        "author": "Musa al-Hajjawi",
        "authorArabic": "موسى الحجاوي",
        "discipline": "Fiqh",
        "description": "A concise advanced manual of Hanbali jurisprudence.",
        "source": "https://islamhouse.com/ar/books/2832686/"
      },
      "alfiyyah-ibn-malik"
    ]
  },
  {
    "level": 6,
    "name": "Level 6",
    "ar": "المستوى السادس",
    "focus": "Hadith memorization",
    "summary": "A long-term, teacher-guided pathway through authentic narrations, with independent selection and verified citations.",
    "items": [
      {
        "id": "sahihayn-agreed",
        "title": "Hadith agreed upon",
        "arabicTitle": "المتفق عليه من الصحيحين",
        "author": "Imam al-Bukhari & Imam Muslim",
        "authorArabic": "البخاري ومسلم",
        "discipline": "Hadith",
        "description": "A planned study collection from narrations found in both Sahih collections.",
        "sourceLabel": "Reference: Sahih al-Bukhari",
        "source": "https://sunnah.com/bukhari"
      },
      {
        "id": "bukhari-afrad",
        "title": "Unique narrations of al-Bukhari",
        "arabicTitle": "أفراد البخاري",
        "author": "Imam Muhammad al-Bukhari",
        "authorArabic": "الإمام محمد البخاري",
        "discipline": "Hadith",
        "description": "A planned selection of narrations recorded by al-Bukhari but not in Sahih Muslim.",
        "source": "https://sunnah.com/bukhari"
      },
      {
        "id": "muslim-afrad",
        "title": "Unique narrations of Muslim",
        "arabicTitle": "أفراد مسلم",
        "author": "Imam Muslim ibn al-Hajjaj",
        "authorArabic": "الإمام مسلم بن الحجاج",
        "discipline": "Hadith",
        "description": "A planned selection of narrations recorded by Muslim but not in Sahih al-Bukhari.",
        "source": "https://sunnah.com/muslim"
      },
      {
        "id": "zawaid-hadith",
        "title": "Additional authenticated narrations",
        "arabicTitle": "الزوائد على الصحيحين",
        "author": "Selected early hadith collections",
        "authorArabic": "من كتب السنة",
        "discipline": "Hadith",
        "description": "An independently curated study collection from other hadith works, subject to source and grading review.",
        "source": "https://sunnah.com/"
      }
    ]
  }
];
