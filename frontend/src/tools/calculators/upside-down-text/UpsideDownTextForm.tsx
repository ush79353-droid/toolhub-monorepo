'use client';

import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { countWords, segmentGraphemes } from './calculation';
import {
  EXAMPLE_PRESETS,
  MAX_INPUT_CHARS,
  type TextOrderMode,
  type UpsideDownFieldErrors,
  type UpsideDownTextInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';
const btnClass =
  'rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20';

interface Props {
  input: UpsideDownTextInput;
  errors: UpsideDownFieldErrors;
  onChange: (next: UpsideDownTextInput) => void;
}

export function UpsideDownTextForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<UpsideDownTextInput>) =>
    onChange({ ...input, ...patch });

  const codePoints = [...input.text].length;
  const graphemes = segmentGraphemes(input.text).length;
  const words = countWords(input.text);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Flips text using Unicode lookalike characters—not CSS rotation. Reversed
        mode maps then reverses each line so the string reads more naturally when
        turned upside down.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className={btnClass}
            onClick={() => set({ text: ex.text })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="upside-down-input">
          Enter your text
        </label>
        <textarea
          id="upside-down-input"
          rows={5}
          className={inputClass}
          placeholder="Type or paste text to turn upside down..."
          value={input.text}
          onChange={(e) => set({ text: e.target.value })}
          spellCheck
          dir="auto"
        />
        {errors.text ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.text}
          </p>
        ) : (
          <p className={hintClass}>
            {codePoints.toLocaleString()} code points ·{' '}
            {graphemes.toLocaleString()} graphemes · {words.toLocaleString()}{' '}
            word{words === 1 ? '' : 's'} · max {MAX_INPUT_CHARS.toLocaleString()}{' '}
            (nothing is silently truncated)
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className={btnClass}
            disabled={!input.text}
            onClick={() => void copyTextToClipboard(input.text)}
          >
            Copy original
          </button>
          <button
            type="button"
            className={btnClass}
            disabled={!input.text}
            onClick={() => set({ text: '' })}
          >
            Clear text
          </button>
        </div>
      </div>

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Text order</legend>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
            {(
              [
                ['reversed', 'Reversed (recommended)'],
                ['normal', 'Normal (mapped only)'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="inline-flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="upside-down-mode"
                  checked={input.mode === value}
                  onChange={() => set({ mode: value as TextOrderMode })}
                />
                {label}
              </label>
            ))}
          </div>
          <p className={hintClass}>
            Reversed: map characters, then reverse each line. Normal: map only,
            keep reading order.
          </p>
        </fieldset>
      </div>
    </div>
  );
}
