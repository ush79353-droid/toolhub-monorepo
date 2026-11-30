'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  CURRENCIES,
  CURRENCY_CODES,
  LETTER_CASE_LABELS,
  NUMBERING_LABELS,
  OUTPUT_FORMAT_LABELS,
  type CurrencyCode,
  type DollarsInWordsFieldErrors,
  type DollarsInWordsInput,
  type LetterCase,
  type NumberingSystem,
  type OutputFormat,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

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
  input: DollarsInWordsInput;
  errors: DollarsInWordsFieldErrors;
  onChange: (next: DollarsInWordsInput) => void;
}

export function DollarsInWordsForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<DollarsInWordsInput>) =>
    onChange({ ...input, ...patch });

  const meta = CURRENCIES[input.currency];

  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="diw-amount">
          Enter amount
          <InfoTooltip text="Whole numbers or decimals. Parsing uses decimal strings—not floating-point money math." />
        </label>
        <FieldShell error={errors.amount}>
          <input
            id="diw-amount"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.amount}
            onChange={(e) => set({ amount: e.target.value })}
            placeholder="1234.56"
            autoComplete="off"
          />
        </FieldShell>
        {errors.amount ? (
          <p className="mt-1 text-xs text-rose-600">{errors.amount}</p>
        ) : (
          <p className="mt-1 text-xs text-muted-foreground">
            Max major units: 999,999,999,999,999 · {meta.decimals} decimal
            place(s) for {meta.code}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="diw-currency">
          Currency
          <InfoTooltip text="Changes unit names only. This is not a foreign-exchange converter." />
        </label>
        <select
          id="diw-currency"
          className={selectClass}
          value={input.currency}
          onChange={(e) => {
            const currency = e.target.value as CurrencyCode;
            const nextMeta = CURRENCIES[currency];
            set({
              currency,
              numbering: nextMeta.supportsSouthAsian
                ? input.numbering
                : 'international',
              format:
                !nextMeta.supportsFractional && input.format === 'fractional'
                  ? 'standard'
                  : input.format,
            });
          }}
        >
          {CURRENCY_CODES.map((code) => (
            <option key={code} value={code}>
              {CURRENCIES[code].name} ({code})
            </option>
          ))}
        </select>
        {errors.currency ? (
          <p className="mt-1 text-xs text-rose-600">{errors.currency}</p>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Letter case</p>
        <div className="flex gap-2">
          {(Object.keys(LETTER_CASE_LABELS) as LetterCase[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => set({ letterCase: c })}
              className={`h-11 flex-1 rounded-lg border text-sm font-semibold ${
                input.letterCase === c
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-white text-accent'
              }`}
            >
              {LETTER_CASE_LABELS[c]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="diw-format">
          Output format
        </label>
        <select
          id="diw-format"
          className={selectClass}
          value={input.format}
          onChange={(e) => set({ format: e.target.value as OutputFormat })}
        >
          {(Object.keys(OUTPUT_FORMAT_LABELS) as OutputFormat[])
            .filter(
              (f) => f !== 'fractional' || meta.supportsFractional
            )
            .map((f) => (
              <option key={f} value={f}>
                {OUTPUT_FORMAT_LABELS[f]}
              </option>
            ))}
        </select>
        {errors.format ? (
          <p className="mt-1 text-xs text-rose-600">{errors.format}</p>
        ) : null}
      </div>

      {meta.supportsSouthAsian ? (
        <div className={sectionClass}>
          <p className={labelClass}>
            Numbering system
            <InfoTooltip text="International uses million/billion. South Asian uses lakh/crore. Numeric value is unchanged." />
          </p>
          <div className="flex gap-2">
            {(Object.keys(NUMBERING_LABELS) as NumberingSystem[]).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => set({ numbering: n })}
                className={`h-11 flex-1 rounded-lg border text-sm font-semibold ${
                  input.numbering === n
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-white text-accent'
                }`}
              >
                {NUMBERING_LABELS[n]}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-border"
          checked={input.allowRound}
          onChange={(e) => set({ allowRound: e.target.checked })}
        />
        Round excess decimal places (half-up)
        <InfoTooltip text="When off, amounts with too many decimals are rejected instead of silently truncated." />
      </label>
    </div>
  );
}
