'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import type {
  FloorDivFieldErrors,
  FloorDivisionInput,
  FloorDivisionResult,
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
  input: FloorDivisionInput;
  errors: FloorDivFieldErrors;
  result: FloorDivisionResult | null;
  incomplete: boolean;
  onChange: (next: FloorDivisionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FloorDivisionForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const set = (patch: Partial<FloorDivisionInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Compute floor division ⌊a ÷ b⌋ with quotient and remainder (floor
        semantics for negatives).
      </p>
      <div className={formulaClass}>
        <p className="font-medium">a // b = ⌊a / b⌋</p>
        <p className="mt-1 text-xs text-muted-foreground">
          r = a − q·b · b ≠ 0 · floor ≠ truncation toward zero
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="floor-div-a">
          Divide (dividend a)
        </label>
        <input
          id="floor-div-a"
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
        <label className={labelClass} htmlFor="floor-div-b">
          By (divisor b)
        </label>
        <input
          id="floor-div-b"
          type="text"
          inputMode="decimal"
          className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
          value={input.b}
          placeholder="Enter divisor"
          onChange={(e) => set({ b: e.target.value })}
        />
        <FieldError message={errors.b} />
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter dividend and divisor (divisor ≠ 0) to calculate.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">
              Floor division result
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <p className="mt-2 inline-flex rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
              Calculation complete
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <div className={groupClass}>
              <p className="text-xs text-muted-foreground">Ordinary division</p>
              <p className="font-medium tabular-nums">
                {result.aFormatted} ÷ {result.bFormatted} ≈{' '}
                {result.ordinaryFormatted}
              </p>
            </div>
            <div className={groupClass}>
              <p className="text-xs text-muted-foreground">Floor quotient q</p>
              <p className="font-medium tabular-nums">
                ⌊{result.ordinaryFormatted}⌋ = {result.quotientFormatted}
              </p>
            </div>
            <div className={groupClass}>
              <p className="text-xs text-muted-foreground">Remainder r</p>
              <p className="font-medium tabular-nums">
                {result.remainderFormatted}
              </p>
            </div>
            <div className={groupClass}>
              <p className="text-xs text-muted-foreground">Identity</p>
              <p className="font-medium tabular-nums text-xs sm:text-sm">
                {result.identityFormatted}
              </p>
            </div>
          </div>

          {result.truncFormatted !== result.quotientFormatted ? (
            <p className="text-xs text-muted-foreground">
              Truncation toward zero would be {result.truncFormatted}; floor is{' '}
              {result.quotientFormatted}.
            </p>
          ) : null}

          <div>
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium text-accent"
              onClick={() => setStepsOpen((o) => !o)}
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
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-accent">
                {result.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            ) : null}
          </div>

          <p className="text-xs text-muted-foreground">{result.explanation}</p>
        </div>
      ) : null}
    </div>
  );
}
