import { MustawaLevel, ScholarProfile } from '../types';

export const MUSTAWA_LABELS: Record<
  MustawaLevel,
  { en: string; ar: string; subtitle: string }
> = {
  1: {
    en: 'Level 1',
    ar: 'المُستَوَى الأَوَّلُ',
    subtitle: 'Foundational Creed Primers',
  },
  2: {
    en: 'Level 2',
    ar: 'المُستَوَى الثَّانِي',
    subtitle: 'Core Hadith, Adab & Grammar',
  },
  3: {
    en: 'Level 3',
    ar: 'المُستَوَى الثَّالِثُ',
    subtitle: 'Intermediate Tawhid, Hadith & Nahw',
  },
  4: {
    en: 'Level 4',
    ar: 'المُستَوَى الرَّابِعُ',
    subtitle: 'Classical Creed & Fiqh Narrations',
  },
  5: {
    en: 'Level 5',
    ar: 'المُستَوَى الخَامِسُ',
    subtitle: 'Advanced Syntheses & Poetry',
  },
};

export const SCHOLARS: ScholarProfile[] = [
  {
    id: 'ibn-abd-al-wahhab',
    name: 'Shaykh Muhammad ibn Abd al-Wahhab',
    arabicName: 'الشَّيخُ مُحَمَّدُ بنُ عَبدِ الوَهَّابِ',
    era: '1115–1206 AH',
    origin: 'Uyaynah · Dir’iyyah',
    bio: 'Author of the most widely memorized beginner treatises in Tawhid and Creed, prized for concise clarity anchored directly in Qur’an and Sunnah.',
    disciplines: ['Aqidah'],
  },
  {
    id: 'al-nawawi',
    name: 'Imam Yahya ibn Sharaf al-Nawawi',
    arabicName: 'الإِمَامُ يَحيَى بنُ شَرَفٍ النَّوَوِيُّ',
    era: '631–676 AH',
    origin: 'Nawa · Damascus',
    bio: 'Celebrated Shafi’i jurist and Hadith master whose Forty Hadith and Riyad al-Salihin are taught across the Muslim world.',
    disciplines: ['Hadith', 'Adab'],
  },
  {
    id: 'bakr-abu-zayd',
    name: 'Shaykh Bakr ibn Abdullah Abu Zayd',
    arabicName: 'الشَّيخُ بَكرُ بنُ عَبدِ اللهِ أَبُو زَيدٍ',
    era: '1365–1429 AH',
    origin: 'Dawadmi · Riyadh',
    bio: 'Contemporary jurist and author of Hilyat Talib al-Ilm, a modern classic guiding students on sincerity, humility, and the etiquette of study.',
    disciplines: ['Adab'],
  },
  {
    id: 'ibn-ajurrum',
    name: 'Imam Muhammad ibn Ajurrum al-Sanhaji',
    arabicName: 'الإِمَامُ مُحَمَّدُ بنُ آجُرُّومٍ الصِّنهَاجِيُّ',
    era: '672–723 AH',
    origin: 'Fez, Morocco',
    bio: 'Renowned North African grammarian whose concise primer Al-Ajurrumiyyah serves as the global doorway to Arabic syntax.',
    disciplines: ['Grammar'],
  },
  {
    id: 'al-bayquni',
    name: 'Imam Umar ibn Muhammad al-Bayquni',
    arabicName: 'الإِمَامُ عُمَرُ بنُ مُحَمَّدٍ البَيقُونِيُّ',
    era: 'd. c. 1080 AH',
    origin: 'Damascus',
    bio: 'Compiler of the celebrated 34-line didactic poem summarizing the essential terminology of Hadith sciences.',
    disciplines: ['Hadith'],
  },
  {
    id: 'ibn-hisham',
    name: 'Imam Ibn Hisham al-Ansari',
    arabicName: 'الإِمَامُ ابنُ هِشَامٍ الأَنصَارِيُّ',
    era: '708–761 AH',
    origin: 'Cairo, Egypt',
    bio: 'Master grammarian honored for clarity and precision; his Qatr al-Nada bridges introductory grammar and advanced analysis.',
    disciplines: ['Grammar'],
  },
  {
    id: 'ibn-taymiyyah',
    name: 'Shaykh al-Islam Ibn Taymiyyah',
    arabicName: 'شَيخُ الإِسلَامِ ابنُ تَيمِيَّةَ',
    era: '661–728 AH',
    origin: 'Harran · Damascus',
    bio: 'Prolific Sunni theologian and jurist whose Al-Aqidah al-Wasitiyyah concisely summarizes the balanced creed of Ahl al-Sunnah.',
    disciplines: ['Aqidah'],
  },
  {
    id: 'ibn-hajar',
    name: 'Al-Hafiz Ibn Hajar al-Asqalani',
    arabicName: 'الحَافِظُ ابنُ حَجَرٍ العَسقَلَانِيُّ',
    era: '773–852 AH',
    origin: 'Cairo, Egypt',
    bio: 'Foremost Hadith commentator (Fath al-Bari) and compiler of Bulugh al-Maram, the premier collection of legal evidence narrations.',
    disciplines: ['Hadith'],
  },
  {
    id: 'al-tahawi',
    name: 'Imam Abu Ja’far al-Tahawi',
    arabicName: 'الإِمَامُ أَبُو جَعفَرٍ الطَّحَاوِيُّ',
    era: '239–321 AH',
    origin: 'Egypt',
    bio: 'Early Sunni imam and Hanafi scholar whose concise creed Al-Aqidah al-Tahawiyyah represents the consensus of the early generations.',
    disciplines: ['Aqidah'],
  },
  {
    id: 'ibn-malik',
    name: 'Imam Jamal al-Din Ibn Malik',
    arabicName: 'الإِمَامُ جَمَالُ الدِّينِ ابنُ مَالِكٍ',
    era: '600–672 AH',
    origin: 'Jaén · Damascus',
    bio: 'Andalusian master of Arabic whose thousand-line poem Al-Alfiyyah remains the pinnacle memorized text of Arabic grammar.',
    disciplines: ['Grammar'],
  },
];

export function findScholarById(scholarId: string): ScholarProfile | undefined {
  return SCHOLARS.find((s) => s.id === scholarId);
}
