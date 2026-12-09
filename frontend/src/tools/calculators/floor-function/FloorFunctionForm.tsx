'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { FloorFunctionGraph } from './FloorFunctionGraph';
import { MODEL_NOTE } from './calculation';
import type { FfFieldErrors, FloorInput, FloorResult } from './types';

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
  input: FloorInput;
  errors: FfFieldErrors;
  result: FloorResult | null;
  incomplete: boolean;
  onChange: (next: FloorInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FloorFunctionForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Enter a real number to find its floor — the greatest integer less than
        or equal to that number.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">⌊x⌋ = max {'{'} n ∈ ℤ : n ≤ x {'}'}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Not rounding · not truncation toward zero
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="ff-x">
          x
        </label>
        <input
          id="ff-x"
          type="text"
          inputMode="decimal"
          className={`${inputClass} ${errors.x ? 'border-rose-400' : ''}`}
          value={input.x}
          placeholder="Enter a number"
          onChange={(e) => onChange({ ...input, x: e.target.value })}
        />
        <FieldError message={errors.x} />
      </div>

      <div>
        <label className={labelClass} htmlFor="ff-floor">
          Floor of x
        </label>
        <input
          id="ff-floor"
          type="text"
          readOnly
          className={readOnlyClass}
          value={result ? result.formattedFloor : ''}
          placeholder="⌊x⌋"
          aria-live="polite"
        />
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter a number to calculate its floor.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">
              Floor of x
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <p className="mt-2 inline-flex rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
              Result: {result.formattedFloor}
            </p>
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

          <FloorFunctionGraph result={result} />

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
      ) : (
        <FloorFunctionGraph result={null} />
      )}
    </div>
  );
}
