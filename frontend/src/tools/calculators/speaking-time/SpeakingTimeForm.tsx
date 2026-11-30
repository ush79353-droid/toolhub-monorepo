'use client';

import {
  EXAMPLE_PRESETS,
  SPEED_PRESETS,
  TARGET_PRESETS,
  type CalculatorMode,
  type SpeakingTimeFieldErrors,
  type SpeakingTimeInput,
  type SpeedPresetId,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: SpeakingTimeInput;
  errors: SpeakingTimeFieldErrors;
  wpmWarning?: string;
  onChange: (next: SpeakingTimeInput) => void;
}

export function SpeakingTimeForm({
  input,
  errors,
  wpmWarning,
  onChange,
}: Props) {
  const set = (patch: Partial<SpeakingTimeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Plan speech length from word count and WPM. Presets are illustrative
        planning aids, not universal standards. Text stays in your browser.
      </p>

      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Examples
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PRESETS.map((ex) => (
            <button
              key={ex.id}
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
              onClick={() =>
                set({
                  mode: ex.mode,
                  wordCount: ex.wordCount,
                  durationValue: ex.durationValue || input.durationValue,
                  speechText: ex.speechText,
                  speedPreset: 'standard',
                  durationUnit: 'minutes',
                })
              }
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Calculation mode"
        className="grid grid-cols-3 gap-2"
      >
        {(
          [
            ['wordsToTime', 'Words → time'],
            ['timeToWords', 'Time → words'],
            ['text', 'Paste text'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={input.mode === value}
            className={`h-11 rounded-lg border text-xs font-medium sm:text-sm ${
              input.mode === value
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-accent hover:bg-muted/20'
            }`}
            onClick={() => set({ mode: value as CalculatorMode })}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="st-speed">
          Your speech rate
        </label>
        <select
          id="st-speed"
          className={inputClass}
          value={input.speedPreset}
          onChange={(e) =>
            set({ speedPreset: e.target.value as SpeedPresetId })
          }
        >
          {SPEED_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        {input.speedPreset === 'custom' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="st-custom-wpm">
              Custom WPM
            </label>
            <input
              id="st-custom-wpm"
              type="number"
              min={1}
              className={`${inputClass} ${errors.customWpm ? 'border-rose-400' : ''}`}
              value={input.customWpm}
              onChange={(e) => set({ customWpm: e.target.value })}
            />
            {errors.customWpm ? (
              <p className="mt-1 text-xs text-rose-600" role="alert">
                {errors.customWpm}
              </p>
            ) : null}
          </div>
        ) : null}
        {wpmWarning ? (
          <p className="mt-1 text-xs text-amber-800">{wpmWarning}</p>
        ) : null}
      </div>

      {input.mode === 'wordsToTime' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="st-words">
            Number of words
          </label>
          <input
            id="st-words"
            type="number"
            min={0}
            className={`${inputClass} ${errors.wordCount ? 'border-rose-400' : ''}`}
            value={input.wordCount}
            onChange={(e) => set({ wordCount: e.target.value })}
          />
          {errors.wordCount ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.wordCount}
            </p>
          ) : null}
        </div>
      ) : null}

      {input.mode === 'timeToWords' ? (
        <div className={sectionClass}>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="st-dur">
                Speaking time
              </label>
              <input
                id="st-dur"
                type="number"
                min={0}
                className={`${inputClass} ${errors.durationValue ? 'border-rose-400' : ''}`}
                value={input.durationValue}
                onChange={(e) => set({ durationValue: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="st-unit">
                Unit
              </label>
              <select
                id="st-unit"
                className={inputClass}
                value={input.durationUnit}
                onChange={(e) =>
                  set({ durationUnit: e.target.value as TimeUnit })
                }
              >
                <option value="seconds">Seconds</option>
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
              </select>
            </div>
          </div>
          {errors.durationValue ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.durationValue}
            </p>
          ) : null}
        </div>
      ) : null}

      {input.mode === 'text' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="st-text">
            Paste or type your speech
          </label>
          <textarea
            id="st-text"
            className={`min-h-[160px] w-full rounded-lg border border-border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring ${
              errors.speechText ? 'border-rose-400' : ''
            }`}
            value={input.speechText}
            onChange={(e) => set({ speechText: e.target.value })}
            placeholder="Paste your script here…"
            spellCheck
          />
          <p className={hintClass}>
            Words are whitespace-separated tokens containing letters or numbers.
            Punctuation-only tokens are ignored. Text is not sent to a speech
            API.
          </p>
          {errors.speechText ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.speechText}
            </p>
          ) : null}
        </div>
      ) : null}

      <details
        className={sectionClass}
        open={input.showAdjustments}
        onToggle={(e) =>
          set({ showAdjustments: (e.target as HTMLDetailsElement).open })
        }
      >
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Delivery adjustments (optional)
        </summary>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="st-pause">
              Pause sec / minute
            </label>
            <input
              id="st-pause"
              type="number"
              min={0}
              className={`${inputClass} ${errors.pauseSecondsPerMinute ? 'border-rose-400' : ''}`}
              value={input.pauseSecondsPerMinute}
              onChange={(e) => set({ pauseSecondsPerMinute: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="st-fixed">
              Fixed pause (sec)
            </label>
            <input
              id="st-fixed"
              type="number"
              min={0}
              className={`${inputClass} ${errors.fixedPauseSeconds ? 'border-rose-400' : ''}`}
              value={input.fixedPauseSeconds}
              onChange={(e) => set({ fixedPauseSeconds: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="st-intro">
              Intro/closing (sec)
            </label>
            <input
              id="st-intro"
              type="number"
              min={0}
              className={`${inputClass} ${errors.introClosingSeconds ? 'border-rose-400' : ''}`}
              value={input.introClosingSeconds}
              onChange={(e) => set({ introClosingSeconds: e.target.value })}
            />
          </div>
        </div>
      </details>

      <details
        className={sectionClass}
        open={input.showPlanner}
        onToggle={(e) =>
          set({ showPlanner: (e.target as HTMLDetailsElement).open })
        }
      >
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Speech planner (optional)
        </summary>
        <div className="mt-3 space-y-3">
          <div className="flex flex-wrap gap-2">
            {TARGET_PRESETS.map((m) => (
              <button
                key={m}
                type="button"
                className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                  !input.useCustomTarget && input.targetMinutes === String(m)
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-white text-accent'
                }`}
                onClick={() =>
                  set({
                    useCustomTarget: false,
                    targetMinutes: String(m),
                  })
                }
              >
                {m} min
              </button>
            ))}
            <button
              type="button"
              className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                input.useCustomTarget
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-white text-accent'
              }`}
              onClick={() => set({ useCustomTarget: true })}
            >
              Custom
            </button>
          </div>
          {input.useCustomTarget ? (
            <div>
              <label className={labelClass} htmlFor="st-target">
                Custom target (minutes)
              </label>
              <input
                id="st-target"
                type="number"
                min={0.01}
                className={`${inputClass} ${errors.customTargetMinutes ? 'border-rose-400' : ''}`}
                value={input.customTargetMinutes}
                onChange={(e) => set({ customTargetMinutes: e.target.value })}
              />
            </div>
          ) : null}
        </div>
      </details>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
