'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  type BinomialCoefficientFieldErrors,
  type BinomialCoefficientInput,
  type BinomialCoefficientResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: BinomialCoefficientInput;
  errors: BinomialCoefficientFieldErrors;
  result: BinomialCoefficientResult | null;
  incomplete: boolean;
  onChange: (next: BinomialCoefficientInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BinomialCoefficientForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const [formulaOpen, setFormulaOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="bc-n">
          n
          <InfoTooltip
            label="n"
            text="Total number of available elements (non-negative integer)."
          />
        </label>
        <input
          id="bc-n"
          type="text"
          inputMode="numeric"
          className={`${inputClass} ${errors.n ? 'border-rose-400' : ''}`}
          value={input.n}
          placeholder="Enter n"
          aria-invalid={Boolean(errors.n)}
          onChange={(e) => onChange({ ...input, n: e.target.value })}
        />
        <FieldError message={errors.n} />
      </div>

      <div>
        <label className={labelClass} htmlFor="bc-k">
          k
          <InfoTooltip
            label="k"
            text="Number of elements selected from the total (non-negative integer)."
          />
        </label>
        <input
          id="bc-k"
          type="text"
          inputMode="numeric"
          className={`${inputClass} ${errors.k ? 'border-rose-400' : ''}`}
          value={input.k}
          placeholder="Enter k"
          aria-invalid={Boolean(errors.k)}
          onChange={(e) => onChange({ ...input, k: e.target.value })}
        />
        <FieldError message={errors.k} />
      </div>

      <div className="rounded-lg border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
          aria-expanded={formulaOpen}
          onClick={() => setFormulaOpen((v) => !v)}
        >
          <span>Binomial coefficient formula</span>
          {formulaOpen ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden />
          )}
        </button>
        {formulaOpen ? (
          <div className="border-t border-border px-3 py-3">
            <div className={formulaClass}>
              <p className="font-medium">C(n, k) = n! / (k! (n − k)!)</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Also written as n choose k. Order does not matter.
              </p>
            </div>
          </div>
        ) : null}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Binomial coefficient
        </p>
        {result ? (
          <>
            <p className="mt-2 overflow-x-auto text-2xl font-semibold tabular-nums text-accent">
              C({result.n}, {result.k}) = {result.formatted}
            </p>
            <p className="mt-2 text-sm text-accent">{result.explanation}</p>
            {result.isZeroConvention ? (
              <p className="mt-1 text-xs text-amber-700">
                Convention: when k &gt; n, C(n, k) = 0.
              </p>
            ) : null}
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter non-negative integers n and k to calculate.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            aria-expanded={stepsOpen}
            onClick={() => setStepsOpen((v) => !v)}
          >
            <span>How was this calculated?</span>
            {stepsOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            )}
          </button>
          {stepsOpen ? (
            <ol className="space-y-1.5 border-t border-border px-3 py-2 text-xs text-muted-foreground">
              {result.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
