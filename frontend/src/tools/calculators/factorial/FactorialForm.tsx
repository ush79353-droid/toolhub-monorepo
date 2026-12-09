'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import type {
  FactFieldErrors,
  FactorialInput,
  FactorialResult,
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
  input: FactorialInput;
  errors: FactFieldErrors;
  result: FactorialResult | null;
  incomplete: boolean;
  onChange: (next: FactorialInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FactorialForm({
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
        Compute n! for a non-negative integer — exact BigInt product with an
        expanded multiplication.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">n! = n × (n−1) × … × 2 × 1 · 0! = 1</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Exact integers · no floating-point rounding
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="fact-n">
          Number (n)
        </label>
        <input
          id="fact-n"
          type="text"
          inputMode="numeric"
          className={`${inputClass} ${errors.n ? 'border-rose-400' : ''}`}
          value={input.n}
          placeholder="Enter a non-negative integer"
          onChange={(e) => onChange({ ...input, n: e.target.value })}
        />
        <FieldError message={errors.n} />
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter n to calculate n!.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">
              Factorial result
            </p>
            <p className="mt-1 break-all text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <div className={`mt-3 ${formulaClass}`}>
              <p className="text-xs text-muted-foreground">Expansion</p>
              <p className="mt-1 break-all tabular-nums">
                {result.notation} = {result.expansion}
              </p>
            </div>
            <div className="mt-2 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="break-all tabular-nums">
                  {line}
                </p>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.explanation}
            </p>
          </div>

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
                  <li key={i} className={`${groupClass} break-all`}>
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
