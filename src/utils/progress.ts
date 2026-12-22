import { StudentProgress, StageProgress, StreakMilestone } from '../types';

const STORAGE_KEY = 'al_mutun_student_progress_v1';

export const REVIEW_INTERVALS = [1, 3, 7, 14, 30];

export const DAILY_XP_PRESETS = [60, 120, 180, 240];
export const DAILY_PASSAGE_PRESETS = [1, 2, 3, 5];

export const STREAK_MILESTONES: StreakMilestone[] = [
  {
    days: 1,
    title: 'The First Sitting',
    arabicTitle: 'أَوَّلُ خُطْوَةٍ',
    message: 'Every lasting memorization begins with one deliberate, sincere sitting.',
    verseOrNote: '“Seek knowledge steadily, and guard it with revision.”',
  },
  {
    days: 3,
    title: 'Building Rhythm',
    arabicTitle: 'بِنَاءُ الْعَادَةِ',
    message: 'Three consecutive days turn good intention into a dependable daily habit.',
    verseOrNote: 'Consistency in small amounts outlasts occasional bursts.',
  },
  {
    days: 7,
    title: 'First Full Week',
    arabicTitle: 'إِتْقَانُ الْأُسْبُوعِ',
    message: 'Seven unbroken days of study anchor foundational phrases firmly in memory.',
    verseOrNote: '“The most beloved deeds to Allah are the most consistent, even if small.”',
  },
  {
    days: 14,
    title: 'Two Weeks of Steadfastness',
    arabicTitle: 'ثَبَاتُ الْأُسْبُوعَيْنِ',
    message: 'A full fortnight of daily return keeps earlier passages vivid as new lines arrive.',
    verseOrNote: 'Two weeks mark the shift from effortful review to natural routine.',
  },
  {
    days: 30,
    title: 'Month of Dedication',
    arabicTitle: 'مُلَازَمَةُ الشَّهْرِ',
    message: 'Thirty consecutive days reflect true discipline and reverence for classical knowledge.',
    verseOrNote: 'A full month of muraja’ah is the hallmark of a serious student.',
  },
  {
    days: 100,
    title: 'Keeper of the Texts',
    arabicTitle: 'رَسُوخُ الْحِفْظِ',
    message: 'One hundred days of unbroken study—your daily rhythm preserves what you have learned.',
    verseOrNote: 'May Allah place enduring benefit and sincerity in your memorization.',
  },
];

export function getUncelebratedMilestone(progress: StudentProgress): StreakMilestone | null {
  const unlocked = STREAK_MILESTONES.filter(
    (m) =>
      progress.bestStreakDays >= m.days &&
      !progress.celebratedMilestones.includes(m.days)
  );
  if (unlocked.length === 0) return null;
  // Celebrate the highest newly unlocked milestone
  return unlocked[unlocked.length - 1];
}

export function getTodayPassagesCount(progress: StudentProgress): number {
  const today = progress.activityLog[getTodayKey()];
  if (!today) return 0;
  if (Array.isArray(today.practicedStageIds)) {
    return today.practicedStageIds.length;
  }
  return 0;
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createInitialProgress(): StudentProgress {
  return {
    totalXp: 0,
    streakDays: 0,
    bestStreakDays: 0,
    lastActiveDate: null,
    dailyGoalXp: 120,
    dailyGoalPassages: 2,
    celebratedMilestones: [],
    stageProgress: {},
    stageNotes: {},
    activityLog: {},
    preferences: {
      showTashkeel: true,
      showTransliteration: false,
      showTranslation: true,
      darkMode: false,
      arabicFontScale: 'md',
    },
  };
}

export function loadProgress(uid: string | null = null): StudentProgress {
  try {
    const raw = window.localStorage.getItem(uid ? STORAGE_KEY + ':' + uid : STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    const defaults = createInitialProgress();
    const streak = parsed.streakDays ?? 0;
    return {
      ...defaults,
      ...parsed,
      bestStreakDays: Math.max(parsed.bestStreakDays ?? 0, streak),
      dailyGoalPassages: parsed.dailyGoalPassages ?? defaults.dailyGoalPassages,
      celebratedMilestones: Array.isArray(parsed.celebratedMilestones)
        ? parsed.celebratedMilestones
        : [],
      preferences: {
        ...defaults.preferences,
        ...(parsed.preferences ?? {}),
      },
      stageProgress: parsed.stageProgress ?? {},
      stageNotes: parsed.stageNotes ?? {},
      activityLog: parsed.activityLog ?? {},
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: StudentProgress, uid: string | null = null): void {
  try {
    window.localStorage.setItem(uid ? STORAGE_KEY + ':' + uid : STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function calculateMastery(sp: StageProgress): number {
  let stars = 0;
  if (sp.studyCompleted) stars += 1;
  if (sp.clozeCompleted && sp.clozeBestScore >= 70) stars += 1;
  if (sp.sequenceCompleted) stars += 1;
  return stars;
}

export function getOrCreateStageProgress(
  progress: StudentProgress,
  stageId: string,
  bookId: StageProgress['bookId']
): StageProgress {
  return (
    progress.stageProgress[stageId] ?? {
      stageId,
      bookId,
      studyCompleted: false,
      clozeBestScore: 0,
      clozeCompleted: false,
      sequenceCompleted: false,
      masteryLevel: 0,
      lastReviewedAt: null,
      nextReviewAt: null,
      intervalDays: 0,
      reviewCount: 0,
    }
  );
}

export function addDaysIso(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
}

export function advanceStreak(
  progress: StudentProgress,
  xpGained: number,
  practicedStageId?: string
): StudentProgress {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  const prevActivity = progress.activityLog[today] ?? {
    date: today,
    xpEarned: 0,
    sessionsCompleted: 0,
    practicedStageIds: [],
  };

  let nextStreak = progress.streakDays;
  if (progress.lastActiveDate === today) {
    nextStreak = Math.max(progress.streakDays, 1);
  } else if (progress.lastActiveDate === yesterday) {
    nextStreak = progress.streakDays + 1;
  } else {
    nextStreak = 1;
  }

  const prevIds = Array.isArray(prevActivity.practicedStageIds)
    ? prevActivity.practicedStageIds
    : [];
  const nextIds =
    practicedStageId && !prevIds.includes(practicedStageId)
      ? [...prevIds, practicedStageId]
      : prevIds;

  return {
    ...progress,
    totalXp: progress.totalXp + xpGained,
    streakDays: nextStreak,
    bestStreakDays: Math.max(progress.bestStreakDays, nextStreak),
    lastActiveDate: today,
    activityLog: {
      ...progress.activityLog,
      [today]: {
        date: today,
        xpEarned: prevActivity.xpEarned + xpGained,
        sessionsCompleted: prevActivity.sessionsCompleted + 1,
        practicedStageIds: nextIds,
      },
    },
  };
}

export function getRankInfo(totalXp: number): {
  title: string;
  arabicTitle: string;
  nextThreshold: number | null;
  progressPct: number;
} {
  const ranks = [
    { min: 0, title: 'Mubtadi’', arabicTitle: 'مبتدئ' },
    { min: 150, title: 'Talib al-Ilm', arabicTitle: 'طالب العلم' },
    { min: 450, title: 'Mujtahid', arabicTitle: 'مجتهد' },
    { min: 900, title: 'Mutqin', arabicTitle: 'متقن' },
    { min: 1500, title: 'Hafiz al-Mutun', arabicTitle: 'حافظ المتون' },
  ];

  let currentIndex = 0;
  for (let i = 0; i < ranks.length; i++) {
    if (totalXp >= ranks[i].min) {
      currentIndex = i;
    }
  }

  const current = ranks[currentIndex];
  const next = ranks[currentIndex + 1] ?? null;

  if (!next) {
    return {
      title: current.title,
      arabicTitle: current.arabicTitle,
      nextThreshold: null,
      progressPct: 100,
    };
  }

  const span = next.min - current.min;
  const pct = Math.min(100, Math.round(((totalXp - current.min) / span) * 100));

  return {
    title: current.title,
    arabicTitle: current.arabicTitle,
    nextThreshold: next.min,
    progressPct: pct,
  };
}

/** Strips Arabic harakat/tashkeel for authentic unvowelled reading drills */
export function removeTashkeel(text: string): string {
  return text.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
}

export function getLast7Days(): { key: string; label: string }[] {
  const days: { key: string; label: string }[] = [];
  const formatter = new Intl.DateTimeFormat('en-US', { weekday: 'short' });
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    days.push({
      key: `${y}-${m}-${day}`,
      label: formatter.format(d).slice(0, 2),
    });
  }
  return days;
}

export function isDueForReview(sp: StageProgress): boolean {
  if (!sp.nextReviewAt) return false;
  return new Date(sp.nextReviewAt).getTime() <= Date.now();
}

export function formatRelativeDue(isoDate: string | null): string {
  if (!isoDate) return 'Not scheduled';
  const diffMs = new Date(isoDate).getTime() - Date.now();
  const diffHours = Math.round(diffMs / (1000 * 60 * 60));
  if (diffHours <= 0) return 'Due now';
  if (diffHours < 24) return `Due in ${diffHours}h`;
  const diffDays = Math.ceil(diffHours / 24);
  return diffDays === 1 ? 'Due tomorrow' : `Due in ${diffDays} days`;
}
