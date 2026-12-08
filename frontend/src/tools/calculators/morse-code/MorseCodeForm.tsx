'use client';

import {
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  type MorseCodeFieldErrors,
  type MorseCodeInput,
  type MorseCodeResult,
  type PlaybackSpeed,
  type TranslationMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: MorseCodeInput;
  errors: MorseCodeFieldErrors;
  result: MorseCodeResult | null;
  incomplete: boolean;
  audioStatus: string;
  audioSupported: boolean;
  onEdit: (patch: Partial<MorseCodeInput>) => void;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onCopyInput: () => void;
  onCopyResult: () => void;
  onClear: () => void;
  copied: 'input' | 'result' | null;
}

export function MorseCodeForm({
  input,
  errors,
  result,
  incomplete,
  audioStatus,
  audioSupported,
  onEdit,
  onPlay,
  onPause,
  onStop,
  onCopyInput,
  onCopyResult,
  onClear,
  copied,
}: Props) {
  const isEnglish = input.mode === 'english-to-morse';
  const canPlay =
    audioSupported &&
    result != null &&
    result.morseForAudio.length > 0 &&
    !incomplete;
  const isPlaying = audioStatus === 'playing';
  const isPaused = audioStatus === 'paused';

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Translation mode</p>
        <div
          className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"
          role="radiogroup"
          aria-label="Translation mode"
        >
          {(
            [
              ['english-to-morse', 'English → Morse'],
              ['morse-to-english', 'Morse → English'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={input.mode === value}
              className={`h-11 rounded-lg border text-sm font-medium ${
                input.mode === value
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
              onClick={() => onEdit({ mode: value as TranslationMode })}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="morse-input">
          {isEnglish ? 'Enter your message' : 'Enter Morse code'}
        </label>
        <textarea
          id="morse-input"
          rows={5}
          className={inputClass}
          placeholder={
            isEnglish
              ? 'Enter text to translate into Morse code...'
              : 'Enter Morse code using dots, dashes, and spaces...'
          }
          value={input.text}
          onChange={(e) => onEdit({ text: e.target.value })}
          spellCheck={false}
          aria-invalid={Boolean(errors.text)}
          aria-describedby={errors.text ? 'morse-input-error' : 'morse-input-hint'}
        />
        {errors.text ? (
          <p
            id="morse-input-error"
            className="mt-1 text-xs text-destructive"
            role="alert"
          >
            {errors.text}
          </p>
        ) : (
          <p id="morse-input-hint" className={hintClass}>
            {isEnglish
              ? 'Letters, digits, and supported punctuation. Words separated by spaces.'
              : 'Spaces between letters; “/” between words. Example: .... . .-.. .-.. --- / .-- --- .-. .-.. -..'}
          </p>
        )}
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            className="h-9 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/20"
            onClick={onCopyInput}
            disabled={!input.text.trim()}
          >
            {copied === 'input' ? 'Copied input' : 'Copy input'}
          </button>
          <button
            type="button"
            className="h-9 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/20"
            onClick={onClear}
          >
            Clear all changes
          </button>
        </div>
      </div>

      <div className={sectionClass} aria-live="polite">
        <p className="text-sm font-semibold text-accent">Translation result</p>
        {!result || incomplete ? (
          <div className="mt-2 rounded-lg border border-dashed border-border bg-white px-3 py-4 text-center text-sm text-muted-foreground">
            {errors.form ?? EMPTY_RESULT_MESSAGE}
          </div>
        ) : (
          <>
            <pre className="mt-2 max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-accent/30 bg-accent/5 px-3 py-3 font-mono text-sm font-semibold text-accent">
              {result.output}
            </pre>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              <Stat label="Characters / symbols" value={String(result.characterCount)} />
              <Stat label="Words" value={String(result.wordCount)} />
              <Stat
                label="Direction"
                value={isEnglish ? '→ Morse' : '→ English'}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{result.explanation}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                className="h-9 rounded-lg border border-accent bg-accent px-3 text-xs font-medium text-white"
                onClick={onCopyResult}
              >
                {copied === 'result' ? 'Copied result' : 'Copy result'}
              </button>
            </div>
          </>
        )}
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Morse audio</p>
        <label className={`${labelClass} mt-2`} htmlFor="morse-speed">
          Playback speed
        </label>
        <select
          id="morse-speed"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
          value={input.playbackSpeed}
          onChange={(e) =>
            onEdit({ playbackSpeed: e.target.value as PlaybackSpeed })
          }
        >
          <option value="slow">Slow (200 ms/unit)</option>
          <option value="normal">Normal (100 ms/unit)</option>
          <option value="fast">Fast (60 ms/unit)</option>
        </select>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className="h-10 rounded-lg border border-accent bg-accent px-3 text-xs font-medium text-white disabled:opacity-50"
            onClick={onPlay}
            disabled={!canPlay || isPlaying}
            aria-label={isPaused ? 'Resume Morse audio' : 'Play Morse audio'}
          >
            {isPaused ? 'Resume' : 'Play'}
          </button>
          <button
            type="button"
            className="h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent disabled:opacity-50"
            onClick={onPause}
            disabled={!isPlaying}
            aria-label="Pause Morse audio"
          >
            Pause
          </button>
          <button
            type="button"
            className="h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent disabled:opacity-50"
            onClick={onStop}
            disabled={!isPlaying && !isPaused}
            aria-label="Stop Morse audio"
          >
            Stop
          </button>
        </div>
        {!audioSupported ? (
          <p className="mt-2 text-xs text-destructive" role="status">
            Web Audio is unavailable in this browser. Translation still works.
          </p>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground" role="status">
            Status: {audioStatus}
            {canPlay ? '' : ' · Play needs a valid Morse sequence'}
          </p>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-white px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-accent">{value}</p>
    </div>
  );
}
