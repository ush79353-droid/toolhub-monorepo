'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  MODE_META,
  PRECISION_OPTIONS,
  type DecimalPrecision,
  type PercentagePointFieldErrors,
  type PercentagePointInput,
  type PercentagePointResult,
  type PpMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const cardClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';

interface Props {
  input: PercentagePointInput;
  errors: PercentagePointFieldErrors;
  result: PercentagePointResult | null;
  incomplete: boolean;
  onChange: (next: PercentagePointInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function statusTone(status: PercentagePointResult['status']): string {
  if (status === 'increase') return 'text-emerald-700';
  if (status === 'decrease') return 'text-rose-700';
  return 'text-muted-foreground';
}

export function PercentagePointForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="pp-mode">
          Calculation type
        </label>
        <select
          id="pp-mode"
          className={inputClass}
          value={input.openMode}
          onChange={(e) =>
            onChange({ ...input, openMode: e.target.value as PpMode })
          }
        >
          {MODE_META.map((m) => (
            <option key={m.id} value={m.id}>
              {m.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="pp-precision">
          Decimal precision
        </label>
        <select
          id="pp-precision"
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

      {input.openMode === 'points' ? (
        <div className={`${cardClass} space-y-3`}>
          <h3 className="text-sm font-semibold text-accent">
            Percentage points
          </h3>
          <div>
            <label className={labelClass} htmlFor="pp-p1">
              Percent #1
              <InfoTooltip label="Percent #1" text="Initial / first percentage." />
            </label>
            <div className="relative">
              <input
                id="pp-p1"
                type="text"
                inputMode="decimal"
                className={`${inputClass} pr-8 ${errors.p1 ? 'border-rose-400' : ''}`}
                value={input.points.p1}
                placeholder="Enter first percentage"
                aria-invalid={Boolean(errors.p1)}
                onChange={(e) =>
                  onChange({
                    ...input,
                    points: { ...input.points, p1: e.target.value },
                  })
                }
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                %
              </span>
            </div>
            <FieldError message={errors.p1} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pp-p2">
              Percent #2
              <InfoTooltip label="Percent #2" text="Final / second percentage." />
            </label>
            <div className="relative">
              <input
                id="pp-p2"
                type="text"
                inputMode="decimal"
                className={`${inputClass} pr-8 ${errors.p2 ? 'border-rose-400' : ''}`}
                value={input.points.p2}
                placeholder="Enter second percentage"
                aria-invalid={Boolean(errors.p2)}
                onChange={(e) =>
                  onChange({
                    ...input,
                    points: { ...input.points, p2: e.target.value },
                  })
                }
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                %
              </span>
            </div>
            <FieldError message={errors.p2} />
          </div>
        </div>
      ) : null}

      {input.openMode === 'numeric' ? (
        <div className={`${cardClass} space-y-3`}>
          <h3 className="text-sm font-semibold text-accent">Numeric values</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="pp-iv">
                Initial value
              </label>
              <input
                id="pp-iv"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.initialValue ? 'border-rose-400' : ''}`}
                value={input.numeric.initialValue}
                placeholder="Value"
                onChange={(e) =>
                  onChange({
                    ...input,
                    numeric: {
                      ...input.numeric,
                      initialValue: e.target.value,
                    },
                  })
                }
              />
              <FieldError message={errors.initialValue} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pp-it">
                Initial total
              </label>
              <input
                id="pp-it"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.initialTotal ? 'border-rose-400' : ''}`}
                value={input.numeric.initialTotal}
                placeholder="Total"
                onChange={(e) =>
                  onChange({
                    ...input,
                    numeric: {
                      ...input.numeric,
                      initialTotal: e.target.value,
                    },
                  })
                }
              />
              <FieldError message={errors.initialTotal} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pp-fv">
                Final value
              </label>
              <input
                id="pp-fv"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.finalValue ? 'border-rose-400' : ''}`}
                value={input.numeric.finalValue}
                placeholder="Value"
                onChange={(e) =>
                  onChange({
                    ...input,
                    numeric: { ...input.numeric, finalValue: e.target.value },
                  })
                }
              />
              <FieldError message={errors.finalValue} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pp-ft">
                Final total
              </label>
              <input
                id="pp-ft"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.finalTotal ? 'border-rose-400' : ''}`}
                value={input.numeric.finalTotal}
                placeholder="Total"
                onChange={(e) =>
                  onChange({
                    ...input,
                    numeric: { ...input.numeric, finalTotal: e.target.value },
                  })
                }
              />
              <FieldError message={errors.finalTotal} />
            </div>
          </div>
        </div>
      ) : null}

      {input.openMode === 'convert' ? (
        <div className={`${cardClass} space-y-3`}>
          <h3 className="text-sm font-semibold text-accent">
            Convert PP / bps / decimal
          </h3>
          <div>
            <label className={labelClass} htmlFor="pp-from">
              Input unit
            </label>
            <select
              id="pp-from"
              className={inputClass}
              value={input.convert.from}
              onChange={(e) =>
                onChange({
                  ...input,
                  convert: {
                    ...input.convert,
                    from: e.target.value as 'pp' | 'bps' | 'decimal',
                  },
                })
              }
            >
              <option value="pp">Percentage points</option>
              <option value="bps">Basis points</option>
              <option value="decimal">Decimal</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="pp-amt">
              Amount
            </label>
            <input
              id="pp-amt"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.amount ? 'border-rose-400' : ''}`}
              value={input.convert.amount}
              placeholder="Enter amount"
              onChange={(e) =>
                onChange({
                  ...input,
                  convert: { ...input.convert, amount: e.target.value },
                })
              }
            />
            <FieldError message={errors.amount} />
          </div>
        </div>
      ) : null}

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {input.openMode === 'convert'
            ? 'Converted values'
            : 'Percentage point difference'}
        </p>
        {result ? (
          <>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {result.formattedPrimary}
              {result.primarySuffix}
            </p>
            {result.status !== 'result' ? (
              <p
                className={`mt-1 text-sm font-medium capitalize ${statusTone(result.status)}`}
              >
                {result.status === 'none'
                  ? 'No change'
                  : `Percentage point ${result.status}`}
              </p>
            ) : null}
            {result.formattedRelative != null ? (
              <p className="mt-1 text-sm text-accent">
                Relative change:{' '}
                <span className="font-semibold tabular-nums">
                  {result.formattedRelative}%
                </span>
              </p>
            ) : null}
            <p className="mt-2 text-sm text-accent">{result.explanation}</p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {result.secondaryLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter the required values to calculate.'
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
