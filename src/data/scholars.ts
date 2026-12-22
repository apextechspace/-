import { MustawaLevel, ScholarProfile } from '../types';

export const MUSTAWA_LABELS: Record<
  MustawaLevel,
  { en: string; ar: string; subtitle: string }
> = {
  0: { en:'Preparatory', ar:'المستوى التمهيدي', subtitle:'Remembrance and manners' },
  6: { en:'Level 6', ar:'المستوى السادس', subtitle:'Hadith memorization' },
  1: {
    en: 'Level 1',
    ar: 'المُستَوَى الأَوَّلُ',
    subtitle: 'Foundations of Creed & Hadith',
  },
  2: {
    en: 'Level 2',
    ar: 'المُستَوَى الثَّانِي',
    subtitle: 'Worship, Tajwid, Tawhid & Adab',
  },
  3: {
    en: 'Level 3',
    ar: 'المُستَوَى الثَّالِثُ',
    subtitle: 'Intermediate Hadith, Nahw & Creed',
  },
  4: {
    en: 'Level 4',
    ar: 'المُستَوَى الرَّابِعُ',
    subtitle: 'Legal Theory, Inheritance & Creed',
  },
  5: {
    en: 'Level 5',
    ar: 'المُستَوَى الخَامِسُ',
    subtitle: 'Advanced Fiqh, Hadith & Grammar',
  },
};

export const SCHOLARS: ScholarProfile[] = [
  {id:'al-juwayni',name:'Abd al-Malik al-Juwayni',arabicName:'عبد الملك الجويني',era:'419–478 AH',origin:'Nishapur',bio:'Shafi‘i jurist and author of the introductory legal theory text Al-Waraqat. Biographical profile awaiting review.',disciplines:['Fiqh']},
  {id:'al-busti',name:'Abu al-Fath al-Busti',arabicName:'أبو الفتح البستي',era:'d. 400 AH (reported)',origin:'Bost',bio:'Poet known for the poem of ethical counsel titled Unwan al-Hikam. Biographical profile awaiting review.',disciplines:['Adab']},
  {id:'al-rahbi',name:'Muhammad ibn Ali al-Rahbi',arabicName:'محمد بن علي الرحبي',era:'d. 577 AH',origin:'Biographical details under review',bio:'Author of the didactic inheritance poem commonly known as Al-Rahbiyyah. Biographical profile awaiting review.',disciplines:['Fiqh']},
  {id:'al-hajjawi',name:'Musa al-Hajjawi',arabicName:'موسى الحجاوي',era:'Biographical dates under review',origin:'Biographical details under review',bio:'Hanbali jurist and author of Zad al-Mustaqni. Biographical profile awaiting review.',disciplines:['Fiqh']},
  {id:'rusukh-editorial',name:'Rusukh study collection',arabicName:'مجموعة رسوخ الدراسية',era:'Early access',origin:'Editorial compilation',bio:'This is an editorial selection of cited classical sources, not an ancient author or scholarly endorsement. Review is pending.',disciplines:['Adab','Hadith']},
  {
    id: 'al-ilbiri',
    name: 'Abu Ishaq Ibrahim al-Ilbiri',
    arabicName: 'أَبُو إِسْحَاقَ إِبْرَاهِيمُ الإِلْبِيرِيُّ',
    era: 'd. c. 460 AH / 1067 CE',
    origin: 'Al-Andalus · Granada',
    bio: 'Andalusian jurist and poet associated with Elvira and Granada, remembered for poetry on asceticism, moral conduct and the pursuit of beneficial knowledge. His exact birth year is uncertain.',
    disciplines: ['Adab'],
  },
  {
    id: 'al-jamzuri',
    name: 'Shaykh Sulayman ibn Husayn al-Jamzuri',
    arabicName: 'الشَّيْخُ سُلَيْمَانُ بْنُ حُسَيْنٍ الْجَمْزُورِيُّ',
    era: 'Born in the 1160s AH; exact death date uncertain',
    origin: 'Tanta, Egypt',
    bio: 'Egyptian Quran recitation scholar and Shafi’i jurist, born in Tanta in Rabi al-Awwal in the 1160s AH. He studied recitation with Nur al-Din Ali al-Mihi and composed Tuhfat al-Atfal, a 61-verse tajwid primer, in 1198 AH. He also wrote a commentary, Fath al-Aqfal. His precise death date is not established.',
    disciplines: ['Tajwid'],
  },

  {
    id: 'ibn-abd-al-wahhab',
    name: 'Shaykh Muhammad ibn Abd al-Wahhab',
    arabicName: 'الشَّيخُ مُحَمَّدُ بنُ عَبدِ الوَهَّابِ',
    era: '1115–1206 AH',
    origin: 'Uyaynah · Dir’iyyah',
    bio: 'Author of the most widely memorized beginner treatises in Tawhid and Creed, prized for concise clarity anchored directly in Qur’an and Sunnah.',
    disciplines: ['Aqidah', 'Fiqh'],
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
    name: 'Imam al-Bayquni',
    arabicName: 'الإِمَامُ البَيقُونِيُّ',
    era: '11th century AH',
    origin: 'Associated with Damascus',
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
