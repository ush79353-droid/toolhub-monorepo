'use client';

import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  MAX_ROWS,
  MIN_ROWS,
  MODE_OPTIONS,
  PRECISION_OPTIONS,
  type AveragePercentageFieldErrors,
  type AveragePercentageInput,
  type AveragePercentageResult,
  type DecimalPrecision,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: AveragePercentageInput;
  errors: AveragePercentageFieldErrors;
  result: AveragePercentageResult | null;
  incomplete: boolean;
  onChange: (next: AveragePercentageInput) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AveragePercentageForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
  onAdd,
  onRemove,
}: Props) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const canRemove = input.rows.length > MIN_ROWS;
  const canAdd = input.rows.length < MAX_ROWS;

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <p className={labelClass}>Calculation method</p>
        <div className="flex flex-wrap gap-2">
          {MODE_OPTIONS.map((opt) => {
            const active = input.mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                className={`h-9 rounded-lg border px-3 text-xs font-medium ${
                  active
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-white text-accent hover:bg-muted/40'
                }`}
                aria-pressed={active}
                onClick={() => onChange({ ...input, mode: opt.id })}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-accent">Percentages</h3>
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-white px-2.5 text-xs font-medium text-accent hover:bg-muted/40 disabled:opacity-50"
            onClick={onAdd}
            disabled={!canAdd}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden />
            Add percentage
          </button>
        </div>

        {input.mode === 'weighted' ? (
          <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,1fr)_2.5rem] gap-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground sm:grid">
            <span>Percentage</span>
            <span>Weight</span>
            <span className="sr-only">Remove</span>
          </div>
        ) : null}

        <ul className="space-y-2.5">
          {input.rows.map((row, index) => {
            const rowErr = errors.rows?.[row.id];
            return (
              <li key={row.id}>
                <div
                  className={
                    input.mode === 'weighted'
                      ? 'grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_2.5rem] sm:items-start'
                      : 'grid grid-cols-[minmax(0,1fr)_2.5rem] items-start gap-2'
                  }
                >
                  <div>
                    <label
                      className={`${labelClass} sm:sr-only`}
                      htmlFor={`avg-pct-${row.id}`}
                    >
                      Percentage {index + 1}
                    </label>
                    <div className="relative">
                      <input
                        id={`avg-pct-${row.id}`}
                        type="text"
                        inputMode="decimal"
                        className={`${inputClass} pr-8 ${rowErr?.percentage ? 'border-rose-400' : ''}`}
                        value={row.percentage}
                        placeholder={`e.g. ${80 - index * 5}`}
                        aria-invalid={Boolean(rowErr?.percentage)}
                        onChange={(e) =>
                          onChange({
                            ...input,
                            rows: input.rows.map((r) =>
                              r.id === row.id
                                ? { ...r, percentage: e.target.value }
                                : r,
                            ),
                          })
                        }
                      />
                      <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                        %
                      </span>
                    </div>
                    <FieldError message={rowErr?.percentage} />
                  </div>

                  {input.mode === 'weighted' ? (
                    <div>
                      <label
                        className={`${labelClass} sm:sr-only`}
                        htmlFor={`avg-wt-${row.id}`}
                      >
                        Weight {index + 1}
                      </label>
                      <input
                        id={`avg-wt-${row.id}`}
                        type="text"
                        inputMode="decimal"
                        className={`${inputClass} ${rowErr?.weight ? 'border-rose-400' : ''}`}
                        value={row.weight}
                        placeholder="e.g. 20"
                        aria-invalid={Boolean(rowErr?.weight)}
                        onChange={(e) =>
                          onChange({
                            ...input,
                            rows: input.rows.map((r) =>
                              r.id === row.id
                                ? { ...r, weight: e.target.value }
                                : r,
                            ),
                          })
                        }
                      />
                      <FieldError message={rowErr?.weight} />
                    </div>
                  ) : null}

                  <button
                    type="button"
                    className="inline-flex h-11 w-10 items-center justify-center rounded-lg border border-border bg-white text-muted-foreground hover:bg-muted/40 hover:text-destructive disabled:opacity-40"
                    aria-label={`Remove percentage ${index + 1}`}
                    disabled={!canRemove}
                    onClick={() => onRemove(row.id)}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="rounded-xl border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-sm font-medium text-accent"
          aria-expanded={settingsOpen}
          onClick={() => setSettingsOpen((v) => !v)}
        >
          <span>Settings</span>
          {settingsOpen ? (
            <ChevronUp className="h-4 w-4" aria-hidden />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden />
          )}
        </button>
        {settingsOpen ? (
          <div className="space-y-3 border-t border-border px-3.5 pb-3.5 pt-3">
            <div>
              <label className={labelClass} htmlFor="avg-pct-precision">
                Decimal precision
                <InfoTooltip
                  label="Decimal precision"
                  text="Full-precision math runs internally; this only controls how many digits are shown in the result."
                />
              </label>
              <select
                id="avg-pct-precision"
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
            <label className="flex items-start gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-border"
                checked={input.allowOver100}
                onChange={(e) =>
                  onChange({ ...input, allowOver100: e.target.checked })
                }
              />
              <span>
                Allow percentages above 100%
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  Off by default. Turn on for growth rates or other extended-range values.
                </span>
              </span>
            </label>
          </div>
        ) : null}
      </div>

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Average percentage
        </p>
        {result ? (
          <>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {result.formattedAverage}%
            </p>
            <p className="mt-2 text-sm text-accent">{result.explanation}</p>
            <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
              {result.breakdownLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter at least two valid percentages to see the average.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>
    </div>
  );
}
