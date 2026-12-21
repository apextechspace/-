import { useEffect, useState } from 'react';
import { Award, Check, Lock, Moon, RotateCcw, SlidersHorizontal, Sun } from 'lucide-react';
import { MatnBook, StreakMilestone, StudentProgress } from '../types';
import {
  DAILY_PASSAGE_PRESETS,
  DAILY_XP_PRESETS,
  getLast7Days,
  getRankInfo,
  getTodayKey,
  getTodayPassagesCount,
  getUncelebratedMilestone,
  STREAK_MILESTONES,
} from '../utils/progress';
import { StreakMilestoneModal } from './StreakMilestoneModal';

interface ProgressViewProps {
  books: MatnBook[];
  progress: StudentProgress;
  isSignedIn?: boolean;
  syncStatus?: 'idle' | 'syncing' | 'synced' | 'error';
  onOpenClassroom?: () => void;
  onTogglePref: (
    key: 'showTashkeel' | 'showTransliteration' | 'showTranslation' | 'darkMode'
  ) => void;
  onUpdateDailyGoals: (dailyGoalXp: number, dailyGoalPassages: number) => void;
  onMarkMilestoneCelebrated: (days: number) => void;
  onResetProgress: () => void;
}

export function ProgressView({
  books,
  progress,
  isSignedIn = false,
  syncStatus = 'idle',
  onOpenClassroom,
  onTogglePref,
  onUpdateDailyGoals,
  onMarkMilestoneCelebrated,
  onResetProgress,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [editingTargets, setEditingTargets] = useState(false);
  const [draftXpGoal, setDraftXpGoal] = useState(progress.dailyGoalXp);
  const [draftPassagesGoal, setDraftPassagesGoal] = useState(progress.dailyGoalPassages);
  const [activeMilestone, setActiveMilestone] = useState<{
    milestone: StreakMilestone;
    isNewUnlock: boolean;
  } | null>(null);

  useEffect(() => {
    setDraftXpGoal(progress.dailyGoalXp);
    setDraftPassagesGoal(progress.dailyGoalPassages);
  }, [progress.dailyGoalXp, progress.dailyGoalPassages]);

  // Automatically surface newly unlocked uncelebrated streak milestone when opening Progress
  useEffect(() => {
    const pending = getUncelebratedMilestone(progress);
    if (pending && !activeMilestone) {
      setActiveMilestone({ milestone: pending, isNewUnlock: true });
    }
  }, [progress.bestStreakDays, progress.celebratedMilestones, activeMilestone]);

  const rank = getRankInfo(progress.totalXp);
  const last7 = getLast7Days();
  const todayKey = getTodayKey();
  const todayActivity = progress.activityLog[todayKey];
  const todayXp = todayActivity?.xpEarned ?? 0;
  const todaySessions = todayActivity?.sessionsCompleted ?? 0;
  const todayPassages = getTodayPassagesCount(progress);

  const xpPct = Math.min(100, Math.round((todayXp / Math.max(1, progress.dailyGoalXp)) * 100));
  const passagesPct = Math.min(
    100,
    Math.round((todayPassages / Math.max(1, progress.dailyGoalPassages)) * 100)
  );
  const targetHit = todayXp >= progress.dailyGoalXp || todayPassages >= progress.dailyGoalPassages;
  const allTargetsHit =
    todayXp >= progress.dailyGoalXp && todayPassages >= progress.dailyGoalPassages;

  const remainingXp = Math.max(0, progress.dailyGoalXp - todayXp);
  const remainingPassages = Math.max(0, progress.dailyGoalPassages - todayPassages);

  // SVG circular progress ring math
  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (xpPct / 100) * ringCircumference;

  const maxDayXp = Math.max(
    progress.dailyGoalXp,
    ...last7.map((d) => progress.activityLog[d.key]?.xpEarned ?? 0)
  );

  const nextMilestone =
    STREAK_MILESTONES.find((m) => progress.bestStreakDays < m.days) ?? null;

  const handleCloseModal = () => {
    if (activeMilestone?.isNewUnlock) {
      onMarkMilestoneCelebrated(activeMilestone.milestone.days);
    }
    setActiveMilestone(null);
  };

  const handleSaveTargets = () => {
    onUpdateDailyGoals(draftXpGoal, draftPassagesGoal);
    setEditingTargets(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 md:py-14">
      <div className="border-b border-[#E0E5DD] pb-6 dark:border-[#23302B]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
            {isSignedIn
              ? syncStatus === 'syncing'
                ? 'Saving to your account…'
                : syncStatus === 'error'
                  ? 'Could not reach cloud — saved on this device'
                  : 'Synced across devices with your account'
              : 'Saved locally on this device'}
          </p>
          {!isSignedIn && onOpenClassroom && (
            <button
              type="button"
              onClick={onOpenClassroom}
              className="cursor-pointer text-xs font-medium text-[#14533C] underline-offset-4 hover:underline dark:text-[#66BA95]"
            >
              Sign in to back up
            </button>
          )}
        </div>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#18221D] sm:text-4xl dark:text-[#EDF2EE]">
          Study Progress
        </h1>
      </div>

      {/* Daily Memorization Target Tracker */}
      <section
        aria-labelledby="daily-target-heading"
        className="mt-8 rounded-lg border border-[#E0E5DD] bg-white p-6 sm:p-8 dark:border-[#23302B] dark:bg-[#141E1A]"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
              Daily target tracker
            </p>
            <h2
              id="daily-target-heading"
              className="font-display mt-1 text-2xl font-semibold text-[#18221D] dark:text-[#EDF2EE]"
            >
              Today’s Memorization Goal
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setEditingTargets((v) => !v)}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#CBD3CA] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[#18221D] transition-colors hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:text-[#EDF2EE] dark:hover:bg-[#1E2B25]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{editingTargets ? 'Cancel' : 'Edit targets'}</span>
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center gap-8 sm:flex-row sm:items-center">
          {/* Circular XP Target Ring */}
          <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
            <svg className="h-28 w-28 -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
              <circle
                cx="56"
                cy="56"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-[#E8ECE6] dark:text-[#23302B]"
              />
              <circle
                cx="56"
                cy="56"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className={`transition-all duration-300 ${
                  xpPct >= 100
                    ? 'text-[#8F6520] dark:text-[#D4A857]'
                    : 'text-[#14533C] dark:text-[#4EA882]'
                }`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-2xl font-semibold text-[#18221D] tabular-nums dark:text-[#EDF2EE]">
                {xpPct}%
              </span>
              <span className="text-[11px] text-[#526058] dark:text-[#98A8A0]">of XP</span>
            </div>
          </div>

          {/* Target Breakdown Bars */}
          <div className="w-full flex-1 space-y-5">
            {/* XP Goal */}
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-[#18221D] dark:text-[#EDF2EE]">
                  Daily XP target
                </span>
                <span className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                  {todayXp} / {progress.dailyGoalXp} XP{' '}
                  <span aria-hidden="true">·</span>{' '}
                  {remainingXp === 0 ? 'Complete' : `${remainingXp} left`}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8ECE6] dark:bg-[#23302B]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    xpPct >= 100
                      ? 'bg-[#8F6520] dark:bg-[#D4A857]'
                      : 'bg-[#14533C] dark:bg-[#4EA882]'
                  }`}
                  style={{ width: `${xpPct}%` }}
                />
              </div>
            </div>

            {/* Passages Goal */}
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-[#18221D] dark:text-[#EDF2EE]">
                  Passages practiced today
                </span>
                <span className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                  {todayPassages} / {progress.dailyGoalPassages}{' '}
                  <span aria-hidden="true">·</span>{' '}
                  {remainingPassages === 0
                    ? 'Complete'
                    : `${remainingPassages} left`}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8ECE6] dark:bg-[#23302B]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    passagesPct >= 100
                      ? 'bg-[#8F6520] dark:bg-[#D4A857]'
                      : 'bg-[#14533C] dark:bg-[#4EA882]'
                  }`}
                  style={{ width: `${passagesPct}%` }}
                />
              </div>
            </div>

            {/* Plain-text status line */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
              <span className="inline-flex items-center gap-1.5">
                {allTargetsHit && (
                  <Check
                    className="h-3.5 w-3.5 text-[#8F6520] dark:text-[#D4A857]"
                    aria-hidden="true"
                  />
                )}
                {allTargetsHit
                  ? 'All daily targets met — steady consistency preserves memorization.'
                  : targetHit
                    ? 'One daily target complete. Finish the remaining goal to close today strong.'
                    : `${todaySessions} ${todaySessions === 1 ? 'session' : 'sessions'} logged today.`}
              </span>
            </div>
          </div>
        </div>

        {/* Inline Target Adjuster */}
        {editingTargets && (
          <div className="mt-6 space-y-5 border-t border-[#EBEEE9] pt-6 dark:border-[#23302B]">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#18221D] dark:text-[#EDF2EE]">
                  Daily XP target
                </p>
                <div className="flex flex-wrap gap-2">
                  {DAILY_XP_PRESETS.map((val) => {
                    const active = draftXpGoal === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setDraftXpGoal(val)}
                        className={`min-h-[38px] cursor-pointer rounded-md border px-3.5 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                          active
                            ? 'border-[#14533C] bg-[#14533C] text-white dark:border-[#4EA882] dark:bg-[#2B7A5B]'
                            : 'border-[#CBD3CA] bg-white text-[#38463F] hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:bg-[#192420] dark:text-[#C5D1CA]'
                        }`}
                      >
                        {val} XP
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#18221D] dark:text-[#EDF2EE]">
                  Passages per day
                </p>
                <div className="flex flex-wrap gap-2">
                  {DAILY_PASSAGE_PRESETS.map((val) => {
                    const active = draftPassagesGoal === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setDraftPassagesGoal(val)}
                        className={`min-h-[38px] cursor-pointer rounded-md border px-3.5 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                          active
                            ? 'border-[#14533C] bg-[#14533C] text-white dark:border-[#4EA882] dark:bg-[#2B7A5B]'
                            : 'border-[#CBD3CA] bg-white text-[#38463F] hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:bg-[#192420] dark:text-[#C5D1CA]'
                        }`}
                      >
                        {val} {val === 1 ? 'passage' : 'passages'}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setDraftXpGoal(progress.dailyGoalXp);
                  setDraftPassagesGoal(progress.dailyGoalPassages);
                  setEditingTargets(false);
                }}
                className="min-h-[40px] cursor-pointer rounded-md border border-[#CBD3CA] px-4 py-2 text-xs font-medium text-[#526058] hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:text-[#A4B3AC]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveTargets}
                className="min-h-[40px] cursor-pointer rounded-md bg-[#14533C] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
              >
                Save targets
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Streak Milestones */}
      <section
        aria-labelledby="milestones-heading"
        className="mt-8 rounded-lg border border-[#E0E5DD] bg-white p-6 sm:p-8 dark:border-[#23302B] dark:bg-[#141E1A]"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="milestones-heading"
              className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]"
            >
              Streak milestones
            </h2>
            <p className="mt-1 text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
              Current streak: {progress.streakDays}{' '}
              {progress.streakDays === 1 ? 'day' : 'days'}{' '}
              <span aria-hidden="true">·</span> Best: {progress.bestStreakDays}{' '}
              {progress.bestStreakDays === 1 ? 'day' : 'days'}
              {nextMilestone && (
                <>
                  {' '}
                  <span aria-hidden="true">·</span> Next: {nextMilestone.days}-day milestone
                </>
              )}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STREAK_MILESTONES.map((m) => {
            const unlocked = progress.bestStreakDays >= m.days;
            const daysLeft = Math.max(0, m.days - progress.bestStreakDays);
            return (
              <button
                key={m.days}
                type="button"
                onClick={() =>
                  setActiveMilestone({
                    milestone: m,
                    isNewUnlock:
                      unlocked && !progress.celebratedMilestones.includes(m.days),
                  })
                }
                className={`group flex min-h-[108px] cursor-pointer flex-col justify-between rounded-lg border p-4 text-left transition-colors duration-150 ${
                  unlocked
                    ? 'border-[#D5C398] bg-[#FAF7EF] hover:border-[#8F6520] dark:border-[#5C4924] dark:bg-[#1D1B14] dark:hover:border-[#D4A857]'
                    : 'border-[#E5EAE4] bg-[#F8FAF7] hover:border-[#CBD3CA] dark:border-[#23302B] dark:bg-[#111916] dark:hover:border-[#34463E]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`text-xs font-medium tabular-nums ${
                      unlocked
                        ? 'text-[#8F6520] dark:text-[#D4A857]'
                        : 'text-[#526058] dark:text-[#98A8A0]'
                    }`}
                  >
                    {m.days} {m.days === 1 ? 'day' : 'days'}
                  </span>
                  {unlocked ? (
                    <Award
                      className="h-4 w-4 text-[#8F6520] dark:text-[#D4A857]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Lock
                      className="h-3.5 w-3.5 text-[#7B8A82] dark:text-[#6D7D75]"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="mt-3">
                  <p className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                    {m.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                    {unlocked
                      ? 'Unlocked · View celebration'
                      : `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} away`}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Rank Card */}
      <section className="mt-8 rounded-lg border border-[#E0E5DD] bg-white p-6 sm:p-8 dark:border-[#23302B] dark:bg-[#141E1A]">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
              Current standing
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
              {rank.title}
            </h2>
          </div>
          <span
            dir="rtl"
            className="font-arabic text-2xl text-[#14533C] dark:text-[#66BA95]"
          >
            {rank.arabicTitle}
          </span>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
            <span>{progress.totalXp} XP earned</span>
            <span>
              {rank.nextThreshold
                ? `${rank.nextThreshold} XP for next rank`
                : 'Highest rank reached'}
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E8ECE6] dark:bg-[#23302B]">
            <div
              className="h-full rounded-full bg-[#14533C] transition-all duration-300 dark:bg-[#4EA882]"
              style={{ width: `${rank.progressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* 7-day consistency */}
      <section className="mt-8 rounded-lg border border-[#E0E5DD] bg-white p-6 sm:p-8 dark:border-[#23302B] dark:bg-[#141E1A]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
            Last 7 days
          </h2>
          <p className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
            Daily goal: {progress.dailyGoalXp} XP <span aria-hidden="true">·</span> Streak:{' '}
            {progress.streakDays} {progress.streakDays === 1 ? 'day' : 'days'}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-7 gap-3">
          {last7.map((day) => {
            const xp = progress.activityLog[day.key]?.xpEarned ?? 0;
            const heightPct = xp > 0 ? Math.max(12, Math.round((xp / maxDayXp) * 100)) : 4;
            return (
              <div key={day.key} className="flex flex-col items-center gap-2">
                <div className="flex h-28 w-full items-end justify-center rounded bg-[#F2F5F0] p-1 dark:bg-[#192420]">
                  <div
                    className={`w-full rounded-sm transition-all duration-300 ${
                      xp >= progress.dailyGoalXp
                        ? 'bg-[#14533C] dark:bg-[#4EA882]'
                        : xp > 0
                          ? 'bg-[#14533C]/55 dark:bg-[#4EA882]/55'
                          : 'bg-[#DCE3DA] dark:bg-[#283831]'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
                  {day.label}
                </span>
                <span className="text-[11px] text-[#7B8A82] tabular-nums dark:text-[#6D7D75]">
                  {xp}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Book breakdown */}
      <section className="mt-8 rounded-lg border border-[#E0E5DD] bg-white p-6 sm:p-8 dark:border-[#23302B] dark:bg-[#141E1A]">
        <h2 className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
          Book mastery
        </h2>
        <div className="mt-4 divide-y divide-[#EBEEE9] dark:divide-[#23302B]">
          {books.map((book) => {
            const earnedStars = book.stages.reduce(
              (sum, s) => sum + (progress.stageProgress[s.id]?.masteryLevel ?? 0),
              0
            );
            const maxStars = book.stages.length * 3;
            const pct = Math.round((earnedStars / maxStars) * 100);
            return (
              <div key={book.id} className="space-y-2 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                    {book.title}
                  </p>
                  <p className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                    {earnedStars}/{maxStars} stars <span aria-hidden="true">·</span> {pct}%
                  </p>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8ECE6] dark:bg-[#23302B]">
                  <div
                    className="h-full rounded-full bg-[#14533C] transition-all duration-300 dark:bg-[#4EA882]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Study Preferences */}
      <section className="mt-8 rounded-lg border border-[#E0E5DD] bg-white p-6 sm:p-8 dark:border-[#23302B] dark:bg-[#141E1A]">
        <h2 className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
          Reading preferences
        </h2>

        <div className="mt-4 divide-y divide-[#EBEEE9] dark:divide-[#23302B]">
          <div className="flex items-center justify-between gap-4 py-3.5">
            <div>
              <p className="text-sm font-medium text-[#18221D] dark:text-[#EDF2EE]">
                Appearance
              </p>
              <p className="text-xs text-[#526058] dark:text-[#98A8A0]">
                Switch between light alabaster and evening slate-forest reading mode.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onTogglePref('darkMode')}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-[#CBD3CA] px-3.5 py-2 text-xs font-medium whitespace-nowrap text-[#18221D] hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:text-[#EDF2EE] dark:hover:bg-[#1E2B25]"
            >
              {progress.preferences.darkMode ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Light mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dark mode</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 py-3.5">
            <div>
              <p className="text-sm font-medium text-[#18221D] dark:text-[#EDF2EE]">
                Reset local progress
              </p>
              <p className="text-xs text-[#526058] dark:text-[#98A8A0]">
                Clear all earned XP, streaks, and mastery stars stored in this browser.
              </p>
            </div>
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[38px] cursor-pointer rounded-md border border-[#CBD3CA] px-3 py-1.5 text-xs font-medium text-[#526058] dark:border-[#2E3E37] dark:text-[#A4B3AC]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="min-h-[38px] cursor-pointer rounded-md bg-[#B42318] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#912018]"
                >
                  Confirm reset
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md border border-[#CBD3CA] px-3.5 py-2 text-xs font-medium whitespace-nowrap text-[#526058] hover:border-[#B42318] hover:text-[#B42318] dark:border-[#2E3E37] dark:text-[#A4B3AC]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Streak Milestone Celebration Modal */}
      <StreakMilestoneModal
        milestone={activeMilestone?.milestone ?? null}
        unlocked={
          activeMilestone
            ? progress.bestStreakDays >= activeMilestone.milestone.days
            : false
        }
        currentStreakDays={progress.streakDays}
        bestStreakDays={progress.bestStreakDays}
        isNewUnlock={activeMilestone?.isNewUnlock ?? false}
        onClose={handleCloseModal}
      />
    </div>
  );
}
