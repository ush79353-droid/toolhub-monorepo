'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import {
  MODE_LABELS,
  type DecFieldErrors,
  type DecimalInput,
  type DecimalMode,
  type DecimalResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const groupClass =
  'rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: DecimalInput;
  errors: DecFieldErrors;
  result: DecimalResult | null;
  incomplete: boolean;
  onChange: (next: DecimalInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const MODES: DecimalMode[] = [
  'add',
  'subtract',
  'multiply',
  'divide',
  'compare',
  'round',
  'toFraction',
  'fromFraction',
  'toPercent',
  'fromPercent',
  'placeValue',
];

function needsB(mode: DecimalMode): boolean {
  return (
    mode === 'add' ||
    mode === 'subtract' ||
    mode === 'multiply' ||
    mode === 'divide' ||
    mode === 'compare' ||
    mode === 'fromFraction'
  );
}

function showPrecision(mode: DecimalMode): boolean {
  return mode === 'round' || mode === 'divide' || mode === 'fromFraction';
}

export function DecimalForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const set = (patch: Partial<DecimalInput>) =>
    onChange({ ...input, ...patch });

  const aLabel =
    input.mode === 'fromFraction'
      ? 'Numerator'
      : input.mode === 'fromPercent'
        ? 'Percent'
        : 'First number (A)';
  const bLabel =
    input.mode === 'fromFraction' ? 'Denominator' : 'Second number (B)';

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Perform decimal arithmetic, round values, convert to fractions or
        percents, and inspect place values — with decimal-safe results.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">Scaled-integer decimal arithmetic</p>
        <p className="mt-1 text-xs text-muted-foreground">
          0.1 + 0.2 = 0.3 · trailing zeros do not change value
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <fieldset>
        <legend className={labelClass}>What would you like to calculate?</legend>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-accent">
          {MODES.map((mode) => (
            <label key={mode} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="dec-mode"
                checked={input.mode === mode}
                onChange={() => set({ mode })}
              />
              {MODE_LABELS[mode]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={`grid gap-3 ${needsB(input.mode) ? 'sm:grid-cols-2' : ''}`}>
        <div>
          <label className={labelClass} htmlFor="dec-a">
            {aLabel}
          </label>
          <input
            id="dec-a"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
            value={input.a}
            placeholder="Enter first decimal number"
            onChange={(e) => set({ a: e.target.value })}
          />
          <FieldError message={errors.a} />
        </div>
        {needsB(input.mode) ? (
          <div>
            <label className={labelClass} htmlFor="dec-b">
              {bLabel}
            </label>
            <input
              id="dec-b"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
              value={input.b}
              placeholder="Enter second decimal number"
              onChange={(e) => set({ b: e.target.value })}
            />
            <FieldError message={errors.b} />
          </div>
        ) : null}
      </div>

      {showPrecision(input.mode) ? (
        <div>
          <label className={labelClass} htmlFor="dec-prec">
            Decimal places (0–10)
          </label>
          <select
            id="dec-prec"
            className={inputClass}
            value={input.precision}
            onChange={(e) => set({ precision: e.target.value })}
          >
            {Array.from({ length: 11 }, (_, i) => (
              <option key={i} value={String(i)}>
                {i}
              </option>
            ))}
          </select>
          <FieldError message={errors.precision} />
        </div>
      ) : null}

      <FieldError message={errors.form} />

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Please enter the required decimal value(s).
        </p>
      ) : null}

      <div className={outClass}>
        <p className="text-xs font-medium text-muted-foreground">
          Decimal Calculation Result
        </p>
        {!result || incomplete ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Results appear when inputs are valid.
          </p>
        ) : (
          <>
            <p className="mt-2 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <div className="mt-3 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="tabular-nums">
                  {line}
                </p>
              ))}
            </div>
            {result.placeDigits.length > 0 ? (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[12rem] border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="py-1 pr-3 font-medium">Digit</th>
                      <th className="py-1 font-medium">Place value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.placeDigits.map((d, i) => (
                      <tr key={`${d.place}-${i}`} className="border-b border-border/50">
                        <td className="py-1 pr-3 tabular-nums">{d.digit}</td>
                        <td className="py-1">{d.place}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            <p className="mt-2 text-sm text-muted-foreground">
              {result.explanation}
            </p>
          </>
        )}
      </div>

      {result && !incomplete ? (
        <div className="rounded-xl border border-border">
          <button
            type="button"
            className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
            onClick={() => setStepsOpen((v) => !v)}
            aria-expanded={stepsOpen}
          >
            Step-by-step solution
            {stepsOpen ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {stepsOpen ? (
            <ol className="space-y-2 border-t border-border px-3.5 py-3 text-sm text-accent">
              {result.steps.map((step, i) => (
                <li key={i} className={groupClass}>
                  {step}
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
