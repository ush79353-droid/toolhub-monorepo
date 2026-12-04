'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatMoney } from './calculation';
import {
  DURATION_UNITS,
  type CostPerMinuteFieldErrors,
  type CostPerMinuteInput,
  type CostPerMinuteResult,
  type DurationUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: CostPerMinuteInput;
  errors: CostPerMinuteFieldErrors;
  result: CostPerMinuteResult | null;
  onChange: (next: CostPerMinuteInput) => void;
}

export function CostPerMinuteForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CostPerMinuteInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{CURRENCY_DENOMINATION_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="cpm-duration">
          Duration
        </label>
        <div className="flex gap-2">
          <div
            className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors.duration ? 'border-rose-400' : ''
            }`}
          >
            <input
              id="cpm-duration"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.duration}
              placeholder="e.g. 60"
              onChange={(e) => set({ duration: e.target.value })}
              aria-invalid={Boolean(errors.duration)}
            />
          </div>
          <select
            aria-label="Duration unit"
            className={`${selectClass} w-[4.75rem]`}
            value={input.durationUnit}
            onChange={(e) =>
              set({ durationUnit: e.target.value as DurationUnit })
            }
          >
            {DURATION_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.duration} />
      </div>

      <div>
        <label className={labelClass} htmlFor="cpm-cost">
          Cost
        </label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <div
            className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors.cost ? 'border-rose-400' : ''
            }`}
          >
            <input
              id="cpm-cost"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.cost}
              placeholder="e.g. 40"
              onChange={(e) => set({ cost: e.target.value })}
              aria-invalid={Boolean(errors.cost)}
            />
          </div>
          <div className="sm:w-40">
            <CurrencySelect
              id="cpm-currency"
              value={input.currency}
              onChange={(currency: SupportedCurrency) => set({ currency })}
              aria-label="Currency"
              showDenominationNote={false}
            />
          </div>
        </div>
        <FieldError message={errors.cost} />
      </div>

      <div
        className="rounded-xl border border-border bg-muted/20 px-3 py-3"
        aria-live="polite"
      >
        <p className="text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
          Cost per duration
        </p>
        {result ? (
          <p className="mt-1 text-lg font-semibold tabular-nums text-primary">
            {formatMoney(result.costPerSelectedUnit, result.currency)}
            <span className="ml-1 text-sm font-medium text-muted-foreground">
              / {result.durationUnit}
            </span>
          </p>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            Enter duration and cost to see the rate.
          </p>
        )}
      </div>
    </div>
  );
}
