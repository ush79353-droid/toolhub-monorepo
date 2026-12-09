'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { formatFixed, MODEL_NOTE } from './calculation';
import { DoublingTimeChart } from './DoublingTimeChart';
import {
  MODE_OPTIONS,
  MODEL_OPTIONS,
  PERIOD_OPTIONS,
  PRECISION_OPTIONS,
  type DecimalPrecision,
  type DoublingTimeFieldErrors,
  type DoublingTimeInput,
  type DoublingTimeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;
const cardClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: DoublingTimeInput;
  errors: DoublingTimeFieldErrors;
  result: DoublingTimeResult | null;
  incomplete: boolean;
  onChange: (next: DoublingTimeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DoublingTimeForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const set = (patch: Partial<DoublingTimeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <p className={labelClass}>Mode</p>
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
                onClick={() => set({ mode: opt.id })}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className={labelClass}>Growth model</p>
        <div className="flex flex-wrap gap-2">
          {MODEL_OPTIONS.map((opt) => {
            const active = input.model === opt.id;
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
                onClick={() => set({ model: opt.id })}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`${cardClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Increase</h3>

        {input.mode === 'doubling-time' ? (
          <div>
            <label className={labelClass} htmlFor="dbl-rate">
              Growth rate
              <InfoTooltip
                label="Growth rate"
                text="Percent growth per selected period. Converted to decimal r before applying the doubling formula."
              />
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="dbl-rate"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.growthRatePercent ? 'border-rose-400' : ''}`}
                value={input.growthRatePercent}
                placeholder="e.g. 8"
                aria-invalid={Boolean(errors.growthRatePercent)}
                onChange={(e) => set({ growthRatePercent: e.target.value })}
              />
              <select
                className={`${selectClass} sm:max-w-[180px]`}
                value={input.period}
                aria-label="Growth period"
                onChange={(e) =>
                  set({
                    period: e.target.value as DoublingTimeInput['period'],
                  })
                }
              >
                {PERIOD_OPTIONS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.growthRatePercent} />
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="dbl-time-in">
              Doubling time
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="dbl-time-in"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.doublingTime ? 'border-rose-400' : ''}`}
                value={input.doublingTime}
                placeholder="e.g. 10"
                aria-invalid={Boolean(errors.doublingTime)}
                onChange={(e) => set({ doublingTime: e.target.value })}
              />
              <select
                className={`${selectClass} sm:max-w-[180px]`}
                value={input.period}
                aria-label="Time period unit"
                onChange={(e) =>
                  set({
                    period: e.target.value as DoublingTimeInput['period'],
                  })
                }
              >
                {PERIOD_OPTIONS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.unit}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.doublingTime} />
          </div>
        )}

        <div>
          <label className={labelClass} htmlFor="dbl-precision">
            Decimal precision
          </label>
          <select
            id="dbl-precision"
            className={selectClass}
            value={input.precision}
            onChange={(e) =>
              set({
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
      </div>

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {input.mode === 'doubling-time' ? 'Doubling time' : 'Growth rate'}
        </p>
        {result ? (
          <>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {input.mode === 'doubling-time'
                ? `${result.formattedDoublingTime} ${result.periodUnit}`
                : `${result.formattedGrowthRatePercent}%`}
            </p>
            <p className="mt-2 text-sm text-accent">{result.explanation}</p>
            {input.mode === 'growth-rate' ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Doubling time used: {result.formattedDoublingTime}{' '}
                {result.periodUnit}
              </p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                Growth rate: {result.formattedGrowthRatePercent}%
              </p>
            )}
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? input.mode === 'doubling-time'
                ? 'Enter a positive growth rate to calculate doubling time.'
                : 'Enter a positive doubling time to calculate the required growth rate.'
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
            <span>Calculation steps</span>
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

      <div className={`${cardClass} space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-accent">
            Doubling time visualization
          </h3>
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showChart}
              onChange={(e) => set({ showChart: e.target.checked })}
            />
            Show chart
          </label>
        </div>

        <div>
          <label className={labelClass} htmlFor="dbl-initial">
            Initial amount
          </label>
          <input
            id="dbl-initial"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.initialAmount ? 'border-rose-400' : ''}`}
            value={input.initialAmount}
            placeholder="e.g. 100"
            aria-invalid={Boolean(errors.initialAmount)}
            onChange={(e) => set({ initialAmount: e.target.value })}
          />
          <FieldError message={errors.initialAmount} />
        </div>

        {result ? (
          <ul className="space-y-1 text-xs text-muted-foreground">
            {result.projections.map((p) => (
              <li key={`${p.time}-${p.amount}`}>
                {p.time === 0
                  ? `Initial: ${formatFixed(p.amount, input.precision)}`
                  : Math.abs(p.time - result.doublingTime) < 1e-9
                    ? `After ≈ ${result.formattedDoublingTime} ${result.periodUnit}: ${formatFixed(p.amount, input.precision)} (≈ double)`
                    : `After ${formatFixed(p.time, Math.min(input.precision, 2) as DecimalPrecision)} ${result.periodUnit}: ${formatFixed(p.amount, input.precision)}`}
              </li>
            ))}
          </ul>
        ) : null}

        {input.showChart && result ? (
          <DoublingTimeChart
            points={result.chartPoints}
            doublingTime={result.doublingTime}
            initialAmount={result.initialAmount}
            periodUnit={result.periodUnit}
          />
        ) : null}
      </div>
    </div>
  );
}
