import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Shuffle } from 'lucide-react';
import { getAllStages } from '../data/mutun';
import { ClozeQuestion, Discipline, PracticeMode, StudentProgress } from '../types';
import { formatRelativeDue, isDueForReview } from '../utils/progress';
import { ClozeDrill } from './ClozeDrill';

interface ReviewViewProps {
  progress: StudentProgress;
  onStartReview: (stageId: string, mode: PracticeMode) => void;
  onExploreLibrary: () => void;
  onMixedQuizComplete: (xpEarned: number, scorePct: number) => void;
}

export function ReviewView({
  progress,
  onStartReview,
  onExploreLibrary,
  onMixedQuizComplete,
}: ReviewViewProps) {
  const [mixedActive, setMixedActive] = useState(false);
  const [mixedScope, setMixedScope] = useState<'All' | Discipline>('All');
  const [quizSeed, setQuizSeed] = useState(0);

  const all = getAllStages();
  const started = all
    .map(({ book, stage }) => ({
      book,
      stage,
      sp: progress.stageProgress[stage.id],
    }))
    .filter(
      (entry) =>
        entry.sp &&
        (entry.sp.studyCompleted ||
          entry.sp.clozeCompleted ||
          entry.sp.sequenceCompleted)
    );

  const dueNow = started.filter((entry) => isDueForReview(entry.sp!));
  const needsAttention = started.filter(
    (entry) =>
      entry.sp && entry.sp.clozeBestScore > 0 && entry.sp.clozeBestScore < 80
  );
  const upcoming = started
    .filter((entry) => !isDueForReview(entry.sp!))
    .sort((a, b) => {
      const tA = a.sp?.nextReviewAt
        ? new Date(a.sp.nextReviewAt).getTime()
        : Infinity;
      const tB = b.sp?.nextReviewAt
        ? new Date(b.sp.nextReviewAt).getTime()
        : Infinity;
      return tA - tB;
    });

  const mixedQuestions: ClozeQuestion[] = useMemo(() => {
    const pool = all
      .filter(({ book }) => mixedScope === 'All' || book.discipline === mixedScope)
      .flatMap(({ stage }) => stage.clozeQuestions);

    // Deterministic rotation seeded by quizSeed so every retry serves a fresh mix
    const rotated = [...pool].sort((a, b) => {
      const ha = (a.id.charCodeAt(a.id.length - 1) * 31 + quizSeed * 17) % 97;
      const hb = (b.id.charCodeAt(b.id.length - 1) * 31 + quizSeed * 17) % 97;
      return ha - hb;
    });

    return rotated.slice(0, Math.min(6, rotated.length));
  }, [all, mixedScope, quizSeed]);

  const startMixed = (scope: 'All' | Discipline) => {
    setMixedScope(scope);
    setQuizSeed((s) => s + 1);
    setMixedActive(true);
  };

  return (
    <div className="workspace-page narrow-page mx-auto max-w-4xl px-6 py-10 md:py-14">
      <div className="workspace-heading">
        <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
          Spaced repetition <span aria-hidden="true">·</span> Muraja’ah
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#18221D] sm:text-4xl dark:text-[#EDF2EE]">
          Review & Mixed Drills
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#526058] dark:text-[#A4B3AC]">
          Passages advance through spaced intervals (1, 3, 7, 14, and 30 days). Use a
          cross-book mixed drill anytime to sharpen recall across Aqidah, Hadith, and
          Grammar.
        </p>
      </div>

      {/* Cross-Book Mixed Quiz Card */}
      <section className="mt-8 rounded-lg border border-[#E0E5DD] bg-white p-6 sm:p-7 dark:border-[#23302B] dark:bg-[#141E1A]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
              Cross-book quick test
            </h2>
            <p className="text-sm text-[#526058] dark:text-[#A4B3AC]">
              Six randomized fill-in-the-blank prompts across your chosen subject. Use keys
              1–4 to answer rapidly.
            </p>
          </div>

          {!mixedActive ? (
            <button
              type="button"
              onClick={() => startMixed(mixedScope)}
              className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 rounded-md bg-[#14533C] px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B]"
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" />
              <span>Start mixed test</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMixedActive(false)}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center rounded-md border border-[#CBD3CA] px-3.5 py-1.5 text-xs font-medium text-[#18221D] hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:text-[#EDF2EE]"
            >
              Close test
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1 rounded-lg bg-[#ECEFE9] p-1 sm:inline-flex dark:bg-[#18231E]">
          {(['All', 'Aqidah', 'Hadith', 'Grammar', 'Adab', 'Fiqh', 'Tajwid'] as const).map((scope) => (
            <button
              key={scope}
              type="button"
              onClick={() => {
                setMixedScope(scope);
                if (mixedActive) setQuizSeed((s) => s + 1);
              }}
              className={`min-h-[34px] cursor-pointer rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                mixedScope === scope
                  ? 'bg-white text-[#18221D] shadow-xs dark:bg-[#25362F] dark:text-[#EDF2EE]'
                  : 'text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0]'
              }`}
            >
              {scope}
            </button>
          ))}
        </div>

        {mixedActive && mixedQuestions.length > 0 && (
          <div className="mt-6">
            <ClozeDrill
              stageId={`mixed-${mixedScope}-${quizSeed}`}
              questions={mixedQuestions}
              showTashkeel={progress.preferences.showTashkeel}
              onComplete={(scorePct, xpEarned) =>
                onMixedQuizComplete(xpEarned, scorePct)
              }
              onContinueToSequence={() => startMixed(mixedScope)}
              continueLabel="Start another mix"
            />
          </div>
        )}
      </section>

      {started.length === 0 ? (
        <div className="mt-10 rounded-lg border border-[#E0E5DD] bg-white p-10 text-center dark:border-[#23302B] dark:bg-[#141E1A]">
          <RotateCcw
            className="mx-auto h-7 w-7 text-[#7B8A82] dark:text-[#6D7D75]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <h2 className="font-display mt-4 text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
            No scheduled passages yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#526058] dark:text-[#A4B3AC]">
            Study or complete any passage from the library to add it to your spaced
            muraja’ah cycle.
          </p>
          <button
            type="button"
            onClick={onExploreLibrary}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#14533C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B]"
          >
            <span>Browse library</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          {/* Needs Attention */}
          {needsAttention.length > 0 && (
            <section aria-labelledby="attention-heading">
              <div className="flex items-baseline justify-between">
                <h2
                  id="attention-heading"
                  className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]"
                >
                  Needs reinforcement
                </h2>
                <span className="text-xs text-[#8F6520] tabular-nums dark:text-[#D4A857]">
                  Best score below 80%
                </span>
              </div>
              <div className="mt-4 divide-y divide-[#E0E5DD] rounded-lg border border-[#E0E5DD] bg-white dark:divide-[#23302B] dark:border-[#23302B] dark:bg-[#141E1A]">
                {needsAttention.map(({ book, stage, sp }) => (
                  <div
                    key={stage.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <p className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                        {book.title} <span aria-hidden="true">·</span> Best{' '}
                        {sp?.clozeBestScore}%
                      </p>
                      <h3 className="text-base font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                        {stage.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onStartReview(stage.id, 'cloze')}
                      className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[#CBD3CA] px-4 py-2 text-xs font-medium text-[#18221D] hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:text-[#EDF2EE]"
                    >
                      <span>Retake recall</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Due now */}
          <section aria-labelledby="due-heading">
            <div className="flex items-baseline justify-between">
              <h2
                id="due-heading"
                className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]"
              >
                Due for review
              </h2>
              <span className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                {dueNow.length} {dueNow.length === 1 ? 'passage' : 'passages'}
              </span>
            </div>

            {dueNow.length === 0 ? (
              <p className="mt-3 text-sm text-[#526058] dark:text-[#A4B3AC]">
                All studied passages are currently up to date. You can still practice any
                upcoming passage below ahead of schedule.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-[#E0E5DD] rounded-lg border border-[#E0E5DD] bg-white dark:divide-[#23302B] dark:border-[#23302B] dark:bg-[#141E1A]">
                {dueNow.map(({ book, stage, sp }) => (
                  <div
                    key={stage.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <p className="text-xs text-[#526058] dark:text-[#98A8A0]">
                        {book.title} <span aria-hidden="true">·</span> Due now{' '}
                        <span aria-hidden="true">·</span> Mastery {sp?.masteryLevel ?? 0}/3
                      </p>
                      <h3 className="text-base font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                        {stage.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartReview(stage.id, 'cloze')}
                      className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-[#14533C] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B]"
                    >
                      <span>Review now</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Upcoming */}
          {upcoming.length > 0 && (
            <section aria-labelledby="upcoming-heading">
              <div className="flex items-baseline justify-between">
                <h2
                  id="upcoming-heading"
                  className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]"
                >
                  Upcoming schedule
                </h2>
                <span className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                  {upcoming.length} scheduled
                </span>
              </div>

              <div className="mt-4 divide-y divide-[#E0E5DD] rounded-lg border border-[#E0E5DD] bg-white dark:divide-[#23302B] dark:border-[#23302B] dark:bg-[#141E1A]">
                {upcoming.map(({ book, stage, sp }) => (
                  <div
                    key={stage.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <p className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                        {book.title} <span aria-hidden="true">·</span>{' '}
                        {formatRelativeDue(sp?.nextReviewAt ?? null)}{' '}
                        <span aria-hidden="true">·</span> Interval {sp?.intervalDays ?? 1}d
                      </p>
                      <h3 className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                        {stage.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartReview(stage.id, 'study')}
                      className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[#CBD3CA] px-3.5 py-1.5 text-xs font-medium text-[#18221D] transition-colors hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:text-[#EDF2EE] dark:hover:bg-[#1E2B25]"
                    >
                      <span>Practice early</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
