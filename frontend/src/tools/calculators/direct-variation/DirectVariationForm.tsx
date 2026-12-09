'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import { DirectVariationGraph } from './DirectVariationGraph';
import {
  type DirectVariationFieldErrors,
  type DirectVariationInput,
  type DirectVariationResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: DirectVariationInput;
  errors: DirectVariationFieldErrors;
  result: DirectVariationResult | null;
  incomplete: boolean;
  onChange: (next: DirectVariationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DirectVariationForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <div className={formulaClass}>
        <p className="font-medium">y = k × x</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Enter any two values; leave the unknown blank.
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor="dv-y">
            Dependent (y)
            <InfoTooltip label="y" text="Dependent variable." />
          </label>
          <input
            id="dv-y"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.y ? 'border-rose-400' : ''}`}
            value={input.y}
            placeholder="y"
            aria-invalid={Boolean(errors.y)}
            onChange={(e) => onChange({ ...input, y: e.target.value })}
          />
          <FieldError message={errors.y} />
        </div>
        <div>
          <label className={labelClass} htmlFor="dv-x">
            Independent (x)
            <InfoTooltip label="x" text="Independent variable." />
          </label>
          <input
            id="dv-x"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.x ? 'border-rose-400' : ''}`}
            value={input.x}
            placeholder="x"
            aria-invalid={Boolean(errors.x)}
            onChange={(e) => onChange({ ...input, x: e.target.value })}
          />
          <FieldError message={errors.x} />
        </div>
        <div>
          <label className={labelClass} htmlFor="dv-k">
            Constant (k)
            <InfoTooltip
              label="k"
              text="Direct proportionality constant (slope)."
            />
          </label>
          <input
            id="dv-k"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.k ? 'border-rose-400' : ''}`}
            value={input.k}
            placeholder="k"
            aria-invalid={Boolean(errors.k)}
            onChange={(e) => onChange({ ...input, k: e.target.value })}
          />
          <FieldError message={errors.k} />
        </div>
      </div>

      <DirectVariationGraph
        hasData={Boolean(result)}
        k={result?.k ?? null}
        x={result?.x ?? null}
        y={result?.y ?? null}
      />

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="font-medium">{result.equation}</p>
            <div className="grid gap-1 text-xs sm:grid-cols-3">
              <p>
                y ={' '}
                <span className="font-semibold tabular-nums">
                  {result.formattedY}
                </span>
              </p>
              <p>
                x ={' '}
                <span className="font-semibold tabular-nums">
                  {result.formattedX}
                </span>
              </p>
              <p>
                k ={' '}
                <span className="font-semibold tabular-nums">
                  {result.formattedK}
                </span>
              </p>
            </div>
            <p className="text-base font-semibold">
              {result.solved === 'verified'
                ? 'Relationship verified'
                : `Solved for ${result.solved}`}
            </p>
            <p className="text-sm">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter any two of y, x, and k to calculate the third.'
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
            <span>Step-by-step solution</span>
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
