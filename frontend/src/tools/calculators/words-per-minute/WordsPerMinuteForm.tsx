'use client';

import {
  EXAMPLE_PRESETS,
  READING_PRESETS,
  SPEAKING_PRESETS,
  type CalculationMode,
  type FocusChannel,
  type SpeedPreset,
  type TimeUnit,
  type WordsPerMinuteFieldErrors,
  type WordsPerMinuteInput,
} from './types';
import { countWordsInText } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: WordsPerMinuteInput;
  errors: WordsPerMinuteFieldErrors;
  onChange: (next: WordsPerMinuteInput) => void;
}

export function WordsPerMinuteForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<WordsPerMinuteInput>) =>
    onChange({ ...input, ...patch });

  const pasteWords = input.pasteText.trim()
    ? countWordsInText(input.pasteText)
    : 0;

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate speaking and reading time from word count and WPM. Presets are
        illustrative—not universal norms.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
            onClick={() => onChange({ ...input, ...ex.patch })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div role="tablist" aria-label="Calculation mode" className="grid grid-cols-3 gap-2">
        {(
          [
            ['duration', 'Time from words'],
            ['speed', 'WPM from time'],
            ['wordCount', 'Words from time'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={input.mode === value}
            className={`h-11 rounded-lg border px-2 text-xs font-medium sm:text-sm ${
              input.mode === value
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-accent hover:bg-muted/20'
            }`}
            onClick={() => set({ mode: value as CalculationMode })}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="wpm-word-count">
          Number of words
        </label>
        <input
          id="wpm-word-count"
          type="number"
          min={0}
          step={1}
          className={inputClass}
          value={input.wordCount}
          disabled={input.usePasteCount}
          onChange={(e) => set({ wordCount: e.target.value, usePasteCount: false })}
        />
        {errors.wordCount ? (
          <p className="mt-1 text-xs text-destructive">{errors.wordCount}</p>
        ) : (
          <p className={hintClass}>
            Whole numbers only. Or paste text below to count automatically.
          </p>
        )}

        <label className={`${labelClass} mt-3`} htmlFor="wpm-paste">
          Paste text (optional word counter)
        </label>
        <textarea
          id="wpm-paste"
          rows={3}
          className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
          value={input.pasteText}
          onChange={(e) =>
            set({
              pasteText: e.target.value,
              usePasteCount: e.target.value.trim().length > 0,
              wordCount:
                e.target.value.trim().length > 0
                  ? String(countWordsInText(e.target.value))
                  : input.wordCount,
            })
          }
          placeholder="Paste a script or article…"
        />
        <p className={hintClass}>
          Counts whitespace-separated tokens with letters/numbers; strips edge
          punctuation; keeps internal hyphens/apostrophes. Detected:{' '}
          <strong className="text-accent">{pasteWords}</strong> words.
          {input.usePasteCount ? ' Using paste count.' : ''}
        </p>
      </div>

      {(input.mode === 'speed' || input.mode === 'wordCount') && (
        <div className={sectionClass}>
          <p className={labelClass}>Focus channel</p>
          <div className="mb-3 grid grid-cols-2 gap-2">
            {(
              [
                ['speaking', 'Speaking'],
                ['reading', 'Reading'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`h-11 rounded-lg border text-sm font-medium ${
                  input.focus === value
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-white text-accent'
                }`}
                onClick={() => set({ focus: value as FocusChannel })}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="wpm-duration">
                Duration
              </label>
              <input
                id="wpm-duration"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.durationValue}
                onChange={(e) => set({ durationValue: e.target.value })}
              />
              {errors.durationValue ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.durationValue}
                </p>
              ) : null}
            </div>
            <div>
              <p className={labelClass}>Unit</p>
              <div className="flex gap-1">
                {(
                  [
                    ['seconds', 'sec'],
                    ['minutes', 'min'],
                    ['hours', 'hr'],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className={`h-11 flex-1 rounded-lg border px-2 text-xs font-medium ${
                      input.durationUnit === value
                        ? 'border-accent bg-accent text-white'
                        : 'border-border bg-white text-accent'
                    }`}
                    onClick={() => set({ durationUnit: value as TimeUnit })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <SpeedSection
        title="Speaking"
        open={input.speakingOpen}
        onToggle={() => set({ speakingOpen: !input.speakingOpen })}
        preset={input.speakingPreset}
        customWpm={input.customSpeakingWpm}
        customError={errors.customSpeakingWpm}
        presets={SPEAKING_PRESETS}
        labels={{
          slow: 'Slow — 100 WPM',
          average: 'Average — 130 WPM',
          fast: 'Fast — 160 WPM',
          custom: 'Other — custom',
        }}
        onPreset={(speakingPreset) => set({ speakingPreset })}
        onCustom={(customSpeakingWpm) =>
          set({ customSpeakingWpm, speakingPreset: 'custom' })
        }
      />

      <SpeedSection
        title="Reading"
        open={input.readingOpen}
        onToggle={() => set({ readingOpen: !input.readingOpen })}
        preset={input.readingPreset}
        customWpm={input.customReadingWpm}
        customError={errors.customReadingWpm}
        presets={READING_PRESETS}
        labels={{
          slow: 'Slow — 170 WPM',
          average: 'Average — 200 WPM',
          fast: 'Fast — 230 WPM',
          custom: 'Other — custom',
        }}
        onPreset={(readingPreset) => set({ readingPreset })}
        onCustom={(customReadingWpm) =>
          set({ customReadingWpm, readingPreset: 'custom' })
        }
      />

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() =>
            set({ showSpeechAdvanced: !input.showSpeechAdvanced })
          }
          aria-expanded={input.showSpeechAdvanced}
        >
          Speech duration estimator (pauses)
          <span className="text-xs font-normal text-muted-foreground">
            {input.showSpeechAdvanced ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.showSpeechAdvanced ? (
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="pause-spm">
                Pause seconds per speaking minute
              </label>
              <input
                id="pause-spm"
                type="number"
                min={0}
                className={inputClass}
                value={input.pauseSecondsPerMinute}
                onChange={(e) =>
                  set({ pauseSecondsPerMinute: e.target.value })
                }
              />
              {errors.pauseSecondsPerMinute ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.pauseSecondsPerMinute}
                </p>
              ) : (
                <p className={hintClass}>User estimate only.</p>
              )}
            </div>
            <div>
              <label className={labelClass} htmlFor="fixed-extra">
                Fixed extra seconds
              </label>
              <input
                id="fixed-extra"
                type="number"
                min={0}
                className={inputClass}
                value={input.fixedExtraSeconds}
                onChange={(e) => set({ fixedExtraSeconds: e.target.value })}
              />
              {errors.fixedExtraSeconds ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.fixedExtraSeconds}
                </p>
              ) : (
                <p className={hintClass}>Intro, Q&amp;A buffer, etc.</p>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function SpeedSection({
  title,
  open,
  onToggle,
  preset,
  customWpm,
  customError,
  presets,
  labels,
  onPreset,
  onCustom,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  preset: SpeedPreset;
  customWpm: string;
  customError?: string;
  presets: Record<'slow' | 'average' | 'fast', number>;
  labels: Record<SpeedPreset, string>;
  onPreset: (p: SpeedPreset) => void;
  onCustom: (v: string) => void;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? (
        <div className="mt-3 space-y-2" role="radiogroup" aria-label={`${title} speed`}>
          {(
            [
              ['slow', labels.slow],
              ['average', labels.average],
              ['fast', labels.fast],
              ['custom', labels.custom],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm ${
                preset === value
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-white text-accent'
              }`}
            >
              <input
                type="radio"
                name={`${title}-speed`}
                checked={preset === value}
                onChange={() => onPreset(value)}
                className="h-4 w-4"
              />
              {label}
              {value !== 'custom' ? (
                <span className="ml-auto text-xs text-muted-foreground">
                  {presets[value]} WPM
                </span>
              ) : null}
            </label>
          ))}
          {preset === 'custom' ? (
            <div>
              <label className={labelClass} htmlFor={`${title}-custom-wpm`}>
                Custom {title.toLowerCase()} speed (WPM)
              </label>
              <input
                id={`${title}-custom-wpm`}
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={customWpm}
                onChange={(e) => onCustom(e.target.value)}
              />
              {customError ? (
                <p className="mt-1 text-xs text-destructive">{customError}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
