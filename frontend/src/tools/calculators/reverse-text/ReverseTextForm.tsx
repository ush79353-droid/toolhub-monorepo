'use client';

import { MAX_INPUT_CHARS } from './calculation';
import {
  EXAMPLE_PRESETS,
  MODE_LABELS,
  type ReverseMode,
  type ReverseTextFieldErrors,
  type ReverseTextInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const checkClass = 'h-4 w-4 rounded border-border text-accent';

interface Props {
  input: ReverseTextInput;
  errors: ReverseTextFieldErrors;
  onChange: (next: ReverseTextInput) => void;
}

export function ReverseTextForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<ReverseTextInput>) =>
    onChange({ ...input, ...patch });

  const remaining = MAX_INPUT_CHARS - input.text.length;

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Reverse characters, words, lines, or sentences locally in your browser.
        Text is not sent to a conversion API.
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
              onClick={() => set({ text: ex.text, mode: ex.mode })}
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="rt-text">
          Text to Reverse
        </label>
        <textarea
          id="rt-text"
          className={`min-h-[140px] w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring ${
            errors.text ? 'border-rose-400' : ''
          }`}
          placeholder="Enter or paste your text here..."
          value={input.text}
          onChange={(e) => set({ text: e.target.value })}
          spellCheck={false}
          dir="auto"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {input.text.length.toLocaleString('en-US')} /{' '}
          {MAX_INPUT_CHARS.toLocaleString('en-US')} characters
          {remaining < 5000 ? ` · ${remaining.toLocaleString('en-US')} left` : ''}
        </p>
        {errors.text ? (
          <p className="mt-1 text-xs text-rose-600" role="alert">
            {errors.text}
          </p>
        ) : null}
      </div>

      <div>
        <p className={`${labelClass} mb-2`}>Reversal mode</p>
        <div className="grid gap-2">
          {(Object.keys(MODE_LABELS) as ReverseMode[]).map((m) => (
            <label
              key={m}
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="rt-mode"
                className={checkClass}
                checked={input.mode === m}
                onChange={() => set({ mode: m })}
              />
              {MODE_LABELS[m]}
            </label>
          ))}
        </div>
        {input.mode === 'mirror' ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Mirror-style maps a limited Latin set and reverses order. It is not
            true glyph mirroring for all Unicode characters.
          </p>
        ) : null}
      </div>

      <section className={sectionClass}>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.showPalindrome}
            onChange={(e) => set({ showPalindrome: e.target.checked })}
          />
          Palindrome checker
        </label>
        {input.showPalindrome ? (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {(
              [
                ['ignoreCase', 'Ignore letter case', input.ignoreCase],
                ['ignoreSpaces', 'Ignore spaces', input.ignoreSpaces],
                [
                  'ignorePunctuation',
                  'Ignore punctuation',
                  input.ignorePunctuation,
                ],
                [
                  'normalizeUnicode',
                  'Normalize Unicode (NFC)',
                  input.normalizeUnicode,
                ],
              ] as const
            ).map(([key, lab, val]) => (
              <label
                key={key}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="checkbox"
                  className={checkClass}
                  checked={val}
                  onChange={(e) => set({ [key]: e.target.checked })}
                />
                {lab}
              </label>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}
