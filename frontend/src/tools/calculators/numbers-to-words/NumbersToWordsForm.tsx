'use client';

import type { ReactNode } from 'react';
import {
  CASE_LABELS,
  CURRENCIES,
  DECIMAL_MODE_LABELS,
  ENGLISH_LABELS,
  EXAMPLE_INPUTS,
  MODE_LABELS,
  NUMBERING_LABELS,
  type CheckMinorStyle,
  type ConversionMode,
  type CurrencyCode,
  type DecimalMode,
  type EnglishVariant,
  type LetterCase,
  type NumberingSystem,
  type NumbersToWordsFieldErrors,
  type NumbersToWordsInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const checkClass = 'h-4 w-4 rounded border-border text-accent';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

interface Props {
  input: NumbersToWordsInput;
  errors: NumbersToWordsFieldErrors;
  onChange: (next: NumbersToWordsInput) => void;
}

export function NumbersToWordsForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<NumbersToWordsInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Convert numbers into English words instantly—including large integers,
        decimals, and check-writing amounts.
      </p>

      <div>
        <label className={labelClass} htmlFor="ntw-raw">
          Convert this number
        </label>
        <FieldShell error={errors.raw}>
          <input
            id="ntw-raw"
            className={inputClass}
            inputMode="decimal"
            placeholder="Enter a number, e.g., 1234567.89"
            value={input.raw}
            onChange={(e) => set({ raw: e.target.value })}
            autoComplete="off"
            spellCheck={false}
          />
        </FieldShell>
        {errors.raw ? (
          <p className="mt-1 text-xs text-rose-600" role="alert">
            {errors.raw}
          </p>
        ) : null}
        {errors.form ? (
          <p className="mt-1 text-xs text-rose-600" role="alert">
            {errors.form}
          </p>
        ) : null}
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Examples
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_INPUTS.map((ex) => (
            <button
              key={ex}
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs tabular-nums text-accent hover:bg-muted/20"
              onClick={() => set({ raw: ex })}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className={`${labelClass} mb-2`}>To</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {(Object.keys(MODE_LABELS) as ConversionMode[]).map((m) => (
            <label
              key={m}
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="ntw-mode"
                className={checkClass}
                checked={input.mode === m}
                onChange={() => set({ mode: m })}
              />
              {MODE_LABELS[m]}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className={`${labelClass} mb-2`}>Letter case</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {(Object.keys(CASE_LABELS) as LetterCase[]).map((c) => (
            <label
              key={c}
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="ntw-case"
                className={checkClass}
                checked={input.letterCase === c}
                onChange={() => set({ letterCase: c })}
              />
              {CASE_LABELS[c]}
            </label>
          ))}
        </div>
      </div>

      <section className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          onClick={() => set({ showAdvanced: !input.showAdvanced })}
          aria-expanded={input.showAdvanced}
        >
          Advanced formatting
          <span className="text-xs font-normal text-muted-foreground">
            {input.showAdvanced ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.showAdvanced ? (
          <div className="mt-3 space-y-3">
            <div>
              <p className={`${labelClass} mb-2`}>English variant</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {(Object.keys(ENGLISH_LABELS) as EnglishVariant[]).map((e) => (
                  <label
                    key={e}
                    className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
                  >
                    <input
                      type="radio"
                      name="ntw-en"
                      className={checkClass}
                      checked={input.english === e}
                      onChange={() => set({ english: e })}
                    />
                    {ENGLISH_LABELS[e]}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className={`${labelClass} mb-2`}>Numbering system</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {(Object.keys(NUMBERING_LABELS) as NumberingSystem[]).map(
                  (n) => (
                    <label
                      key={n}
                      className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
                    >
                      <input
                        type="radio"
                        name="ntw-num"
                        className={checkClass}
                        checked={input.numbering === n}
                        onChange={() => set({ numbering: n })}
                      />
                      {NUMBERING_LABELS[n]}
                    </label>
                  )
                )}
              </div>
            </div>
            {input.mode === 'words' ? (
              <div>
                <p className={`${labelClass} mb-2`}>Decimal reading</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {(Object.keys(DECIMAL_MODE_LABELS) as DecimalMode[]).map(
                    (d) => (
                      <label
                        key={d}
                        className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
                      >
                        <input
                          type="radio"
                          name="ntw-dec"
                          className={checkClass}
                          checked={input.decimalMode === d}
                          onChange={() => set({ decimalMode: d })}
                        />
                        {DECIMAL_MODE_LABELS[d]}
                      </label>
                    )
                  )}
                </div>
              </div>
            ) : null}
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className={checkClass}
                checked={input.hyphenate}
                onChange={(e) => set({ hyphenate: e.target.checked })}
              />
              Hyphenate compound numbers (twenty-one)
            </label>
            {input.mode === 'check' ? (
              <>
                <div>
                  <label className={labelClass} htmlFor="ntw-cur">
                    Currency
                  </label>
                  <select
                    id="ntw-cur"
                    className={selectClass}
                    value={input.currency}
                    onChange={(e) =>
                      set({ currency: e.target.value as CurrencyCode })
                    }
                  >
                    {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
                      <option key={c} value={c}>
                        {CURRENCIES[c].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <p className={`${labelClass} mb-2`}>Minor units</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {(
                      [
                        ['fraction', 'Fraction (45/100)'],
                        ['words', 'Written minor units'],
                      ] as const
                    ).map(([v, lab]) => (
                      <label
                        key={v}
                        className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
                      >
                        <input
                          type="radio"
                          name="ntw-minor"
                          className={checkClass}
                          checked={input.checkMinorStyle === v}
                          onChange={() =>
                            set({ checkMinorStyle: v as CheckMinorStyle })
                          }
                        />
                        {lab}
                      </label>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
          </div>
        ) : null}
      </section>
    </div>
  );
}
