'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import type {
  AbsoluteChangeInput,
  AbsoluteChangeResult,
  AcFieldErrors,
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
  input: AbsoluteChangeInput;
  errors: AcFieldErrors;
  result: AbsoluteChangeResult | null;
  incomplete: boolean;
  onChange: (next: AbsoluteChangeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function directionTone(direction: AbsoluteChangeResult['direction']): string {
  if (direction === 'Increase') return 'text-emerald-700';
  if (direction === 'Decrease') return 'text-rose-700';
  return 'text-muted-foreground';
}

export function AbsoluteChangeForm({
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
        Enter an initial value and a final value to find the signed absolute
        change X = b − a.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">X = b − a</p>
        <p className="mt-1 text-xs text-muted-foreground">
          X = absolute change · a = initial · b = final
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="ac-initial">
          Initial value (a)
        </label>
        <input
          id="ac-initial"
          type="text"
          inputMode="decimal"
          className={`${inputClass} ${errors.initial ? 'border-rose-400' : ''}`}
          value={input.initial}
          placeholder="Enter initial value"
          onChange={(e) => onChange({ ...input, initial: e.target.value })}
        />
        <FieldError message={errors.initial} />
      </div>

      <div>
        <label className={labelClass} htmlFor="ac-final">
          Final value (b)
        </label>
        <input
          id="ac-final"
          type="text"
          inputMode="decimal"
          className={`${inputClass} ${errors.final ? 'border-rose-400' : ''}`}
          value={input.final}
          placeholder="Enter final value"
          onChange={(e) => onChange({ ...input, final: e.target.value })}
        />
        <FieldError message={errors.final} />
      </div>

      <div>
        <label className={labelClass} htmlFor="ac-x">
          Absolute change (X)
        </label>
        <input
          id="ac-x"
          type="text"
          readOnly
          className={readOnlyClass}
          value={result ? result.signedLabel : ''}
          placeholder="X = b − a"
          aria-live="polite"
        />
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter both initial and final values to calculate.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">Result</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <p className={`mt-1 text-sm font-medium ${directionTone(result.direction)}`}>
              Direction: {result.direction}
            </p>
            <div className="mt-3 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="tabular-nums">
                  {line}
                </p>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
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
        </div>
      ) : null}
    </div>
  );
}
