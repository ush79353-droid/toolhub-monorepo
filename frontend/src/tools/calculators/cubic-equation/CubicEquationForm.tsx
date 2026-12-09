'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { formatCubic, MODEL_NOTE, parseNumber } from './calculation';
import {
  PRECISION_OPTIONS,
  type CubicEquationFieldErrors,
  type CubicEquationInput,
  type CubicEquationResult,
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
  input: CubicEquationInput;
  errors: CubicEquationFieldErrors;
  result: CubicEquationResult | null;
  incomplete: boolean;
  onChange: (next: CubicEquationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function livePreview(input: CubicEquationInput): string | null {
  const a = input.a.trim() ? parseNumber(input.a) : null;
  const b = input.b.trim() ? parseNumber(input.b) : null;
  const c = input.c.trim() ? parseNumber(input.c) : null;
  const d = input.d.trim() ? parseNumber(input.d) : null;
  if (a == null || b == null || c == null || d == null) return null;
  return formatCubic(a, b, c, d);
}

export function CubicEquationForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const preview = livePreview(input);

  return (
    <div className="space-y-4">
      <div className={formulaClass}>
        <p className="font-medium">Cubic equation</p>
        <p className="mt-1 text-base">ax³ + bx² + cx + d = 0</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Enter your coefficients:
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            ['a', 'Cubic coefficient a (must be nonzero)'],
            ['b', 'Quadratic coefficient b'],
            ['c', 'Linear coefficient c'],
            ['d', 'Constant term d'],
          ] as const
        ).map(([key, tip]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`cu-${key}`}>
              {key}
              <InfoTooltip label={key} text={tip} />
            </label>
            <input
              id={`cu-${key}`}
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
              value={input[key]}
              placeholder={key}
              aria-invalid={Boolean(errors[key])}
              onChange={(e) => onChange({ ...input, [key]: e.target.value })}
            />
            <FieldError message={errors[key]} />
          </div>
        ))}
      </div>

      {preview ? (
        <p className="text-sm font-medium tabular-nums text-accent">{preview}</p>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="cu-precision">
          Precision
        </label>
        <select
          id="cu-precision"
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
            <p className="font-medium overflow-x-auto">{result.equation}</p>
            <p className="text-xs text-muted-foreground">
              Normalized: {result.normalized}
            </p>
            {result.roots.map((root, i) => (
              <p key={`${root.formatted}-${i}`} className="text-base font-semibold tabular-nums">
                x{i + 1} = {root.formatted}
              </p>
            ))}
            <p className="text-sm">{result.kindLabel}</p>
            <div className="grid gap-1 text-xs sm:grid-cols-2">
              <p>Δ = {result.delta}</p>
              <p>
                Real / complex: {result.realCount} / {result.complexCount}
              </p>
              <p>Distinct roots: {result.distinctCount}</p>
              <p>
                p = {result.p}, q = {result.q}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              Residuals |f(x)| ≈{' '}
              {result.roots.map((r) => r.residual.toExponential(2)).join(', ')}
            </p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter the coefficients above to calculate the roots of your cubic equation.'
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
