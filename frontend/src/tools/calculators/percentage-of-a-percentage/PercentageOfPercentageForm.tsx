'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  MODE_META,
  PRECISION_OPTIONS,
  type ChangeDirection,
  type DecimalPrecision,
  type PercentageOfPercentageFieldErrors,
  type PercentageOfPercentageInput,
  type PercentageOfPercentageResult,
  type PopMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const cardClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';

interface Props {
  input: PercentageOfPercentageInput;
  errors: PercentageOfPercentageFieldErrors;
  result: PercentageOfPercentageResult | null;
  incomplete: boolean;
  onChange: (next: PercentageOfPercentageInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PercentageOfPercentageForm({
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
        <label className={labelClass} htmlFor="pop-mode">
          Calculation type
        </label>
        <select
          id="pop-mode"
          className={inputClass}
          value={input.openMode}
          onChange={(e) =>
            onChange({ ...input, openMode: e.target.value as PopMode })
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
        <label className={labelClass} htmlFor="pop-precision">
          Decimal precision
        </label>
        <select
          id="pop-precision"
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

      {input.openMode === 'of-percentage' ? (
        <div className={`${cardClass} space-y-3`}>
          <h3 className="text-sm font-semibold text-accent">
            Percentage of a percentage
          </h3>
          <div>
            <label className={labelClass} htmlFor="pop-p1">
              First percentage
              <InfoTooltip
                label="First percentage"
                text="The first percent in P₁ × P₂ / 100."
              />
            </label>
            <div className="relative">
              <input
                id="pop-p1"
                type="text"
                inputMode="decimal"
                className={`${inputClass} pr-8 ${errors.p1 ? 'border-rose-400' : ''}`}
                value={input.ofPercentage.p1}
                placeholder="Enter first percentage"
                aria-invalid={Boolean(errors.p1)}
                onChange={(e) =>
                  onChange({
                    ...input,
                    ofPercentage: {
                      ...input.ofPercentage,
                      p1: e.target.value,
                    },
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
            <label className={labelClass} htmlFor="pop-p2">
              Second percentage
              <InfoTooltip
                label="Second percentage"
                text="The second percent in P₁ × P₂ / 100."
              />
            </label>
            <div className="relative">
              <input
                id="pop-p2"
                type="text"
                inputMode="decimal"
                className={`${inputClass} pr-8 ${errors.p2 ? 'border-rose-400' : ''}`}
                value={input.ofPercentage.p2}
                placeholder="Enter second percentage"
                aria-invalid={Boolean(errors.p2)}
                onChange={(e) =>
                  onChange({
                    ...input,
                    ofPercentage: {
                      ...input.ofPercentage,
                      p2: e.target.value,
                    },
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

      {input.openMode === 'of-value' ? (
        <div className={`${cardClass} space-y-3`}>
          <h3 className="text-sm font-semibold text-accent">
            Percentage of a value
          </h3>
          <div>
            <label className={labelClass} htmlFor="pop-pct">
              Percentage
              <InfoTooltip
                label="Percentage"
                text="Percent of the original value to compute."
              />
            </label>
            <div className="relative">
              <input
                id="pop-pct"
                type="text"
                inputMode="decimal"
                className={`${inputClass} pr-8 ${errors.percent ? 'border-rose-400' : ''}`}
                value={input.ofValue.percent}
                placeholder="Enter percentage"
                aria-invalid={Boolean(errors.percent)}
                onChange={(e) =>
                  onChange({
                    ...input,
                    ofValue: { ...input.ofValue, percent: e.target.value },
                  })
                }
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                %
              </span>
            </div>
            <FieldError message={errors.percent} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pop-val">
              Original value
              <InfoTooltip
                label="Original value"
                text="Numerical quantity to take a percentage of."
              />
            </label>
            <input
              id="pop-val"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.value ? 'border-rose-400' : ''}`}
              value={input.ofValue.value}
              placeholder="Enter original value"
              aria-invalid={Boolean(errors.value)}
              onChange={(e) =>
                onChange({
                  ...input,
                  ofValue: { ...input.ofValue, value: e.target.value },
                })
              }
            />
            <FieldError message={errors.value} />
          </div>
        </div>
      ) : null}

      {input.openMode === 'successive' ? (
        <div className={`${cardClass} space-y-3`}>
          <h3 className="text-sm font-semibold text-accent">
            Successive percentage changes
          </h3>
          <div>
            <label className={labelClass} htmlFor="pop-s-val">
              Original value
            </label>
            <input
              id="pop-s-val"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.value ? 'border-rose-400' : ''}`}
              value={input.successive.value}
              placeholder="Enter original value"
              aria-invalid={Boolean(errors.value)}
              onChange={(e) =>
                onChange({
                  ...input,
                  successive: { ...input.successive, value: e.target.value },
                })
              }
            />
            <FieldError message={errors.value} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="pop-dir1">
                First change
              </label>
              <select
                id="pop-dir1"
                className={inputClass}
                value={input.successive.dir1}
                onChange={(e) =>
                  onChange({
                    ...input,
                    successive: {
                      ...input.successive,
                      dir1: e.target.value as ChangeDirection,
                    },
                  })
                }
              >
                <option value="increase">Increase</option>
                <option value="decrease">Decrease</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="pop-sp1">
                First %
              </label>
              <div className="relative">
                <input
                  id="pop-sp1"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-8 ${errors.p1 ? 'border-rose-400' : ''}`}
                  value={input.successive.p1}
                  placeholder="%"
                  aria-invalid={Boolean(errors.p1)}
                  onChange={(e) =>
                    onChange({
                      ...input,
                      successive: {
                        ...input.successive,
                        p1: e.target.value,
                      },
                    })
                  }
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  %
                </span>
              </div>
              <FieldError message={errors.p1} />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="pop-dir2">
                Second change
              </label>
              <select
                id="pop-dir2"
                className={inputClass}
                value={input.successive.dir2}
                onChange={(e) =>
                  onChange({
                    ...input,
                    successive: {
                      ...input.successive,
                      dir2: e.target.value as ChangeDirection,
                    },
                  })
                }
              >
                <option value="increase">Increase</option>
                <option value="decrease">Decrease</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="pop-sp2">
                Second %
              </label>
              <div className="relative">
                <input
                  id="pop-sp2"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-8 ${errors.p2 ? 'border-rose-400' : ''}`}
                  value={input.successive.p2}
                  placeholder="%"
                  aria-invalid={Boolean(errors.p2)}
                  onChange={(e) =>
                    onChange({
                      ...input,
                      successive: {
                        ...input.successive,
                        p2: e.target.value,
                      },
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
        </div>
      ) : null}

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {input.openMode === 'of-percentage'
            ? 'Cumulative percentage'
            : input.openMode === 'of-value'
              ? 'Percentage amount'
              : 'Final value'}
        </p>
        {result ? (
          <>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {result.formattedPrimary}
              {result.primarySuffix}
            </p>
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
              ? 'Enter all required values to calculate.'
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
