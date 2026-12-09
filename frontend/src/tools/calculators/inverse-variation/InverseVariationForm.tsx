'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import { InverseVariationGraph } from './InverseVariationGraph';
import {
  type InverseVariationFieldErrors,
  type InverseVariationInput,
  type InverseVariationResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: InverseVariationInput;
  errors: InverseVariationFieldErrors;
  result: InverseVariationResult | null;
  incomplete: boolean;
  onChange: (next: InverseVariationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function InverseVariationForm({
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
        <p className="font-medium">y = k / x</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Enter any two values; leave the unknown blank. Also xy = k.
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="grid grid-cols-1 gap-3">
        <div>
          <label className={labelClass} htmlFor="iv-k">
            Inverse proportionality constant (k)
            <InfoTooltip
              label="k"
              text="Constant product xy. Determines the hyperbola scale."
            />
          </label>
          <input
            id="iv-k"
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
        <div>
          <label className={labelClass} htmlFor="iv-x">
            Independent variable (x)
            <InfoTooltip
              label="x"
              text="Independent variable. Must be nonzero for y = k/x."
            />
          </label>
          <input
            id="iv-x"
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
          <label className={labelClass} htmlFor="iv-y">
            Dependent variable (y)
            <InfoTooltip label="y" text="Dependent variable y = k/x." />
          </label>
          <input
            id="iv-y"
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
      </div>

      <InverseVariationGraph
        hasData={Boolean(result)}
        k={result?.k ?? null}
        x={result?.x ?? null}
        y={result?.y ?? null}
      />

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter any two of k, x, and y to calculate the third.
        </p>
      ) : null}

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
                k ={' '}
                <span className="font-semibold tabular-nums">
                  {result.formattedK}
                </span>
              </p>
              <p>
                x ={' '}
                <span className="font-semibold tabular-nums">
                  {result.formattedX}
                </span>
              </p>
              <p>
                y ={' '}
                <span className="font-semibold tabular-nums">
                  {result.formattedY}
                </span>
              </p>
            </div>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Results appear when two valid inputs are provided.
          </p>
        )}
      </div>

      {result ? (
        <div>
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2 text-sm font-medium text-accent"
            onClick={() => setStepsOpen((o) => !o)}
            aria-expanded={stepsOpen}
          >
            Calculation steps
            {stepsOpen ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {stepsOpen ? (
            <ol className="mt-2 list-decimal space-y-1.5 rounded-xl border border-border bg-muted/20 px-5 py-3 text-sm text-accent">
              {result.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
