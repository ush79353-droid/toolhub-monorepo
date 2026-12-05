'use client';

import {
  EXAMPLE_PRESETS,
  MAX_INPUT_CHARS,
  type DigitStyle,
  type NatoPhoneticFieldErrors,
  type NatoPhoneticInput,
  type OutputCase,
  type PunctuationMode,
  type TranslationDirection,
  type UnknownTokenMode,
  type WordSeparator,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: NatoPhoneticInput;
  errors: NatoPhoneticFieldErrors;
  codePointCount: number;
  onChange: (next: NatoPhoneticInput) => void;
  onSwap: () => void;
}

export function NatoPhoneticForm({
  input,
  errors,
  codePointCount,
  onChange,
  onSwap,
}: Props) {
  const set = (patch: Partial<NatoPhoneticInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Bidirectional ICAO/NATO spelling alphabet translator. Output uses official{' '}
        <strong>Alfa</strong> and <strong>Juliett</strong>. Not affiliated with
        NATO.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
            onClick={() => set({ text: ex.text, direction: ex.direction })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Translation direction</p>
        <div
          className="mt-2 grid grid-cols-2 gap-2"
          role="radiogroup"
          aria-label="Translation direction"
        >
          {(
            [
              ['text-to-nato', 'Text → NATO'],
              ['nato-to-text', 'NATO → Text'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={input.direction === value}
              className={`h-11 rounded-lg border text-sm font-medium ${
                input.direction === value
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
              onClick={() =>
                set({ direction: value as TranslationDirection })
              }
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="mt-2 h-10 w-full rounded-lg border border-border text-sm text-accent hover:bg-muted/20"
          onClick={onSwap}
        >
          Swap direction (use output as input)
        </button>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="nato-input">
          {input.direction === 'text-to-nato'
            ? 'Enter text to translate'
            : 'Enter NATO code words'}
        </label>
        <textarea
          id="nato-input"
          rows={5}
          className={inputClass}
          placeholder={
            input.direction === 'text-to-nato'
              ? 'Enter text to translate...'
              : 'Enter NATO code words...'
          }
          value={input.text}
          onChange={(e) => set({ text: e.target.value })}
          spellCheck={false}
        />
        {errors.text ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.text}
          </p>
        ) : (
          <p className={hintClass}>
            {codePointCount.toLocaleString()} /{' '}
            {MAX_INPUT_CHARS.toLocaleString()} characters
          </p>
        )}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          aria-expanded={input.advancedOpen}
          onClick={() => set({ advancedOpen: !input.advancedOpen })}
        >
          Translation settings
          <span aria-hidden>{input.advancedOpen ? '−' : '+'}</span>
        </button>
        {input.advancedOpen ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="nato-digits">
                Digit pronunciation
              </label>
              <select
                id="nato-digits"
                className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
                value={input.digitStyle}
                onChange={(e) =>
                  set({ digitStyle: e.target.value as DigitStyle })
                }
              >
                <option value="aviation">Aviation (Wun, Tree, Niner…)</option>
                <option value="ordinary">Ordinary English</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="nato-sep">
                Word separator
              </label>
              <select
                id="nato-sep"
                className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
                value={input.wordSeparator}
                onChange={(e) =>
                  set({ wordSeparator: e.target.value as WordSeparator })
                }
              >
                <option value="slash">Slash /</option>
                <option value="newline">Newline</option>
                <option value="double-space">Double space</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="nato-punct">
                Punctuation
              </label>
              <select
                id="nato-punct"
                className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
                value={input.punctuationMode}
                onChange={(e) =>
                  set({
                    punctuationMode: e.target.value as PunctuationMode,
                  })
                }
              >
                <option value="preserve">Preserve as [.]</option>
                <option value="ignore">Ignore</option>
                <option value="warn">Preserve + warn</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="nato-unknown">
                Unknown tokens
              </label>
              <select
                id="nato-unknown"
                className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
                value={input.unknownTokenMode}
                onChange={(e) =>
                  set({
                    unknownTokenMode: e.target.value as UnknownTokenMode,
                  })
                }
              >
                <option value="strict">Strict (error)</option>
                <option value="lenient">Lenient (flag)</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="nato-case">
                Output capitalization
              </label>
              <select
                id="nato-case"
                className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
                value={input.outputCase}
                onChange={(e) =>
                  set({ outputCase: e.target.value as OutputCase })
                }
              >
                <option value="title">Title (canonical)</option>
                <option value="upper">UPPER</option>
                <option value="lower">lower</option>
              </select>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
