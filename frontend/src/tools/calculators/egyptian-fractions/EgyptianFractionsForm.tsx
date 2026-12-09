'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import type {
  EfFieldErrors,
  EgyptianFractionsInput,
  EgyptianFractionsResult,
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
  input: EgyptianFractionsInput;
  errors: EfFieldErrors;
  result: EgyptianFractionsResult | null;
  incomplete: boolean;
  onChange: (next: EgyptianFractionsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function EgyptianFractionsForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const set = (patch: Partial<EgyptianFractionsInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Convert a positive fraction into a sum of distinct unit fractions using
        the greedy Egyptian algorithm.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">
          a/b = 1/n₁ + 1/n₂ + … · n = ⌈b/a⌉ (greedy)
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Exact BigInt arithmetic · distinct denominators
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <p className={labelClass}>Enter a fraction</p>
        <div className="mx-auto flex max-w-[12rem] flex-col items-center gap-1">
          <input
            id="ef-num"
            type="text"
            inputMode="numeric"
            aria-label="Numerator"
            className={`${inputClass} text-center ${errors.numerator ? 'border-rose-400' : ''}`}
            value={input.numerator}
            placeholder="Numerator"
            onChange={(e) => set({ numerator: e.target.value })}
          />
          <div className="h-px w-full bg-accent/40" aria-hidden />
          <input
            id="ef-den"
            type="text"
            inputMode="numeric"
            aria-label="Denominator"
            className={`${inputClass} text-center ${errors.denominator ? 'border-rose-400' : ''}`}
            value={input.denominator}
            placeholder="Denominator"
            onChange={(e) => set({ denominator: e.target.value })}
          />
        </div>
        <FieldError message={errors.numerator} />
        <FieldError message={errors.denominator} />
      </div>

      <p className="text-xs text-muted-foreground">
        Algorithm: <span className="font-medium text-accent">Greedy</span> (only
        implemented method)
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter numerator and denominator to expand.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">
              Egyptian Fraction Expansion
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            {result.verified ? (
              <p className="mt-2 inline-flex rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                Verified result
              </p>
            ) : null}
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

          {result.greedySteps.length > 0 ? (
            <div className="space-y-2">
              <p className="text-sm font-medium text-accent">
                Step-by-step decomposition
              </p>
              {result.greedySteps.map((s, i) => (
                <div key={i} className={formulaClass}>
                  <p className="text-xs text-muted-foreground">Step {i + 1}</p>
                  <p className="mt-1 tabular-nums">{s.expression}</p>
                </div>
              ))}
            </div>
          ) : null}

          <div className="rounded-xl border border-border">
            <button
              type="button"
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
              onClick={() => setStepsOpen((v) => !v)}
              aria-expanded={stepsOpen}
            >
              Full calculation log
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
