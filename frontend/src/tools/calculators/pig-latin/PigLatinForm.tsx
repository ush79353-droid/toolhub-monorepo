'use client';

import {
  EXAMPLE_PRESETS,
  MAX_INPUT_CHARS,
  type PigLatinFieldErrors,
  type PigLatinInput,
  type VowelSuffix,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: PigLatinInput;
  errors: PigLatinFieldErrors;
  onChange: (next: PigLatinInput) => void;
  onTranslate: () => void;
}

export function PigLatinForm({
  input,
  errors,
  onChange,
  onTranslate,
}: Props) {
  const set = (patch: Partial<PigLatinInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Playful English-to-Pig-Latin translator. Not the Latin language—just a
        word game with a few common conventions.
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
        <label className={labelClass} htmlFor="pig-latin-input">
          Enter English text
        </label>
        <textarea
          id="pig-latin-input"
          rows={6}
          className={`${inputClass} min-h-[8rem] resize-y`}
          placeholder="Type a word, sentence, or paragraph..."
          value={input.text}
          onChange={(e) => set({ text: e.target.value })}
          spellCheck
          aria-describedby="pig-latin-input-hint"
        />
        <p id="pig-latin-input-hint" className={hintClass}>
          {input.text.length.toLocaleString('en-US')} /{' '}
          {MAX_INPUT_CHARS.toLocaleString('en-US')} characters ·{' '}
          {(input.text.match(/[A-Za-z]+(?:['-][A-Za-z]+)*/g) || []).length}{' '}
          words
        </p>
        {errors.text ? (
          <p className="mt-2 text-xs text-destructive" role="alert">
            {errors.text}
          </p>
        ) : null}
      </div>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Translation settings
        </summary>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="pig-vowel-suffix">
              Vowel-word suffix
            </label>
            <select
              id="pig-vowel-suffix"
              className={`h-11 ${inputClass}`}
              value={input.vowelSuffix}
              onChange={(e) =>
                set({ vowelSuffix: e.target.value as VowelSuffix })
              }
            >
              <option value="way">way (default)</option>
              <option value="yay">yay</option>
              <option value="ay">ay</option>
            </select>
            <p className={hintClass}>
              Different communities use different endings for vowel-starting
              words.
            </p>
          </div>

          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.preserveCapitalization}
              onChange={(e) =>
                set({ preserveCapitalization: e.target.checked })
              }
            />
            Preserve capitalization
          </label>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.preservePunctuation}
              onChange={(e) => set({ preservePunctuation: e.target.checked })}
            />
            Preserve punctuation
          </label>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.splitHyphens}
              onChange={(e) => set({ splitHyphens: e.target.checked })}
            />
            Translate hyphenated parts separately
          </label>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.liveTranslation}
              onChange={(e) => set({ liveTranslation: e.target.checked })}
            />
            Translate while typing
          </label>

          {!input.liveTranslation ? (
            <button
              type="button"
              className="h-11 min-w-[8.5rem] rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground"
              onClick={onTranslate}
            >
              Translate
            </button>
          ) : null}
        </div>
      </details>
    </div>
  );
}
