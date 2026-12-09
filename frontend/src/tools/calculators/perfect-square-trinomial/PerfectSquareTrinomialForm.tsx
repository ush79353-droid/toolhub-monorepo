'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { formatNum, formatTrinomial, MODEL_NOTE, parseNumber } from './calculation';
import {
  type PerfectSquareTrinomialInput,
  type PerfectSquareTrinomialResult,
  type PstFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const failClass =
  'rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-accent';

interface Props {
  input: PerfectSquareTrinomialInput;
  errors: PstFieldErrors;
  result: PerfectSquareTrinomialResult | null;
  incomplete: boolean;
  onChange: (next: PerfectSquareTrinomialInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PerfectSquareTrinomialForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  const aN = parseNumber(input.a);
  const bN = parseNumber(input.b);
  const cN = parseNumber(input.c);
  const preview =
    aN != null && bN != null && cN != null
      ? formatTrinomial(aN, bN, cN)
      : 'ax² + bx + c';

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        This calculator checks if the trinomial is a perfect square.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">ax² + bx + c</p>
        <p className="mt-1 text-xs text-muted-foreground">
          If it is a perfect square, enter the coefficients below.
        </p>
        <p className="mt-2 overflow-x-auto text-xs text-muted-foreground">
          Live: {preview}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="space-y-3">
        {(
          [
            ['a', 'Coefficient of x².', 'Enter coefficient a'],
            ['b', 'Coefficient of x.', 'Enter coefficient b'],
            ['c', 'Constant term.', 'Enter coefficient c'],
          ] as const
        ).map(([key, tip, placeholder]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`pst-${key}`}>
              {key}
              <InfoTooltip label={key} text={tip} />
            </label>
            <input
              id={`pst-${key}`}
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
              value={input[key]}
              placeholder={placeholder}
              aria-invalid={Boolean(errors[key])}
              onChange={(e) => onChange({ ...input, [key]: e.target.value })}
            />
            <p className="mt-1 text-xs text-muted-foreground">{tip}</p>
            <FieldError message={errors[key]} />
          </div>
        ))}
      </div>

      <div
        className={
          result?.isPerfect
            ? outClass
            : result
              ? failClass
              : outClass
        }
        aria-live="polite"
      >
        {result ? (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {result.isPerfect
                ? 'Perfect Square Trinomial Detected'
                : result.status === 'not-quadratic'
                  ? 'Not a quadratic trinomial'
                  : result.status === 'negative-leading'
                    ? 'Not a real squared binomial'
                    : 'This trinomial is not a perfect square'}
            </p>
            <p className="mt-2 overflow-x-auto text-sm text-muted-foreground">
              {result.polynomial}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              a = {formatNum(result.a)}, b = {formatNum(result.b)}, c ={' '}
              {formatNum(result.c)} · D = {formatNum(result.discriminant)}
            </p>
            {result.isPerfect && result.factored ? (
              <p className="mt-3 overflow-x-auto text-lg font-semibold tabular-nums text-accent sm:text-xl">
                {result.factored}
              </p>
            ) : (
              <p className="mt-3 text-sm text-accent">{result.explanation}</p>
            )}
            {result.expectedMiddle != null && !result.isPerfect ? (
              <p className="mt-2 text-xs text-muted-foreground">
                Expected |middle| ≈ ±{formatNum(result.expectedMiddle)}; actual
                b = {formatNum(result.b)}
              </p>
            ) : null}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {incomplete
              ? 'Enter coefficients a, b, and c.'
              : errors.a || errors.b || errors.c || errors.form
                ? errors.a || errors.b || errors.c || errors.form
                : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>
      {errors.form ? <FieldError message={errors.form} /> : null}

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
