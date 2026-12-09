'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  PRECISION_OPTIONS,
  type CompletingTheSquareFieldErrors,
  type CompletingTheSquareInput,
  type CompletingTheSquareResult,
  type DecimalPrecision,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: CompletingTheSquareInput;
  errors: CompletingTheSquareFieldErrors;
  result: CompletingTheSquareResult | null;
  incomplete: boolean;
  onChange: (next: CompletingTheSquareInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CompletingTheSquareForm({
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
        <p className="font-medium">We will solve the quadratic equation</p>
        <p className="mt-1 text-base">ax² + bx + c = 0</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Enter your respective coefficients.
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor="cts-a">
            a
            <InfoTooltip label="a" text="Coefficient of x² (must be nonzero)." />
          </label>
          <input
            id="cts-a"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
            value={input.a}
            placeholder="a"
            aria-invalid={Boolean(errors.a)}
            onChange={(e) => onChange({ ...input, a: e.target.value })}
          />
          <FieldError message={errors.a} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cts-b">
            b
            <InfoTooltip label="b" text="Coefficient of x." />
          </label>
          <input
            id="cts-b"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
            value={input.b}
            placeholder="b"
            aria-invalid={Boolean(errors.b)}
            onChange={(e) => onChange({ ...input, b: e.target.value })}
          />
          <FieldError message={errors.b} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cts-c">
            c
            <InfoTooltip label="c" text="Constant term." />
          </label>
          <input
            id="cts-c"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.c ? 'border-rose-400' : ''}`}
            value={input.c}
            placeholder="c"
            aria-invalid={Boolean(errors.c)}
            onChange={(e) => onChange({ ...input, c: e.target.value })}
          />
          <FieldError message={errors.c} />
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="h-4 w-4 accent-primary"
          checked={input.complexMode}
          onChange={(e) =>
            onChange({ ...input, complexMode: e.target.checked })
          }
        />
        Complex number mode
      </label>

      <div>
        <label className={labelClass} htmlFor="cts-precision">
          Precision
        </label>
        <select
          id="cts-precision"
          className={inputClass}
          value={input.precision}
          onChange={(e) =>
            onChange({
              ...input,
              precision: Number(e.target.value) as DecimalPrecision,
            })
          }
        >
          {PRECISION_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} decimal place{n === 1 ? '' : 's'}
            </option>
          ))}
        </select>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="overflow-x-auto font-medium">{result.equation}</p>
            <p className="text-xs text-muted-foreground">
              Normalized: {result.normalized}
            </p>
            <p className="overflow-x-auto font-medium">
              {result.completedSquare}
            </p>
            <p>
              Discriminant D ={' '}
              <span className="font-semibold tabular-nums">
                {result.discriminant}
              </span>
            </p>
            <p className="text-base font-semibold overflow-x-auto">
              {result.root1Exact}
            </p>
            {result.root2Approx || result.root1Approx !== '—' ? (
              <p className="text-xs text-muted-foreground">
                Approx:{' '}
                {result.root2Approx
                  ? `x₁ ≈ ${result.root1Approx}, x₂ ≈ ${result.root2Approx}`
                  : result.root1Approx}
              </p>
            ) : null}
            <p className="text-sm">{result.explanation}</p>
            <div className="grid gap-1 pt-1 text-xs sm:grid-cols-2">
              <p>Vertex: {result.vertex}</p>
              <p>Axis: {result.axis}</p>
              <p className="sm:col-span-2 overflow-x-auto">
                Vertex form: {result.vertexForm}
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter coefficients a, b, and c to complete the square.'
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
