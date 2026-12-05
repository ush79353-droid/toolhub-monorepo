'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatMoney, roundN } from './calculation';
import {
  DISTANCE_UNITS,
  type CostOptionFields,
  type CostOptionResult,
  type CostPerMileFieldErrors,
  type CostPerMileInput,
  type CostPerMileResult,
  type DistanceUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-3 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function OptionCard({
  title,
  prefix,
  value,
  errors,
  pricePerDistance,
  onChange,
}: {
  title: string;
  prefix: 'optionA' | 'optionB';
  value: CostOptionFields;
  errors: CostPerMileFieldErrors;
  pricePerDistance: number | null;
  onChange: (next: CostOptionFields) => void;
}) {
  const set = (patch: Partial<CostOptionFields>) =>
    onChange({ ...value, ...patch });

  return (
    <div className={cardClass}>
      <h3 className="text-[15px] font-semibold text-accent">{title}</h3>

      <div>
        <label className={labelClass} htmlFor={`${prefix}-distance`}>
          Distance
        </label>
        <div className="flex gap-2">
          <div
            className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors[`${prefix}.distance`] ? 'border-rose-400' : ''
            }`}
          >
            <input
              id={`${prefix}-distance`}
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={value.distance}
              placeholder="e.g. 350"
              onChange={(e) => set({ distance: e.target.value })}
              aria-invalid={Boolean(errors[`${prefix}.distance`])}
            />
          </div>
          <select
            aria-label={`${title} distance unit`}
            className={`${selectClass} w-[4.5rem]`}
            value={value.distanceUnit}
            onChange={(e) =>
              set({ distanceUnit: e.target.value as DistanceUnit })
            }
          >
            {DISTANCE_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors[`${prefix}.distance`]} />
      </div>

      <div>
        <label className={labelClass} htmlFor={`${prefix}-cost`}>
          Cost
        </label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <div
            className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors[`${prefix}.cost`] ? 'border-rose-400' : ''
            }`}
          >
            <input
              id={`${prefix}-cost`}
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={value.cost}
              placeholder="e.g. 175"
              onChange={(e) => set({ cost: e.target.value })}
              aria-invalid={Boolean(errors[`${prefix}.cost`])}
            />
          </div>
          <div className="sm:w-40">
            <CurrencySelect
              id={`${prefix}-currency`}
              value={value.currency}
              onChange={(currency: SupportedCurrency) => set({ currency })}
              aria-label={`${title} currency`}
              showDenominationNote={false}
            />
          </div>
        </div>
        <FieldError message={errors[`${prefix}.cost`]} />
      </div>

      <div
        className="rounded-xl border border-border bg-muted/20 px-3 py-3"
        aria-live="polite"
      >
        <p className="text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
          Price per distance
        </p>
        {pricePerDistance != null ? (
          <p className="mt-1 text-lg font-semibold tabular-nums text-primary">
            {formatMoney(pricePerDistance, value.currency)}
            <span className="ml-1 text-sm font-medium text-muted-foreground">
              / {value.distanceUnit}
            </span>
          </p>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            Enter distance and cost to see the rate.
          </p>
        )}
      </div>
    </div>
  );
}

interface Props {
  input: CostPerMileInput;
  errors: CostPerMileFieldErrors;
  optionA: CostOptionResult | null;
  optionB: CostOptionResult | null;
  result: CostPerMileResult | null;
  onChange: (next: CostPerMileInput) => void;
}

export function CostPerMileForm({
  input,
  errors,
  optionA,
  optionB,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{CURRENCY_DENOMINATION_NOTE}</p>

      <OptionCard
        title="Option A"
        prefix="optionA"
        value={input.optionA}
        errors={errors}
        pricePerDistance={optionA?.pricePerDistance ?? null}
        onChange={(next) => onChange({ ...input, optionA: next })}
      />
      <OptionCard
        title="Option B"
        prefix="optionB"
        value={input.optionB}
        errors={errors}
        pricePerDistance={optionB?.pricePerDistance ?? null}
        onChange={(next) => onChange({ ...input, optionB: next })}
      />

      <div className={cardClass} aria-live="polite">
        <h3 className="text-[15px] font-semibold text-accent">
          Which one is cheaper?
        </h3>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            {result.cheaperOption === 'equal' ? (
              <p className="font-medium">
                Both options have the same cost per mile.
              </p>
            ) : (
              <>
                <p className="font-medium">
                  Option {result.cheaperOption} is cheaper.
                </p>
                <p>
                  You save{' '}
                  <strong className="tabular-nums text-primary">
                    {formatMoney(result.savingsPerMile, result.currency)}
                  </strong>{' '}
                  / mi
                  <span className="text-muted-foreground">
                    {' '}
                    ({roundN(result.savingsPercentage, 2)}%)
                  </span>
                </p>
              </>
            )}
            <p className="text-xs text-muted-foreground">
              Compared on a per-mile basis after converting km when needed.
            </p>
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Complete both Option A and Option B with the same currency to see
            which trip is cheaper per mile.
          </p>
        )}
      </div>
    </div>
  );
}
