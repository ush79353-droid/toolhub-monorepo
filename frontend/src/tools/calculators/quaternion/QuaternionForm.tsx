'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { formatNum, formatQuaternion, MODEL_NOTE, parseNumber } from './calculation';
import { QuaternionViz } from './QuaternionViz';
import {
  needsAxisAngleInputs,
  needsSecondQuaternion,
  needsVectorInputs,
  OPERATION_LABELS,
  type AngleUnit,
  type QqFieldErrors,
  type QuaternionInput,
  type QuaternionOperation,
  type QuaternionResult,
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
  input: QuaternionInput;
  errors: QqFieldErrors;
  result: QuaternionResult | null;
  incomplete: boolean;
  onChange: (next: QuaternionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function livePreview(
  a: string,
  b: string,
  c: string,
  d: string,
  precision: number,
): string {
  const pa = a.trim() ? parseNumber(a) : 0;
  const pb = b.trim() ? parseNumber(b) : 0;
  const pc = c.trim() ? parseNumber(c) : 0;
  const pd = d.trim() ? parseNumber(d) : 0;
  if (pa == null || pb == null || pc == null || pd == null) return '…';
  return formatQuaternion({ a: pa, b: pb, c: pc, d: pd }, precision);
}

const OPS = Object.keys(OPERATION_LABELS) as QuaternionOperation[];

export function QuaternionForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const showQ2 = needsSecondQuaternion(input.operation);
  const showAA = needsAxisAngleInputs(input.operation);
  const showV = needsVectorInputs(input.operation);

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Calculate quaternion operations, properties, conjugates, magnitudes,
        inverses, and products using an interactive quaternion calculator.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">q = a + bi + cj + dk</p>
        <p className="mt-1 text-xs text-muted-foreground">
          i² = j² = k² = −1 · ij = k · multiplication is noncommutative
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="qq-op">
          Select operation
        </label>
        <select
          id="qq-op"
          className={inputClass}
          value={input.operation}
          onChange={(e) =>
            onChange({
              ...input,
              operation: e.target.value as QuaternionOperation,
            })
          }
        >
          {OPS.map((op) => (
            <option key={op} value={op}>
              {OPERATION_LABELS[op]}
            </option>
          ))}
        </select>
      </div>

      {!showAA ? (
        <div className={sectionClass}>
          <p className="text-sm font-medium text-accent">First quaternion (q₁)</p>
          <p className="mt-1 overflow-x-auto text-xs text-muted-foreground">
            q₁ ={' '}
            {livePreview(input.a, input.b, input.c, input.d, input.precision)}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(
              [
                ['a', 'Real'],
                ['b', 'i'],
                ['c', 'j'],
                ['d', 'k'],
              ] as const
            ).map(([key, tip]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`qq-${key}`}>
                  {key}{' '}
                  <span className="font-normal text-muted-foreground">
                    ({tip})
                  </span>
                </label>
                <input
                  id={`qq-${key}`}
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
                  value={input[key]}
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

      {showQ2 ? (
        <div className={sectionClass}>
          <p className="text-sm font-medium text-accent">
            Second quaternion (q₂)
          </p>
          <p className="mt-1 overflow-x-auto text-xs text-muted-foreground">
            q₂ ={' '}
            {livePreview(input.e, input.f, input.g, input.h, input.precision)}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(
              [
                ['e', 'Real'],
                ['f', 'i'],
                ['g', 'j'],
                ['h', 'k'],
              ] as const
            ).map(([key, tip]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`qq-${key}`}>
                  {key}{' '}
                  <span className="font-normal text-muted-foreground">
                    ({tip})
                  </span>
                </label>
                <input
                  id={`qq-${key}`}
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
                  value={input[key]}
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

      {showAA ? (
        <div className={sectionClass}>
          <p className="mb-3 text-sm font-medium text-accent">
            Axis-angle → quaternion
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="qq-angle">
                Angle θ
              </label>
              <input
                id="qq-angle"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.angle ? 'border-rose-400' : ''}`}
                value={input.angle}
                onChange={(e) =>
                  onChange({ ...input, angle: e.target.value })
                }
              />
              <FieldError message={errors.angle} />
            </div>
            <div>
              <label className={labelClass} htmlFor="qq-unit">
                Angle unit
              </label>
              <select
                id="qq-unit"
                className={inputClass}
                value={input.angleUnit}
                onChange={(e) =>
                  onChange({
                    ...input,
                    angleUnit: e.target.value as AngleUnit,
                  })
                }
              >
                <option value="degrees">Degrees</option>
                <option value="radians">Radians</option>
              </select>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {(
              [
                ['ax', 'Axis x'],
                ['ay', 'Axis y'],
                ['az', 'Axis z'],
              ] as const
            ).map(([key, lab]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`qq-${key}`}>
                  {lab}
                </label>
                <input
                  id={`qq-${key}`}
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
                  value={input[key]}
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

      {showV ? (
        <div className={sectionClass}>
          <p className="mb-3 text-sm font-medium text-accent">
            Vector to rotate (using unit q₁)
          </p>
          <div className="grid grid-cols-3 gap-3">
            {(
              [
                ['vx', 'X'],
                ['vy', 'Y'],
                ['vz', 'Z'],
              ] as const
            ).map(([key, lab]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`qq-${key}`}>
                  {lab}
                </label>
                <input
                  id={`qq-${key}`}
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
                  value={input[key]}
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

      <div>
        <label className={labelClass} htmlFor="qq-prec">
          Decimal precision
        </label>
        <select
          id="qq-prec"
          className={inputClass}
          value={input.precision}
          onChange={(e) =>
            onChange({ ...input, precision: Number(e.target.value) })
          }
        >
          {[0, 1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div className={outClass} aria-live="polite">
        {result ? (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Result · {result.operationLabel}
            </p>
            <p className="mt-3 overflow-x-auto text-lg font-semibold text-accent sm:text-xl">
              {result.primaryResult}
            </p>
            {result.quaternion ? (
              <div className="mt-3 overflow-x-auto text-xs text-muted-foreground">
                <p>
                  Real {formatNum(result.quaternion.a, input.precision)} · i{' '}
                  {formatNum(result.quaternion.b, input.precision)} · j{' '}
                  {formatNum(result.quaternion.c, input.precision)} · k{' '}
                  {formatNum(result.quaternion.d, input.precision)}
                </p>
              </div>
            ) : null}
            {result.magnitude != null ? (
              <p className="mt-2 text-sm text-accent">
                |q| = {formatNum(result.magnitude, input.precision)}
                {result.magnitudeSq != null
                  ? ` · |q|² = ${formatNum(result.magnitudeSq, input.precision)}`
                  : ''}
              </p>
            ) : null}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {incomplete
              ? 'Enter the required inputs for this operation.'
              : errors.form ||
                  Object.values(errors).find(Boolean) ||
                  'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>
      {errors.form ? <FieldError message={errors.form} /> : null}

      {result ? (
        <div className={sectionClass}>
          <p className="mb-2 text-sm font-medium text-accent">Visualization</p>
          <QuaternionViz result={result} />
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
