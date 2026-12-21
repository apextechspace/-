import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { ClozeQuestion } from '../types';
import { removeTashkeel } from '../utils/progress';

interface ClozeDrillProps {
  stageId: string;
  questions: ClozeQuestion[];
  showTashkeel: boolean;
  onComplete: (scorePct: number, xpEarned: number) => void;
  onContinueToSequence: () => void;
  continueLabel?: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (i * 17 + 7) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function ClozeDrill({
  stageId,
  questions,
  showTashkeel,
  onComplete,
  onContinueToSequence,
  continueLabel = 'Continue to order drill',
}: ClozeDrillProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowHint(false);
    setCorrectCount(0);
    setStreak(0);
    setFinished(false);
  }, [stageId]);

  const current = questions[currentIndex];

  const shuffledOptions = useMemo(() => {
    if (!current) return [];
    return shuffle(current.options);
  }, [current]);

  const handleSelect = (option: string) => {
    if (!current || selectedOption !== null) return;
    setSelectedOption(option);
    if (option === current.correctOption) {
      setCorrectCount((c) => c + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setShowHint(false);
    } else {
      const scorePct = Math.round((correctCount / questions.length) * 100);
      const xpEarned = Math.max(15, correctCount * 15);
      setFinished(true);
      onComplete(scorePct, xpEarned);
    }
  };

  useEffect(() => {
    if (finished || !current) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'h' || e.key === 'H') {
        setShowHint((h) => !h);
        return;
      }
      if (selectedOption === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (shuffledOptions[idx]) {
          handleSelect(shuffledOptions[idx]);
        }
        return;
      }
      if (selectedOption !== null && e.key === 'Enter') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!current) return null;

  const isCorrect = selectedOption === current.correctOption;
  const formatArabic = (text: string) => (showTashkeel ? text : removeTashkeel(text));

  const arabicParts = formatArabic(current.arabicTemplate).split('___');
  const englishParts = current.englishTemplate.split('___');

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowHint(false);
    setCorrectCount(0);
    setStreak(0);
    setFinished(false);
  };

  if (finished) {
    const scorePct = Math.round((correctCount / questions.length) * 100);
    const xpEarned = Math.max(15, correctCount * 15);
    const passed = scorePct >= 70;

    return (
      <div className="animate-settle rounded-lg border border-[#E0E5DD] bg-white p-8 dark:border-[#23302B] dark:bg-[#141E1A]">
        <div className="max-w-lg space-y-4">
          <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
            Fill-in-the-blank complete
          </p>
          <h3 className="font-display text-3xl font-semibold text-[#18221D] tabular-nums dark:text-[#EDF2EE]">
            {scorePct}% accuracy ({correctCount}/{questions.length})
          </h3>
          <p className="text-sm leading-relaxed text-[#526058] dark:text-[#A4B3AC]">
            {passed
              ? `Strong recall. You earned +${xpEarned} XP and secured your recall star for this passage.`
              : `You earned +${xpEarned} XP for practicing. Review the passage once more or retry to reach 70% for mastery credit.`}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[#CBD3CA] px-4 py-2 text-sm font-medium text-[#18221D] transition-colors hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:text-[#EDF2EE] dark:hover:bg-[#1E2B25]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Retry drill</span>
            </button>
            <button
              type="button"
              onClick={onContinueToSequence}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#14533C] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
            >
              <span>{continueLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-settle rounded-lg border border-[#E0E5DD] bg-white p-6 sm:p-8 dark:border-[#23302B] dark:bg-[#141E1A]">
      {/* Quiz Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EBEEE9] pb-4 dark:border-[#23302B]">
        <p className="text-xs font-medium text-[#526058] tabular-nums dark:text-[#98A8A0]">
          Question {currentIndex + 1} of {questions.length}{' '}
          {streak > 1 && (
            <>
              <span aria-hidden="true">·</span>{' '}
              <span className="text-[#8F6520] dark:text-[#D4A857]">{streak} in a row</span>
            </>
          )}
        </p>

        <button
          type="button"
          onClick={() => setShowHint((h) => !h)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#526058] transition-colors hover:text-[#18221D] dark:text-[#98A8A0] dark:hover:text-[#EDF2EE]"
        >
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showHint ? 'Hide hint' : 'Show hint'}</span>
        </button>
      </div>

      {/* Prompt */}
      <div className="mt-6 space-y-5">
        <p className="text-sm font-medium text-[#38463F] dark:text-[#C5D1CA]">
          {current.promptEn}
        </p>

        {/* Arabic cloze sentence */}
        <p
          dir="rtl"
          className="font-arabic rounded-md bg-[#F4F6F2] px-5 py-6 text-right text-2xl leading-[2.25] text-[#18221D] sm:text-3xl dark:bg-[#192420] dark:text-[#F0F4F1]"
        >
          <span>{arabicParts[0]}</span>
          <span
            className={`mx-2 inline-block min-w-[92px] rounded border-b-2 px-3 py-0.5 text-center transition-colors ${
              selectedOption === null
                ? 'border-[#14533C] text-[#14533C] dark:border-[#4EA882] dark:text-[#7CD0AB]'
                : isCorrect
                  ? 'border-[#14533C] bg-[#14533C]/10 text-[#14533C] dark:border-[#4EA882] dark:bg-[#4EA882]/15 dark:text-[#7CD0AB]'
                  : 'border-[#B42318] bg-[#B42318]/10 text-[#B42318] dark:border-[#F0786E] dark:bg-[#F0786E]/15 dark:text-[#F0786E]'
            }`}
          >
            {selectedOption ? formatArabic(selectedOption) : '_____'}
          </span>
          <span>{arabicParts[1] ?? ''}</span>
        </p>

        <p className="text-sm text-[#526058] dark:text-[#A4B3AC]">
          {englishParts[0]}
          <span className="font-medium text-[#18221D] dark:text-[#EDF2EE]">
            {selectedOption ? ' [answered] ' : ' _____ '}
          </span>
          {englishParts[1] ?? ''}
        </p>

        {showHint && (
          <p className="rounded-md bg-[#8F6520]/8 px-4 py-3 text-xs leading-relaxed text-[#6E4D16] dark:bg-[#D4A857]/10 dark:text-[#E5C27D]">
            Hint: {current.hint}
          </p>
        )}
      </div>

      {/* Options */}
      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2" dir="rtl">
        {shuffledOptions.map((option) => {
          const isPicked = selectedOption === option;
          const isRightAnswer = option === current.correctOption;

          let stateClasses =
            'border-[#D5DDD3] bg-white text-[#18221D] hover:border-[#14533C] hover:bg-[#F4F8F5] dark:border-[#2A3A33] dark:bg-[#16211D] dark:text-[#EDF2EE] dark:hover:border-[#4EA882]';

          if (selectedOption !== null) {
            if (isRightAnswer) {
              stateClasses =
                'border-[#14533C] bg-[#14533C]/10 text-[#0F402E] dark:border-[#4EA882] dark:bg-[#4EA882]/15 dark:text-[#8BE0BA]';
            } else if (isPicked && !isRightAnswer) {
              stateClasses =
                'border-[#B42318] bg-[#B42318]/8 text-[#912018] dark:border-[#F0786E] dark:bg-[#F0786E]/10 dark:text-[#F6A39B]';
            } else {
              stateClasses =
                'border-[#E5EAE4] bg-[#F8FAF7] text-[#839089] opacity-70 dark:border-[#1F2C27] dark:bg-[#121A17] dark:text-[#6E7E76]';
            }
          }

          return (
            <button
              key={option}
              type="button"
              disabled={selectedOption !== null}
              onClick={() => handleSelect(option)}
              className={`font-arabic flex min-h-[58px] w-full cursor-pointer items-center justify-center rounded-md border px-5 py-3 text-2xl transition-colors duration-150 disabled:cursor-default ${stateClasses}`}
            >
              {formatArabic(option)}
            </button>
          );
        })}
      </div>

      {/* Feedback & Next */}
      {selectedOption !== null && (
        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#EBEEE9] pt-5 sm:flex-row sm:items-center dark:border-[#23302B]">
          <div className="flex items-start gap-2.5">
            {isCorrect ? (
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#14533C] dark:text-[#5DC296]"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#B42318] dark:text-[#F0786E]"
                aria-hidden="true"
              />
            )}
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                {isCorrect ? 'Correct' : `Not quite — answer: ${formatArabic(current.correctOption)}`}
              </p>
              <p className="text-xs leading-relaxed text-[#526058] dark:text-[#A4B3AC]">
                {current.explanation}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-md bg-[#14533C] px-5 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
          >
            <span>
              {currentIndex + 1 < questions.length ? 'Next question' : 'View score'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
