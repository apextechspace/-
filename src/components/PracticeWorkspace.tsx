import { ArrowLeft, BookOpen, Check, ChevronRight, ListOrdered, PenLine, Star } from 'lucide-react';
import { MatnBook, PracticeMode, StageSection, StudentProgress } from '../types';
import { getOrCreateStageProgress } from '../utils/progress';
import { ClozeDrill } from './ClozeDrill';
import { SequenceDrill } from './SequenceDrill';
import { StudyStage } from './StudyStage';

interface PracticeWorkspaceProps {
  book: MatnBook;
  stage: StageSection;
  mode: PracticeMode;
  progress: StudentProgress;
  onModeChange: (mode: PracticeMode) => void;
  onSelectStage: (stageId: string) => void;
  onBackToLibrary: () => void;
  onTogglePref: (key: 'showTashkeel' | 'showTransliteration' | 'showTranslation') => void;
  onChangeFontScale: (scale: StudentProgress['preferences']['arabicFontScale']) => void;
  onSaveNote: (stageId: string, note: string) => void;
  onMarkStudied: (stageId: string, bookId: MatnBook['id']) => void;
  onClozeComplete: (
    stageId: string,
    bookId: MatnBook['id'],
    scorePct: number,
    xpEarned: number
  ) => void;
  onSequenceComplete: (
    stageId: string,
    bookId: MatnBook['id'],
    xpEarned: number
  ) => void;
}

const MODE_TABS: { id: PracticeMode; label: string; icon: typeof BookOpen }[] = [
  { id: 'study', label: 'Study', icon: BookOpen },
  { id: 'cloze', label: 'Fill-in-blank', icon: PenLine },
  { id: 'sequence', label: 'Order drill', icon: ListOrdered },
];

export function PracticeWorkspace({
  book,
  stage,
  mode,
  progress,
  onModeChange,
  onSelectStage,
  onBackToLibrary,
  onTogglePref,
  onChangeFontScale,
  onSaveNote,
  onMarkStudied,
  onClozeComplete,
  onSequenceComplete,
}: PracticeWorkspaceProps) {
  const sp = getOrCreateStageProgress(progress, stage.id, book.id);
  const currentIdx = book.stages.findIndex((s) => s.id === stage.id);
  const nextStage = currentIdx >= 0 ? book.stages[currentIdx + 1] ?? null : null;

  return (
    <div className="workspace-page practice-page mx-auto max-w-6xl px-6 py-8 md:py-10">
      {/* Breadcrumb & Heading */}
      <div className="workspace-heading mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBackToLibrary}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#526058] transition-colors hover:text-[#18221D] dark:text-[#98A8A0] dark:hover:text-[#EDF2EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {book.title}</span>
          </button>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-[#18221D] sm:text-3xl dark:text-[#EDF2EE]">
              {String(stage.number).padStart(2, '0')}. {stage.title}
            </h1>
            <span
              dir="rtl"
              className="font-arabic text-xl text-[#14533C] dark:text-[#66BA95]"
            >
              {stage.arabicTitle}
            </span>
          </div>
          <p className="max-w-2xl text-sm text-[#526058] dark:text-[#A4B3AC]">
            {stage.summary}
          </p>
          {stage.referenceUrl && <div className="lesson-source"><a href={stage.referenceUrl} target="_blank" rel="noopener noreferrer">{stage.referenceLabel} ↗</a><span>Selected reading · awaiting scholarly review</span></div>}
          {book.sourceUrl && <div className="lesson-source"><a href={book.sourceUrl} target="_blank" rel="noopener noreferrer">{book.sourceLabel ?? 'Arabic source edition'} ↗</a><span>Translation and exercises awaiting scholarly review.</span></div>}
        </div>

        {/* Interactive Mode Segmented Switch */}
        <div
          role="tablist"
          aria-label="Practice mode"
          className="workspace-mode-switch inline-flex shrink-0 items-center gap-1 self-start rounded-lg bg-[#ECEFE9] p-1 md:self-auto dark:bg-[#18231E]"
        >
          {MODE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onModeChange(tab.id)}
                className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'bg-white text-[#18221D] shadow-xs dark:bg-[#25362F] dark:text-[#EDF2EE]'
                    : 'text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0] dark:hover:text-[#EDF2EE]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Educational Sandbox Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Main Interactive Stage (65%–68%) */}
        <div className="min-w-0 lg:col-span-8">
          {mode === 'study' && (
            <StudyStage
              stage={stage}
              showTashkeel={progress.preferences.showTashkeel}
              showTransliteration={progress.preferences.showTransliteration}
              showTranslation={progress.preferences.showTranslation}
              arabicFontScale={progress.preferences.arabicFontScale}
              alreadyStudied={sp.studyCompleted}
              onTogglePref={onTogglePref}
              onChangeFontScale={onChangeFontScale}
              onMarkStudied={() => onMarkStudied(stage.id, book.id)}
              onContinueToCloze={() => onModeChange('cloze')}
            />
          )}

          {mode === 'cloze' && (
            <ClozeDrill
              stageId={stage.id}
              questions={stage.clozeQuestions}
              showTashkeel={progress.preferences.showTashkeel}
              onComplete={(scorePct, xp) =>
                onClozeComplete(stage.id, book.id, scorePct, xp)
              }
              onContinueToSequence={() => onModeChange('sequence')}
            />
          )}

          {mode === 'sequence' && (
            <SequenceDrill
              stageId={stage.id}
              challenge={stage.sequenceChallenge}
              showTashkeel={progress.preferences.showTashkeel}
              onComplete={(xp) => onSequenceComplete(stage.id, book.id, xp)}
              onAdvanceStage={() => {
                if (nextStage) {
                  onSelectStage(nextStage.id);
                } else {
                  onBackToLibrary();
                }
              }}
              hasNextStage={Boolean(nextStage)}
            />
          )}
        </div>

        {/* Control & Concept Deck Sidebar (32%–35%) */}
        <aside className="min-w-0 space-y-5 lg:col-span-4">
          {/* Mastery Checklist */}
          <div className="rounded-lg border border-[#E0E5DD] bg-white p-6 dark:border-[#23302B] dark:bg-[#141E1A]">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                Stage mastery
              </h2>
              <div
                className="flex items-center gap-0.5"
                aria-label={`${sp.masteryLevel} of 3 stars`}
              >
                {[1, 2, 3].map((i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i <= sp.masteryLevel
                        ? 'fill-[#8F6520] text-[#8F6520] dark:fill-[#D4A857] dark:text-[#D4A857]'
                        : 'text-[#CFD7CE] dark:text-[#2D3C35]'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>

            <ul className="mt-4 divide-y divide-[#EBEEE9] text-sm dark:divide-[#23302B]">
              <li className="flex items-center justify-between py-2.5">
                <span className="text-[#38463F] dark:text-[#C5D1CA]">Read & study</span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium ${
                    sp.studyCompleted
                      ? 'text-[#14533C] dark:text-[#66BA95]'
                      : 'text-[#7B8A82] dark:text-[#6D7D75]'
                  }`}
                >
                  {sp.studyCompleted && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  {sp.studyCompleted ? 'Complete' : 'Pending'}
                </span>
              </li>
              <li className="flex items-center justify-between py-2.5">
                <span className="text-[#38463F] dark:text-[#C5D1CA]">Fill-in-blank</span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium tabular-nums ${
                    sp.clozeCompleted && sp.clozeBestScore >= 70
                      ? 'text-[#14533C] dark:text-[#66BA95]'
                      : 'text-[#7B8A82] dark:text-[#6D7D75]'
                  }`}
                >
                  {sp.clozeBestScore > 0 ? `Best ${sp.clozeBestScore}%` : 'Pending'}
                </span>
              </li>
              <li className="flex items-center justify-between py-2.5">
                <span className="text-[#38463F] dark:text-[#C5D1CA]">Order drill</span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium ${
                    sp.sequenceCompleted
                      ? 'text-[#14533C] dark:text-[#66BA95]'
                      : 'text-[#7B8A82] dark:text-[#6D7D75]'
                  }`}
                >
                  {sp.sequenceCompleted && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  {sp.sequenceCompleted ? 'Complete' : 'Pending'}
                </span>
              </li>
            </ul>
          </div>

          {/* Key Takeaways */}
          <div className="rounded-lg border border-[#E0E5DD] bg-white p-6 dark:border-[#23302B] dark:bg-[#141E1A]">
            <h2 className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
              Key notes
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#42514A] dark:text-[#B4C2BA]">
              {stage.keyPoints.map((note) => (
                <li key={note} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#14533C] dark:bg-[#5DC296]" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Personal Study Notes */}
          <div className="rounded-lg border border-[#E0E5DD] bg-white p-6 dark:border-[#23302B] dark:bg-[#141E1A]">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                My notes
              </h2>
              <span className="text-[11px] text-[#7B8A82] dark:text-[#6D7D75]">
                Auto-saved
              </span>
            </div>
            <textarea
              value={progress.stageNotes[stage.id] ?? ''}
              onChange={(e) => onSaveNote(stage.id, e.target.value)}
              rows={4}
              placeholder="Write teacher explanations, vocabulary reminders, or reflections on this passage…"
              aria-label="Personal study notes for this passage"
              className="mt-3 w-full resize-y rounded-md border border-[#DCE3DA] bg-[#F8FAF7] px-3 py-2 text-xs leading-relaxed text-[#18221D] placeholder:text-[#7D8C84] dark:border-[#263630] dark:bg-[#121A17] dark:text-[#EDF2EE] dark:placeholder:text-[#687971]"
            />
          </div>

          {/* Chapter Navigation */}
          <div className="rounded-lg border border-[#E0E5DD] bg-white p-6 dark:border-[#23302B] dark:bg-[#141E1A]">
            <h2 className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
              {book.title}
            </h2>
            <div className="mt-3 divide-y divide-[#EBEEE9] dark:divide-[#23302B]">
              {book.stages.map((item) => {
                const itemSp = getOrCreateStageProgress(progress, item.id, book.id);
                const isCurrent = item.id === stage.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectStage(item.id)}
                    className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 py-2.5 text-left text-xs transition-colors ${
                      isCurrent
                        ? 'font-semibold text-[#14533C] dark:text-[#7CD0AB]'
                        : 'text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0] dark:hover:text-[#EDF2EE]'
                    }`}
                  >
                    <span className="truncate">
                      {String(item.number).padStart(2, '0')}. {item.title}
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 tabular-nums">
                      <span>{itemSp.masteryLevel}/3</span>
                      <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
