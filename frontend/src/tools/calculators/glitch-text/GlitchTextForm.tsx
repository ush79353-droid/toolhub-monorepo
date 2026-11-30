'use client';

import {
  EXAMPLE_PRESETS,
  GLITCH_STYLE_LABELS,
  MAX_INPUT_GRAPHEMES,
  type GlitchStyle,
  type GlitchTextFieldErrors,
  type GlitchTextInput,
} from './types';
import { segmentGraphemes } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: GlitchTextInput;
  errors: GlitchTextFieldErrors;
  onChange: (next: GlitchTextInput) => void;
  onRegenerate: () => void;
}

export function GlitchTextForm({
  input,
  errors,
  onChange,
  onRegenerate,
}: Props) {
  const set = (patch: Partial<GlitchTextInput>) =>
    onChange({ ...input, ...patch });
  const graphemeCount = segmentGraphemes(input.text).length;
  const customDirs = input.style === 'custom';

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Adds Unicode combining marks to letters (Zalgo-style)—copyable text, not
        a CSS glitch filter. Extreme settings can be hard to read.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
            onClick={() => set({ text: ex.text })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="glitch-text-input">
          Enter your text
        </label>
        <textarea
          id="glitch-text-input"
          rows={5}
          className={inputClass}
          placeholder="Type or paste your text here..."
          value={input.text}
          onChange={(e) => set({ text: e.target.value })}
          spellCheck
        />
        {errors.text ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.text}
          </p>
        ) : (
          <p className={hintClass}>
            {graphemeCount.toLocaleString()} /{' '}
            {MAX_INPUT_GRAPHEMES.toLocaleString()} graphemes. Nothing is silently
            truncated.
          </p>
        )}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="glitch-style">
          Glitch style
        </label>
        <select
          id="glitch-style"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
          value={input.style}
          onChange={(e) => set({ style: e.target.value as GlitchStyle })}
        >
          {(Object.keys(GLITCH_STYLE_LABELS) as GlitchStyle[]).map((s) => (
            <option key={s} value={s}>
              {GLITCH_STYLE_LABELS[s]}
            </option>
          ))}
        </select>
        <p className={hintClass}>
          Presets adjust direction and intensity. Custom uses the checkboxes
          below.
        </p>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="glitch-intensity">
          Distortion intensity: {input.intensity}
        </label>
        <input
          id="glitch-intensity"
          type="range"
          min={0}
          max={100}
          step={1}
          className="w-full accent-[hsl(var(--accent))]"
          value={input.intensity}
          onChange={(e) => set({ intensity: Number(e.target.value) })}
        />
        <p className={hintClass}>
          0 = original text. Higher values add more combining marks (capped per
          letter).
        </p>
      </div>

      <div className={sectionClass}>
        <p className="mb-2 text-sm font-semibold text-accent">
          Direction controls
        </p>
        {(
          [
            ['above', 'Add glitch above text', input.above],
            ['middle', 'Add glitch through text', input.middle],
            ['below', 'Add glitch below text', input.below],
          ] as const
        ).map(([key, label, checked]) => (
          <label
            key={key}
            className={`mt-2 flex items-center gap-2 text-sm text-accent ${
              customDirs ? '' : 'opacity-60'
            }`}
          >
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={checked}
              disabled={!customDirs}
              onChange={(e) => set({ [key]: e.target.checked })}
            />
            {label}
          </label>
        ))}
        {!customDirs ? (
          <p className={hintClass}>
            Direction is controlled by the selected style. Choose Custom to edit
            these manually.
          </p>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="mb-2 text-sm font-semibold text-accent">Options</p>
        {(
          [
            ['preserveSpaces', 'Preserve spaces', input.preserveSpaces],
            [
              'decoratePunctuation',
              'Decorate punctuation',
              input.decoratePunctuation,
            ],
            [
              'preserveLineBreaks',
              'Preserve line breaks',
              input.preserveLineBreaks,
            ],
          ] as const
        ).map(([key, label, checked]) => (
          <label
            key={key}
            className="mt-2 flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={checked}
              onChange={(e) => set({ [key]: e.target.checked })}
            />
            {label}
          </label>
        ))}
        <button
          type="button"
          className="mt-3 h-10 w-full rounded-lg border border-accent bg-accent text-sm font-medium text-white hover:opacity-90"
          onClick={onRegenerate}
        >
          Regenerate glitch
        </button>
        <p className={hintClass}>
          Same text and settings; new random mark choices (new seed).
        </p>
      </div>
    </div>
  );
}
