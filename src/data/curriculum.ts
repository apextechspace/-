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
      "daily-adhkar-adab"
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
      "tuhfat-al-atfal",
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
      "ta-iyyat-al-ilbiri",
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
      "al-waraqat",
      "unwan-al-hikam",
      "al-rahbiyyah",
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
      "zad-al-mustaqni",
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
      "sahihayn-agreed",
      "bukhari-afrad",
      "muslim-afrad",
      "zawaid-hadith"
    ]
  }
];
