'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { FORMAT_LABELS, formatNum, MODEL_NOTE } from './calculation';
import { QuadraticGraph } from './QuadraticGraph';
import {
  type EquationFormat,
  type QfFieldErrors,
  type QuadraticFormulaInput,
  type QuadraticFormulaResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';

interface Props {
  input: QuadraticFormulaInput;
  errors: QfFieldErrors;
  result: QuadraticFormulaResult | null;
  incomplete: boolean;
  onChange: (next: QuadraticFormulaInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function QuadraticFormulaForm({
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
        Enter the coefficients of your quadratic equation to calculate its
        discriminant, roots, and solutions using the quadratic formula.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">x = (−b ± √(b² − 4ac)) / (2a)</p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <p className="mb-2 text-xs font-medium text-accent">
          Select formula and enter parameters
        </p>
        <div className="grid grid-cols-1 gap-2" role="radiogroup">
          {(Object.keys(FORMAT_LABELS) as EquationFormat[]).map((format) => (
            <label
              key={format}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="qf-format"
                className="accent-primary"
                checked={input.format === format}
                onChange={() => onChange({ ...input, format })}
              />
              {FORMAT_LABELS[format]}
            </label>
          ))}
        </div>
      </div>

      {input.format === 'standard' ? (
        <div className={sectionClass}>
          <p className="mb-3 text-sm font-medium text-accent">ax² + bx + c = 0</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {(
              [
                ['a', 'Coefficient of x² (≠ 0)'],
                ['b', 'Coefficient of x'],
                ['c', 'Constant term'],
              ] as const
            ).map(([key, tip]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`qf-${key}`}>
                  {key}
                  <InfoTooltip label={key} text={tip} />
                </label>
                <input
                  id={`qf-${key}`}
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
                  value={input[key]}
                  placeholder={`Enter ${key}`}
                  aria-invalid={Boolean(errors[key])}
                  onChange={(e) =>
                    onChange({ ...input, [key]: e.target.value })
                  }
                />
                <FieldError message={errors[key]} />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {input.format === 'vertex' ? (
        <div className={sectionClass}>
          <p className="mb-3 text-sm font-medium text-accent">
            a(x − h)² + k = 0
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {(
              [
                ['va', 'a', 'Vertical stretch (≠ 0)'],
                ['h', 'h', 'Horizontal translation'],
                ['k', 'k', 'Vertical translation'],
              ] as const
            ).map(([field, label, tip]) => (
              <div key={field}>
                <label className={labelClass} htmlFor={`qf-${field}`}>
                  {label}
                  <InfoTooltip label={label} text={tip} />
                </label>
                <input
                  id={`qf-${field}`}
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors[field] ? 'border-rose-400' : ''}`}
                  value={input[field]}
                  placeholder={`Enter ${label}`}
                  aria-invalid={Boolean(errors[field])}
                  onChange={(e) =>
                    onChange({ ...input, [field]: e.target.value })
                  }
                />
                <FieldError message={errors[field]} />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {input.format === 'factored' ? (
        <div className={sectionClass}>
          <p className="mb-3 text-sm font-medium text-accent">
            a(x − r₁)(x − r₂) = 0
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {(
              [
                ['fa', 'a', 'Leading coefficient (≠ 0)'],
                ['r1', 'r₁', 'First root'],
                ['r2', 'r₂', 'Second root'],
              ] as const
            ).map(([field, label, tip]) => (
              <div key={field}>
                <label className={labelClass} htmlFor={`qf-${field}`}>
                  {label}
                  <InfoTooltip label={label} text={tip} />
                </label>
                <input
                  id={`qf-${field}`}
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors[field] ? 'border-rose-400' : ''}`}
                  value={input[field]}
                  placeholder={`Enter ${label}`}
                  aria-invalid={Boolean(errors[field])}
                  onChange={(e) =>
                    onChange({ ...input, [field]: e.target.value })
                  }
                />
                <FieldError message={errors[field]} />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="accent-primary"
          checked={input.approximate}
          onChange={(e) =>
            onChange({ ...input, approximate: e.target.checked })
          }
        />
        Approximate result ({input.precision} decimal places)
      </label>

      <div className={outClass} aria-live="polite">
        {result ? (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Results (& solutions)
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.equation}
            </p>
            <p className="mt-2 text-sm text-accent">
              Discriminant Δ = {formatNum(result.discriminant)}
            </p>
            <p className="mt-1 text-sm text-accent">{result.natureLabel}</p>
            <p className="mt-3 overflow-x-auto text-lg font-semibold text-accent sm:text-xl">
              {result.repeated
                ? `x = ${result.root1Display}`
                : `x₁ = ${result.root1Display}`}
            </p>
            {!result.repeated ? (
              <p className="mt-1 overflow-x-auto text-lg font-semibold text-accent sm:text-xl">
                x₂ = {result.root2Display}
              </p>
            ) : null}
            {input.approximate ? null : (
              <p className="mt-2 text-xs text-muted-foreground">
                Approx: x₁ ≈ {result.root1Approx}
                {result.repeated ? '' : `, x₂ ≈ ${result.root2Approx}`}
              </p>
            )}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {incomplete
              ? 'Enter the coefficients for the selected form.'
              : errors.form ||
                  errors.a ||
                  errors.b ||
                  errors.c ||
                  errors.va ||
                  errors.h ||
                  errors.k ||
                  errors.fa ||
                  errors.r1 ||
                  errors.r2
                ? errors.form ||
                  errors.a ||
                  errors.b ||
                  errors.c ||
                  errors.va ||
                  errors.h ||
                  errors.k ||
                  errors.fa ||
                  errors.r1 ||
                  errors.r2
                : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      {result ? (
        <div className={sectionClass}>
          <p className="mb-2 text-sm font-medium text-accent">Your function</p>
          <p className="overflow-x-auto text-sm">{result.standardForm}</p>
          <p className="mt-1 overflow-x-auto text-sm text-muted-foreground">
            {result.vertexForm}
          </p>
          <p className="mt-1 overflow-x-auto text-sm text-muted-foreground">
            {result.factoredForm ??
              'Real factorization unavailable (complex roots).'}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Vertex {result.vertexFormatted} · Axis {result.axisFormatted} ·
            y-intercept {result.yIntercept}
          </p>
          <div className="mt-3">
            <QuadraticGraph result={result} />
          </div>
        </div>
      ) : null}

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
