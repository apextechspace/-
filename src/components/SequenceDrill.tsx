import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { SequenceChallenge, SequenceItem } from '../types';
import { removeTashkeel } from '../utils/progress';

interface SequenceDrillProps {
  stageId: string;
  challenge: SequenceChallenge;
  showTashkeel: boolean;
  onComplete: (xpEarned: number) => void;
  onAdvanceStage: () => void;
  hasNextStage: boolean;
}

function deterministicShuffle(items: SequenceItem[]): SequenceItem[] {
  const copy = [...items];
  if (copy.length <= 1) return copy;
  // Ensure the shuffled order never matches the canonical order initially
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (i * 5 + 1) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  const same = copy.every((item, idx) => item.id === items[idx].id);
  if (same && copy.length >= 2) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

export function SequenceDrill({
  stageId,
  challenge,
  showTashkeel,
  onComplete,
  onAdvanceStage,
  hasNextStage,
}: SequenceDrillProps) {
  const shuffledItems = useMemo(
    () => deterministicShuffle(challenge.items),
    [challenge.items]
  );

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [isAllCorrect, setIsAllCorrect] = useState(false);

  useEffect(() => {
    setSelectedIds([]);
    setChecked(false);
    setIsAllCorrect(false);
  }, [stageId]);

  const formatArabic = (text: string) => (showTashkeel ? text : removeTashkeel(text));

  const itemById = useMemo(() => {
    const map = new Map<string, SequenceItem>();
    for (const item of challenge.items) {
      map.set(item.id, item);
    }
    return map;
  }, [challenge.items]);

  const remainingItems = shuffledItems.filter((item) => !selectedIds.includes(item.id));
  const readyToCheck = selectedIds.length === challenge.items.length;

  const handleAdd = (id: string) => {
    if (checked) return;
    setSelectedIds((prev) => [...prev, id]);
  };

  const handleRemove = (id: string) => {
    if (checked) return;
    setSelectedIds((prev) => prev.filter((x) => x !== id));
  };

  const handleCheck = () => {
    const correct = selectedIds.every(
      (id, idx) => id === challenge.items[idx]?.id
    );
    setChecked(true);
    setIsAllCorrect(correct);
    if (correct) {
      onComplete(25);
    }
  };

  const handleReset = () => {
    setSelectedIds([]);
    setChecked(false);
    setIsAllCorrect(false);
  };

  return (
    <div className="animate-settle rounded-lg border border-[#E0E5DD] bg-white p-6 sm:p-8 dark:border-[#23302B] dark:bg-[#141E1A]">
      <div className="space-y-2 border-b border-[#EBEEE9] pb-4 dark:border-[#23302B]">
        <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
          Order reconstruction
        </p>
        <h3 className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
          {challenge.title}
        </h3>
        <p className="text-sm text-[#526058] dark:text-[#A4B3AC]">
          {challenge.instruction}
        </p>
      </div>

      {/* Answer Slots */}
      <div className="mt-6 space-y-2.5">
        <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
          Your sequence ({selectedIds.length}/{challenge.items.length})
        </p>

        <div className="space-y-2">
          {challenge.items.map((_, idx) => {
            const id = selectedIds[idx];
            const item = id ? itemById.get(id) : null;
            const slotCorrect = checked && id === challenge.items[idx].id;
            const slotWrong = checked && id !== challenge.items[idx].id;

            return (
              <div
                key={`slot-${idx}`}
                className={`flex min-h-[56px] items-center justify-between gap-4 rounded-md border px-4 py-2.5 transition-colors ${
                  !item
                    ? 'border-dashed border-[#D3DBD1] bg-[#F8FAF7] dark:border-[#26352F] dark:bg-[#121A17]'
                    : slotCorrect
                      ? 'border-[#14533C] bg-[#14533C]/8 dark:border-[#4EA882] dark:bg-[#4EA882]/12'
                      : slotWrong
                        ? 'border-[#B42318] bg-[#B42318]/8 dark:border-[#F0786E] dark:bg-[#F0786E]/12'
                        : 'border-[#CBD3CA] bg-white dark:border-[#2D3D36] dark:bg-[#18231E]'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="text-xs font-medium text-[#526058] tabular-nums dark:text-[#98A8A0]">
                    {idx + 1}.
                  </span>
                  {item ? (
                    <button
                      type="button"
                      disabled={checked}
                      onClick={() => handleRemove(item.id)}
                      className="flex min-w-0 flex-1 cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-left disabled:cursor-default"
                    >
                      <span className="text-sm font-medium text-[#18221D] dark:text-[#EDF2EE]">
                        {item.english}
                      </span>
                      <span
                        dir="rtl"
                        className="font-arabic text-lg text-[#14533C] dark:text-[#7CD0AB]"
                      >
                        {formatArabic(item.arabic)}
                      </span>
                    </button>
                  ) : (
                    <span className="text-xs text-[#7D8C84] dark:text-[#6D7D75]">
                      Select a phrase below to place here
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Shuffled Phrase Bank */}
      {remainingItems.length > 0 && (
        <div className="mt-7 space-y-2.5">
          <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
            Available phrases
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {remainingItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleAdd(item.id)}
                className="flex min-h-[60px] cursor-pointer flex-col items-start justify-center gap-0.5 rounded-md border border-[#D5DDD3] bg-[#F8FAF7] px-4 py-2.5 text-left transition-colors duration-150 hover:border-[#14533C] hover:bg-[#EFF4F0] dark:border-[#283831] dark:bg-[#17221D] dark:hover:border-[#4EA882] dark:hover:bg-[#1D2B25]"
              >
                <span
                  dir="rtl"
                  className="font-arabic w-full text-right text-lg text-[#18221D] dark:text-[#EDF2EE]"
                >
                  {formatArabic(item.arabic)}
                </span>
                <span className="text-xs text-[#526058] dark:text-[#A4B3AC]">
                  {item.english}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Footer Feedback / Actions */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#EBEEE9] pt-5 dark:border-[#23302B]">
        <div className="flex items-start gap-2.5">
          {checked && isAllCorrect && (
            <>
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#14533C] dark:text-[#5DC296]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                  Exact order verified (+25 XP)
                </p>
                <p className="text-xs text-[#526058] dark:text-[#A4B3AC]">
                  Passage scheduled for spaced review.
                </p>
              </div>
            </>
          )}
          {checked && !isAllCorrect && (
            <>
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#B42318] dark:text-[#F0786E]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                  Some items are out of order
                </p>
                <p className="text-xs text-[#526058] dark:text-[#A4B3AC]">
                  Highlighted rows need adjustment. Try resetting and rebuilding from memory.
                </p>
              </div>
            </>
          )}
          {!checked && (
            <button
              type="button"
              onClick={handleReset}
              disabled={selectedIds.length === 0}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-xs font-medium text-[#526058] hover:text-[#18221D] disabled:cursor-default disabled:opacity-40 dark:text-[#98A8A0]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear sequence</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          {!checked && (
            <button
              type="button"
              disabled={!readyToCheck}
              onClick={handleCheck}
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-md bg-[#14533C] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0F402E] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
            >
              Check order
            </button>
          )}
          {checked && !isAllCorrect && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[#CBD3CA] px-4 py-2 text-sm font-medium text-[#18221D] hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:text-[#EDF2EE]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try again</span>
            </button>
          )}
          {checked && isAllCorrect && (
            <button
              type="button"
              onClick={onAdvanceStage}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#14533C] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
            >
              <span>{hasNextStage ? 'Next passage' : 'Back to library'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
