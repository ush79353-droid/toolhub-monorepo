'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import {
  MODE_LABELS,
  type DivFieldErrors,
  type DivisionInput,
  type DivisionMode,
  type DivisionResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const readOnlyClass =
  'h-11 w-full rounded-lg border border-border bg-muted/40 px-3 text-sm tabular-nums text-accent outline-none';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const groupClass =
  'rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: DivisionInput;
  errors: DivFieldErrors;
  result: DivisionResult | null;
  incomplete: boolean;
  onChange: (next: DivisionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const MODES: DivisionMode[] = ['standard', 'integer', 'long', 'decimal'];

export function DivisionForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const set = (patch: Partial<DivisionInput>) =>
    onChange({ ...input, ...patch });

  const showPrecision =
    input.mode === 'standard' || input.mode === 'decimal';

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Divide A by B — standard or decimal quotients, integer quotient &amp;
        remainder, or long-division steps.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">A ÷ B = C · A = B×Q + R</p>
        <p className="mt-1 text-xs text-muted-foreground">
          B ≠ 0 · truncating integer remainder
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <fieldset>
        <legend className={labelClass}>Mode</legend>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-accent">
          {MODES.map((mode) => (
            <label key={mode} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="div-mode"
                checked={input.mode === mode}
                onChange={() => set({ mode })}
              />
              {MODE_LABELS[mode]}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="div-a">
          Dividend (A)
        </label>
        <input
          id="div-a"
          type="text"
          inputMode="decimal"
          className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
          value={input.a}
          placeholder="Enter dividend"
          onChange={(e) => set({ a: e.target.value })}
        />
        <FieldError message={errors.a} />
      </div>

      <div>
        <label className={labelClass} htmlFor="div-b">
          Divisor (B)
        </label>
        <input
          id="div-b"
          type="text"
          inputMode="decimal"
          className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
          value={input.b}
          placeholder="Enter divisor"
          onChange={(e) => set({ b: e.target.value })}
        />
        <FieldError message={errors.b} />
      </div>

      {showPrecision ? (
        <div>
          <label className={labelClass} htmlFor="div-prec">
            Decimal places
          </label>
          <input
            id="div-prec"
            type="text"
            inputMode="numeric"
            className={`${inputClass} ${errors.precision ? 'border-rose-400' : ''}`}
            value={input.precision}
            placeholder="0–12"
            onChange={(e) => set({ precision: e.target.value })}
          />
          <FieldError message={errors.precision} />
        </div>
      ) : null}

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter dividend and divisor to calculate.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">Result</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <div>
                <label className={labelClass} htmlFor="div-c">
                  Division (C)
                </label>
                <input
                  id="div-c"
                  type="text"
                  readOnly
                  className={readOnlyClass}
                  value={result.formattedQuotient}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="div-q">
                  Quotient (Q)
                </label>
                <input
                  id="div-q"
                  type="text"
                  readOnly
                  className={readOnlyClass}
                  value={result.formattedIntegerQuotient ?? '—'}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="div-r">
                  Remainder (R)
                </label>
                <input
                  id="div-r"
                  type="text"
                  readOnly
                  className={readOnlyClass}
                  value={result.formattedRemainder ?? '—'}
                />
              </div>
            </div>
            <div className="mt-2 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="tabular-nums">
                  {line}
                </p>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.explanation}
            </p>
          </div>

          {result.longSteps.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-border">
              <p className="border-b border-border bg-muted/40 px-3 py-2 text-sm font-medium text-accent">
                Long division board
                {result.longQuotientDigits
                  ? ` · quotient digits ${result.longQuotientDigits}`
                  : ''}
              </p>
              <table className="w-full min-w-[18rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="px-3 py-2 font-medium">Working</th>
                    <th className="px-3 py-2 font-medium">Digit</th>
                    <th className="px-3 py-2 font-medium">× divisor</th>
                    <th className="px-3 py-2 font-medium">Subtract</th>
                  </tr>
                </thead>
                <tbody>
                  {result.longSteps.map((s, i) => (
                    <tr key={i} className="border-b border-border/60">
                      <td className="px-3 py-1.5 tabular-nums">{s.bringDown}</td>
                      <td className="px-3 py-1.5 tabular-nums">
                        {s.quotientDigit}
                      </td>
                      <td className="px-3 py-1.5 tabular-nums">{s.product}</td>
                      <td className="px-3 py-1.5 tabular-nums">
                        {s.difference}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          <div className="rounded-xl border border-border">
            <button
              type="button"
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
              onClick={() => setStepsOpen((v) => !v)}
              aria-expanded={stepsOpen}
            >
              Step-by-step calculation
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
        </div>
      ) : null}
    </div>
  );
}
