export interface ClozeQuestion {
  id: string;
  promptEn: string;
  /** Sentence containing "___" placeholder for the blank */
  arabicTemplate: string;
  englishTemplate: string;
  correctOption: string;
  options: string[];
  hint: string;
  explanation: string;
}

export interface SequenceItem {
  id: string;
  arabic: string;
  english: string;
}

export interface SequenceChallenge {
  title: string;
  instruction: string;
  /** Items listed in their TRUE canonical order */
  items: SequenceItem[];
}

export interface StageSection {
  id: string;
  number: number;
  title: string;
  arabicTitle: string;
  summary: string;
  estimatedMinutes: number;
  xpReward: number;
  arabicText: string;
  transliteration: string;
  englishTranslation: string;
  referenceUrl?: string;
  referenceLabel?: string;
  evidenceRef?: string;
  evidenceArabic?: string;
  evidenceTranslation?: string;
  keyPoints: string[];
  clozeQuestions: ClozeQuestion[];
  sequenceChallenge: SequenceChallenge;
}

export type BookId =
  | 'daily-adhkar-adab'
  | 'al-waraqat'
  | 'unwan-al-hikam'
  | 'al-rahbiyyah'
  | 'zad-al-mustaqni'
  | 'sahihayn-agreed'
  | 'bukhari-afrad'
  | 'muslim-afrad'
  | 'zawaid-hadith'
  | 'usul-al-thalatha'
  | 'qawaid-al-arba'
  | 'nawawi-forty'
  | 'nawaqid-al-islam'
  | 'ajurrumiyyah'
  | 'hilyat-talib-al-ilm'
  | 'kitab-al-tawhid'
  | 'bayquniyyah'
  | 'qatr-al-nada'
  | 'wasitiyyah'
  | 'bulugh-al-maram'
  | 'tahawiyyah'
  | 'alfiyyah-ibn-malik'
  | 'shurut-al-salah'
  | 'tuhfat-al-atfal'
  | 'ta-iyyat-al-ilbiri';

export type Discipline = 'Inheritance' | 'Usul al-Fiqh' | 'Aqidah' | 'Hadith' | 'Grammar' | 'Adab' | 'Fiqh' | 'Tajwid';

export type MustawaLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface ScholarProfile {
  id: string;
  name: string;
  arabicName: string;
  era: string;
  origin: string;
  bio: string;
  disciplines: Discipline[];
}

export interface MatnBook {
  id: BookId;
  title: string;
  arabicTitle: string;
  author: string;
  authorArabic: string;
  scholarId: string;
  discipline: Discipline;
  mustawa: MustawaLevel;
  level: 'Foundational' | 'Intermediate' | 'Advanced';
  description: string;
  coverImage?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  motif: 'star' | 'arch' | 'lattice';
  stages: StageSection[];
}

export interface StageProgress {
  stageId: string;
  bookId: BookId;
  studyCompleted: boolean;
  clozeBestScore: number; // 0..100
  clozeCompleted: boolean;
  sequenceCompleted: boolean;
  masteryLevel: number; // 0..3 stars
  lastReviewedAt: string | null; // ISO date string
  nextReviewAt: string | null; // ISO date string
  intervalDays: number;
  reviewCount: number;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  xpEarned: number;
  sessionsCompleted: number;
  practicedStageIds?: string[];
}

export interface StreakMilestone {
  days: number;
  title: string;
  arabicTitle: string;
  message: string;
  verseOrNote: string;
}

export interface StudentProgress {
  totalXp: number;
  streakDays: number;
  bestStreakDays: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  dailyGoalXp: number;
  dailyGoalPassages: number;
  celebratedMilestones: number[];
  stageProgress: Record<string, StageProgress>;
  stageNotes: Record<string, string>;
  activityLog: Record<string, DailyActivity>;
  preferences: {
    showTashkeel: boolean;
    showTransliteration: boolean;
    showTranslation: boolean;
    darkMode: boolean;
    arabicFontScale: 'sm' | 'md' | 'lg';
  };
}

export type ActiveRoute = 'library' | 'practice' | 'review' | 'classroom' | 'progress';
export type PracticeMode = 'study' | 'cloze' | 'sequence';
