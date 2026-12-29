import {playArabic,stopArabic} from '../arabicVoice';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Eye, EyeOff, RotateCcw, Square, Volume2 } from 'lucide-react';
import { StageSection, StudentProgress } from '../types';
import { removeTashkeel } from '../utils/progress';

type HideStyle = 'blank' | 'first-letter';

type ReviewedRecording = { src: string; narrator: string; kind: 'human' | 'synthetic'; reviewedBy: string };
// Add a recording only after its exact passage, pronunciation and distribution rights have been checked.
// Serve permanent audio files from /audio/ or an authorized HTTPS storage URL, never expiring preview links.
const REVIEWED_RECORDINGS: Partial<Record<string, ReviewedRecording>> = {};

function preference(key: string) {
  try { return localStorage.getItem('rusukh-tts-'+key) || ''; } catch { return ''; }
}
function remember(key: string, value: string) {
  try { localStorage.setItem('rusukh-tts-'+key, value); } catch { /* session only */ }
}

function rankArabicVoice(voice: SpeechSynthesisVoice) {
  const name = voice.name.toLowerCase();
  return (/neural|natural|enhanced|premium|online/.test(name) ? 8 : 0)
    + (voice.lang.toLowerCase() === 'ar-sa' ? 3 : 0)
    + (voice.localService ? 0 : 1);
}

interface StudyStageProps {
  stage: StageSection;
  showTashkeel: boolean;
  showTransliteration: boolean;
  showTranslation: boolean;
  arabicFontScale: StudentProgress['preferences']['arabicFontScale'];
  alreadyStudied: boolean;
  onTogglePref: (key: 'showTashkeel' | 'showTransliteration' | 'showTranslation') => void;
  onChangeFontScale: (scale: StudentProgress['preferences']['arabicFontScale']) => void;
  onMarkStudied: () => void;
  onContinueToCloze: () => void;
}

/** Deterministic word-hide selection so slider changes predictably */
function shouldHideWord(index: number, hidePct: number, total: number): boolean {
  if (hidePct === 0) return false;
  if (hidePct === 100) return true;
  if (total === 0) return false;
  const hash = (index * 37 + 13) % 100;
  return hash < hidePct;
}

/** Returns the first base Arabic letter of a word with an ellipsis cue */
function toFirstLetterCue(word: string): string {
  const plain = removeTashkeel(word).replace(/[«»﴿﴾*،؛:.؟!"'()]/g, '');
  if (!plain) return word;
  return `${plain.slice(0, 1)}…`;
}

const FONT_SCALE_CLASS: Record<StudentProgress['preferences']['arabicFontScale'], string> = {
  sm: 'text-xl leading-[2.2] sm:text-2xl sm:leading-[2.25]',
  md: 'text-2xl leading-[2.3] sm:text-3xl sm:leading-[2.35]',
  lg: 'text-3xl leading-[2.35] sm:text-4xl sm:leading-[2.4]',
};

export function StudyStage({
  stage,
  showTashkeel,
  showTransliteration,
  showTranslation,
  arabicFontScale,
  alreadyStudied,
  onTogglePref,
  onChangeFontScale,
  onMarkStudied,
  onContinueToCloze,
}: StudyStageProps) {
  const [hidePct, setHidePct] = useState(0);
  const [hideStyle, setHideStyle] = useState<HideStyle>('blank');
  const [peekedIndices, setPeekedIndices] = useState<Set<number>>(new Set());
  const [neural,setNeural]=useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState<0.85 | 1>(()=>preference('speed')==='1'?1:0.85);
  const [speechNote, setSpeechNote] = useState<string | null>(null);
  const [arabicVoices, setArabicVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceURI, setVoiceURI] = useState('');
  const [repeat, setRepeat] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const repeatRef = useRef(false);
  const recording = REVIEWED_RECORDINGS[stage.id];

  useEffect(() => {
    repeatRef.current = repeat;
  }, [repeat]);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const refresh = () => {
      const voices = window.speechSynthesis.getVoices()
        .filter(v => v.lang.toLowerCase().startsWith('ar'))
        .sort((a, b) => rankArabicVoice(b) - rankArabicVoice(a));
      setArabicVoices(voices);
      const saved = preference('voice');
      setVoiceURI(previous => voices.some(v=>v.voiceURI===saved) ? saved : voices.some(v => v.voiceURI === previous) ? previous : voices[0]?.voiceURI ?? '');
    };
    refresh();
    window.speechSynthesis.addEventListener('voiceschanged', refresh);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', refresh);
  }, []);
  
  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speechRate;
  }, [speechRate, stage.id]);

  useEffect(() => {
    setNeural(false);
    setHidePct(0);
    setPeekedIndices(new Set());
    setSpeechNote(null);
    setIsSpeaking(false);
    setRepeat(false);
    utteranceRef.current = null;
    return () => {
      stopArabic();
      utteranceRef.current = null;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [stage.id]);

  const arabicLines = useMemo(() => {
    const text = showTashkeel ? stage.arabicText : removeTashkeel(stage.arabicText);
    return text.split(/\n+/).map(line => line.split(/\s+/).filter(Boolean));
  }, [stage.arabicText, showTashkeel]);
  const arabicWords = useMemo(() => arabicLines.flat(), [arabicLines]);

  const evidenceDisplay = useMemo(() => {
    if (!stage.evidenceArabic) return '';
    return showTashkeel ? stage.evidenceArabic : removeTashkeel(stage.evidenceArabic);
  }, [stage.evidenceArabic, showTashkeel]);

  const togglePeek = (idx: number) => {
    setPeekedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const handleListen = () => {
    if (recording) {
      const audio = audioRef.current;
      if (!audio) return;
      if (!audio.paused) { audio.pause(); return; }
      audio.play().catch(() => setSpeechNote('Recording could not be played. Please try again.'));
      return;
    }
    if (!('speechSynthesis' in window)) {
      setSpeechNote('Arabic device reading is unavailable in this browser.');
      return;
    }
    const synth = window.speechSynthesis;
    if (isSpeaking) {
      utteranceRef.current = null;
      synth.cancel();
      setIsSpeaking(false);
      return;
    }
    const available = synth.getVoices().filter(v => v.lang.toLowerCase().startsWith('ar'))
      .sort((a,b) => rankArabicVoice(b) - rankArabicVoice(a));
    const voice = available.find(v => v.voiceURI === voiceURI) ?? available[0];
    if (!voice) {
      setSpeechNote('No Arabic voice is installed. Add an Arabic text-to-speech voice in your device settings, or wait for reviewed recordings.');
      return;
    }
    utteranceRef.current = null;
    synth.cancel();
    setSpeechNote(null);
    const parts = stage.arabicText.replace(/۞/g, '، ').split(/(?<=[،؛؟.!])\s+|\n+/)
      .flatMap(line => line.trim().split(/\s+/).reduce<string[]>((chunks,word)=>{
        if (!chunks.length || chunks[chunks.length-1].length+word.length>170) chunks.push(word);
        else chunks[chunks.length-1]+=' '+word;
        return chunks;
      },[])).filter(Boolean);
    if (!parts.length) return;
    const start = (index=0) => {
      const utterance = new SpeechSynthesisUtterance(parts[index]);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = speechRate;
      utteranceRef.current = utterance;
      utterance.onend = () => {
        if (utteranceRef.current !== utterance) return;
        if (index+1<parts.length) start(index+1);
        else if (repeatRef.current) start();
        else { utteranceRef.current = null; setIsSpeaking(false); }
      };
      utterance.onerror = () => {
        if (utteranceRef.current !== utterance) return;
        utteranceRef.current = null;
        setIsSpeaking(false);
        setSpeechNote('Device reading stopped. Try another installed Arabic voice.');
      };
      setIsSpeaking(true);
      synth.speak(utterance);
    };
    start();
  };

  const hiddenCount = arabicWords.filter(
    (word, idx) => word !== '۞' && shouldHideWord(idx, hidePct, arabicWords.length) && !peekedIndices.has(idx)
  ).length;

  return (
    <div className="animate-settle space-y-8">
      {/* Interactive Text Canvas */}
      <div className="reading-surface rounded-lg border border-[#E0E5DD] bg-white p-4 sm:p-8 dark:border-[#23302B] dark:bg-[#141E1A]">
        {/* Toolbar row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EBEEE9] pb-4 dark:border-[#23302B]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onTogglePref('showTashkeel')}
              className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                showTashkeel
                  ? 'bg-[#14533C] text-white dark:bg-[#2B7A5B]'
                  : 'bg-[#F0F3EE] text-[#38463F] hover:bg-[#E4E9E2] dark:bg-[#1E2B25] dark:text-[#C5D1CA]'
              }`}
            >
              Tashkeel {showTashkeel ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={() => onTogglePref('showTransliteration')}
              className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                showTransliteration
                  ? 'bg-[#14533C] text-white dark:bg-[#2B7A5B]'
                  : 'bg-[#F0F3EE] text-[#38463F] hover:bg-[#E4E9E2] dark:bg-[#1E2B25] dark:text-[#C5D1CA]'
              }`}
            >
              Transliteration
            </button>
            <button
              type="button"
              onClick={() => onTogglePref('showTranslation')}
              className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                showTranslation
                  ? 'bg-[#14533C] text-white dark:bg-[#2B7A5B]'
                  : 'bg-[#F0F3EE] text-[#38463F] hover:bg-[#E4E9E2] dark:bg-[#1E2B25] dark:text-[#C5D1CA]'
              }`}
            >
              Translation
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Arabic font size selector */}
            <div
              className="inline-flex items-center rounded-md bg-[#F0F3EE] p-0.5 dark:bg-[#1E2B25]"
              aria-label="Arabic text size"
            >
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChangeFontScale(sz)}
                  className={`min-h-[32px] min-w-[30px] cursor-pointer rounded px-2 text-xs font-medium transition-colors ${
                    arabicFontScale === sz
                      ? 'bg-white text-[#18221D] shadow-xs dark:bg-[#2C3F37] dark:text-[#EDF2EE]'
                      : 'text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0]'
                  }`}
                >
                  {sz === 'sm' ? 'A−' : sz === 'md' ? 'A' : 'A+'}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={neural || (isSpeaking && !recording)} onClick={() => {const speed = speechRate===1?0.85:1; remember('speed',String(speed)); setSpeechRate(speed)}}
              className="min-h-[36px] cursor-pointer rounded-md bg-[#F0F3EE] px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-[#38463F] tabular-nums hover:bg-[#E4E9E2] dark:bg-[#1E2B25] dark:text-[#C5D1CA]"
              title="Toggle reading speed"
            >
              {speechRate}×
            </button>
            <button
              type="button"
              disabled={neural} onClick={handleListen}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md border border-[#CBD3CA] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[#18221D] transition-colors hover:bg-[#F0F3EE] dark:border-[#2E3E37] dark:text-[#EDF2EE] dark:hover:bg-[#1E2B25]"
            >
              {isSpeaking ? (
                <>
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{recording ? 'Pause' : 'Stop'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{recording ? 'Listen' : 'Device voice'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#526058] dark:text-[#98A8A0]">
          {recording ? (
            <><audio key={stage.id} ref={audioRef} src={recording.src} controls preload="none" loop={repeat}
              onPlay={() => setIsSpeaking(true)} onPause={() => setIsSpeaking(false)} onEnded={() => setIsSpeaking(false)}
              onError={() => setSpeechNote('The reviewed recording could not be loaded.')}
              className="w-full max-w-md" aria-label="Reviewed Arabic passage recording"/>
              <span>{recording.narrator} · {recording.kind === 'human' ? 'Human recording' : 'Synthetic narration'} · Reviewed by {recording.reviewedBy}</span></>
          ) : (
            <><span><button type="button" className="inline-flex items-center gap-2 rounded-lg bg-[#205541] px-4 py-3 font-semibold text-white disabled:opacity-50" disabled={isSpeaking} onClick={()=>{
                if(neural){stopArabic();setNeural(false);setSpeechNote(null);return}
                setNeural(true);
                void playArabic(stage.arabicText,speechRate,()=>repeatRef.current,setSpeechNote,()=>setNeural(false));
              }}>{neural?<Square size={15}/>:<Volume2 size={15}/>}{neural?'Stop narration':'Listen in Arabic'}</button></span>
              <span className="max-w-md">Kareem · Neural voice · First use downloads about 60 MB. Synthetic pronunciation awaits review. <a href="/voice/NOTICE.md" className="underline" target="_blank" rel="noreferrer">Voice credits</a></span>
              {arabicVoices.length > 1 && <label className="flex items-center gap-2">Arabic voice
                <select value={voiceURI} disabled={isSpeaking} aria-label="Arabic voice" onChange={e => {remember('voice',e.target.value); setVoiceURI(e.target.value)}}
                  className="max-w-[230px] rounded border border-[#CBD3CA] bg-transparent p-1 dark:border-[#2E3E37]">
                  {arabicVoices.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}
                </select></label>}
              <span>Reviewed recordings are being prepared.</span></>
          )}
          <label className="flex cursor-pointer items-center gap-1.5"><input type="checkbox" checked={repeat} onChange={e => setRepeat(e.target.checked)}/> Repeat passage</label>
        </div>
        {stage.id.startsWith('tuhfa-') && <p className="mt-2 text-xs text-[#526058] dark:text-[#98A8A0]">Learn Tajwid pronunciation with a qualified teacher. Synthetic reading is not Qur’an recitation.</p>}
        {speechNote && (
          <p role="status" className="mt-3 text-xs text-[#526058] dark:text-[#98A8A0]">{speechNote}</p>
        )}

        {/* Primary Arabic Passage */}
        <div
          dir="rtl"
          className={`arabic-reading font-arabic mt-7 text-right text-[#18221D] dark:text-[#F0F4F1] ${FONT_SCALE_CLASS[arabicFontScale]}`}
        >
          {arabicLines.map((line, lineIdx) => (
            <div key={lineIdx} className={arabicLines.length > 1 ? 'mb-3 last:mb-0' : undefined}>
          {line.map((word, wordIdx) => {
            const idx = arabicLines.slice(0, lineIdx).reduce((n, words) => n + words.length, 0) + wordIdx;
            if (word === '۞') return <span key={idx} aria-hidden="true" className="inline-block px-2 text-[#997332]">۞</span>;
            const isMasked =
              shouldHideWord(idx, hidePct, arabicWords.length) && !peekedIndices.has(idx);
            const wasPeeked =
              shouldHideWord(idx, hidePct, arabicWords.length) && peekedIndices.has(idx);

            if (hidePct === 0) {
              return (
                <span key={`${idx}-${word}`} className="inline-block pl-2">
                  {word}
                </span>
              );
            }

            return (
              <button
                key={`${idx}-${word}`}
                type="button"
                onClick={() => togglePeek(idx)}
                aria-label={isMasked ? 'Reveal hidden word' : 'Hide word again'}
                className={`ml-2 inline-block cursor-pointer rounded px-1.5 transition-colors duration-150 ${
                  isMasked
                    ? hideStyle === 'first-letter'
                      ? 'bg-[#E6ECE5] text-[#4A5E52] hover:bg-[#D7E2D6] dark:bg-[#23322C] dark:text-[#A4B9AC] dark:hover:bg-[#2D4139]'
                      : 'bg-[#E6ECE5] text-transparent select-none hover:bg-[#D7E2D6] dark:bg-[#23322C] dark:hover:bg-[#2D4139]'
                    : wasPeeked
                      ? 'bg-[#8F6520]/10 text-[#18221D] dark:bg-[#D4A857]/15 dark:text-[#F0F4F1]'
                      : 'text-[#18221D] dark:text-[#F0F4F1]'
                }`}
              >
                {isMasked && hideStyle === 'first-letter' ? toFirstLetterCue(word) : word}
              </button>
            );
          })}
            </div>
          ))}
        </div>

        {/* Progressive Word Hide Slider (Ikhfa') + First-letter cue option */}
        <div className="mt-8 space-y-3 rounded-md bg-[#F4F6F2] p-4 dark:bg-[#192420]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs font-medium text-[#38463F] dark:text-[#C5D1CA]">
              {hidePct > 0 ? (
                <EyeOff className="h-4 w-4 text-[#14533C] dark:text-[#66BA95]" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4 text-[#526058] dark:text-[#98A8A0]" aria-hidden="true" />
              )}
              <span>
                Word hide: <span className="tabular-nums">{hidePct}%</span>
              </span>
              {hidePct > 0 && (
                <span className="text-[#526058] tabular-nums dark:text-[#98A8A0]">
                  ({hiddenCount} hidden · click any cue to peek)
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                step={25}
                value={hidePct}
                aria-label="Percentage of Arabic words to hide for recitation practice"
                onChange={(e) => {
                  setHidePct(Number(e.target.value));
                  setPeekedIndices(new Set());
                }}
                className="study-slider w-40"
              />
              {hidePct > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setHidePct(0);
                    setPeekedIndices(new Set());
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0] dark:hover:text-[#EDF2EE]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {hidePct > 0 && (
            <div className="flex items-center gap-2 border-t border-[#E2E7DF] pt-3 dark:border-[#25352E]">
              <span className="text-xs text-[#526058] dark:text-[#98A8A0]">Cue style:</span>
              <button
                type="button"
                onClick={() => setHideStyle('blank')}
                className={`min-h-[30px] cursor-pointer rounded px-2.5 text-xs font-medium transition-colors ${
                  hideStyle === 'blank'
                    ? 'bg-white text-[#18221D] shadow-xs dark:bg-[#283B33] dark:text-[#EDF2EE]'
                    : 'text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0]'
                }`}
              >
                Full blank
              </button>
              <button
                type="button"
                onClick={() => setHideStyle('first-letter')}
                className={`min-h-[30px] cursor-pointer rounded px-2.5 text-xs font-medium transition-colors ${
                  hideStyle === 'first-letter'
                    ? 'bg-white text-[#18221D] shadow-xs dark:bg-[#283B33] dark:text-[#EDF2EE]'
                    : 'text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0]'
                }`}
              >
                First letter
              </button>
            </div>
          )}
        </div>

        {/* Transliteration & English */}
        {(showTransliteration || showTranslation) && (
          <div className="mt-6 space-y-4 border-t border-[#EBEEE9] pt-6 dark:border-[#23302B]">
            {showTransliteration && (
              <p className="whitespace-pre-line text-sm leading-relaxed text-[#526058] italic dark:text-[#A4B3AC]">
                {stage.transliteration}
              </p>
            )}
            {showTranslation && (
              <p className="whitespace-pre-line text-[15px] leading-relaxed text-[#2C3932] dark:text-[#D9E2DC]">
                {stage.englishTranslation}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Supporting Dalil / Evidence Panel */}
      {stage.evidenceRef && (
        <div className="rounded-lg border border-[#E0E5DD] bg-[#F2F5F0] p-6 dark:border-[#23302B] dark:bg-[#121B17]">
          <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
            Supporting evidence <span aria-hidden="true">·</span> {stage.evidenceRef}
          </p>
          {stage.evidenceArabic && (
            <p
              dir="rtl"
              className="font-arabic mt-3 text-right text-xl leading-[2.1] text-[#18221D] sm:text-2xl dark:text-[#EDF2EE]"
            >
              {evidenceDisplay}
            </p>
          )}
          {stage.evidenceTranslation && (
            <p className="mt-2 text-sm leading-relaxed text-[#42514A] dark:text-[#B4C2BA]">
              {stage.evidenceTranslation}
            </p>
          )}
        </div>
      )}

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E0E5DD] pt-6 dark:border-[#23302B]">
        <button
          type="button"
          onClick={onMarkStudied}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${
            alreadyStudied
              ? 'border-[#14533C]/30 bg-[#14533C]/8 text-[#14533C] dark:border-[#4EA882]/40 dark:bg-[#4EA882]/10 dark:text-[#7CD0AB]'
              : 'border-[#CBD3CA] bg-white text-[#18221D] hover:bg-[#F0F3EE] dark:border-[#2C3C35] dark:bg-[#141E1A] dark:text-[#EDF2EE]'
          }`}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>{alreadyStudied ? 'Studied (Star earned)' : 'Mark as studied (+15 XP)'}</span>
        </button>

        <button
          type="button"
          onClick={onContinueToCloze}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-md bg-[#14533C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
        >
          Continue to fill-in-the-blank
        </button>
      </div>
    </div>
  );
}
