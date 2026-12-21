import { useEffect, useState } from 'react';
import { Award, Check, Copy, Lock, X } from 'lucide-react';
import { StreakMilestone } from '../types';

interface StreakMilestoneModalProps {
  milestone: StreakMilestone | null;
  unlocked: boolean;
  currentStreakDays: number;
  bestStreakDays: number;
  isNewUnlock: boolean;
  onClose: () => void;
}

export function StreakMilestoneModal({
  milestone,
  unlocked,
  currentStreakDays,
  bestStreakDays,
  isNewUnlock,
  onClose,
}: StreakMilestoneModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [milestone?.days]);

  useEffect(() => {
    if (!milestone) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [milestone, onClose]);

  if (!milestone) return null;

  const remaining = Math.max(0, milestone.days - bestStreakDays);

  const handleCopyShare = async () => {
    const text = `Al-Mutun Milestone — ${milestone.days}-day streak: ${milestone.title} (${milestone.arabicTitle}). ${milestone.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1410]/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="milestone-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-settle relative w-full max-w-md overflow-hidden rounded-xl border border-[#DCE2DA] bg-white shadow-xl dark:border-[#26352F] dark:bg-[#131C18]"
      >
        {/* Top subtle geometric header strip */}
        <div
          className={`relative flex flex-col items-center px-6 pt-8 pb-6 text-center ${
            unlocked
              ? 'bg-[#123D2D] text-[#F7F4EC] dark:bg-[#163F30]'
              : 'bg-[#EEF1EC] text-[#18221D] dark:bg-[#1A2520] dark:text-[#EDF2EE]'
          }`}
        >
          {/* Subtle 8-point geometric star crest backdrop */}
          <svg
            className={`pointer-events-none absolute inset-0 h-full w-full ${
              unlocked ? 'opacity-15' : 'opacity-[0.06]'
            }`}
            viewBox="0 0 400 200"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="milestone-star-pattern"
                width="64"
                height="64"
                patternUnits="userSpaceOnUse"
              >
                <rect
                  x="16"
                  y="16"
                  width="32"
                  height="32"
                  fill="none"
                  stroke={unlocked ? '#DFC285' : '#526058'}
                  strokeWidth="1"
                />
                <rect
                  x="16"
                  y="16"
                  width="32"
                  height="32"
                  transform="rotate(45 32 32)"
                  fill="none"
                  stroke={unlocked ? '#DFC285' : '#526058'}
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="400" height="200" fill="url(#milestone-star-pattern)" />
          </svg>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close milestone dialog"
            className={`absolute top-3 right-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md transition-colors ${
              unlocked
                ? 'text-[#E7E1D1] hover:bg-white/10'
                : 'text-[#526058] hover:bg-black/5 dark:text-[#A4B3AC] dark:hover:bg-white/5'
            }`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Emblem */}
          <div
            className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full border ${
              unlocked
                ? 'border-[#DFC285]/50 bg-[#0D2E22] text-[#DFC285]'
                : 'border-[#CBD3CA] bg-white text-[#526058] dark:border-[#2C3C35] dark:bg-[#131C18] dark:text-[#98A8A0]'
            }`}
          >
            {unlocked ? (
              <Award className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Lock className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
            )}
          </div>

          <p
            className={`relative z-10 mt-4 text-xs font-medium tabular-nums ${
              unlocked ? 'text-[#DFC285]' : 'text-[#526058] dark:text-[#98A8A0]'
            }`}
          >
            {unlocked
              ? isNewUnlock
                ? `Milestone reached · ${milestone.days}-day streak`
                : `Unlocked · ${milestone.days}-day streak`
              : `Locked milestone · ${milestone.days} consecutive days`}
          </p>

          <h2
            id="milestone-modal-title"
            className="font-display relative z-10 mt-1.5 text-2xl font-semibold tracking-tight"
          >
            {milestone.title}
          </h2>

          <p
            dir="rtl"
            className={`font-arabic relative z-10 mt-1 text-xl ${
              unlocked ? 'text-[#F3EFE4]' : 'text-[#14533C] dark:text-[#66BA95]'
            }`}
          >
            {milestone.arabicTitle}
          </p>
        </div>

        {/* Body */}
        <div className="space-y-5 px-6 py-6 text-center">
          <p className="text-sm leading-relaxed text-[#38463F] dark:text-[#C5D1CA]">
            {milestone.message}
          </p>

          <p className="border-y border-[#EBEEE9] py-3 text-xs leading-relaxed text-[#526058] italic dark:border-[#23302B] dark:text-[#98A8A0]">
            {milestone.verseOrNote}
          </p>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-xs text-[#526058] dark:text-[#98A8A0]">Current streak</p>
              <p className="font-display mt-0.5 text-xl font-semibold text-[#18221D] tabular-nums dark:text-[#EDF2EE]">
                {currentStreakDays} {currentStreakDays === 1 ? 'day' : 'days'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#526058] dark:text-[#98A8A0]">Best streak</p>
              <p className="font-display mt-0.5 text-xl font-semibold text-[#18221D] tabular-nums dark:text-[#EDF2EE]">
                {bestStreakDays} {bestStreakDays === 1 ? 'day' : 'days'}
              </p>
            </div>
          </div>

          {!unlocked && (
            <p className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
              {remaining} {remaining === 1 ? 'more day' : 'more days'} of consistent study to unlock.
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {unlocked && (
              <button
                type="button"
                onClick={handleCopyShare}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md border border-[#CBD3CA] px-4 py-2 text-sm font-medium text-[#18221D] transition-colors hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:text-[#EDF2EE] dark:hover:bg-[#1E2B25]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#14533C] dark:text-[#5DC296]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy summary</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-md bg-[#14533C] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
            >
              {unlocked && isNewUnlock ? 'Continue studying' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
