'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatMoney, roundN } from './calculation';
import {
  MEASURE_TYPES,
  WEIGHT_UNITS,
  type MeasureType,
  type ProductOptionFields,
  type ProductOptionResult,
  type PricePerPoundFieldErrors,
  type PricePerPoundInput,
  type PricePerPoundResult,
  type WeightUnit,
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
  pricePerUnitWeight,
  pricePerPound,
  onChange,
}: {
  title: string;
  prefix: 'optionA' | 'optionB';
  value: ProductOptionFields;
  errors: PricePerPoundFieldErrors;
  pricePerUnitWeight: number | null;
  pricePerPound: number | null;
  onChange: (next: ProductOptionFields) => void;
}) {
  const set = (patch: Partial<ProductOptionFields>) =>
    onChange({ ...value, ...patch });

  return (
    <div className={cardClass}>
      <h3 className="text-[15px] font-semibold text-accent">{title}</h3>

      <div>
        <label className={labelClass} htmlFor={`${prefix}-weight`}>
          Weight
        </label>
        <div className="flex gap-2">
          <div
            className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors[`${prefix}.weight`] ? 'border-rose-400' : ''
            }`}
          >
            <input
              id={`${prefix}-weight`}
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={value.weight}
              placeholder="e.g. 10"
              onChange={(e) => set({ weight: e.target.value })}
              aria-invalid={Boolean(errors[`${prefix}.weight`])}
            />
          </div>
          <select
            aria-label={`${title} weight unit`}
            className={`${selectClass} w-[4.5rem]`}
            value={value.weightUnit}
            onChange={(e) =>
              set({ weightUnit: e.target.value as WeightUnit })
            }
          >
            {WEIGHT_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors[`${prefix}.weight`]} />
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
              placeholder="e.g. 40"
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
          Price per weight
        </p>
        {pricePerUnitWeight != null && pricePerPound != null ? (
          <>
            <p className="mt-1 text-lg font-semibold tabular-nums text-primary">
              {formatMoney(pricePerPound, value.currency)}
              <span className="ml-1 text-sm font-medium text-muted-foreground">
                / 1 lb
              </span>
            </p>
            {value.weightUnit !== 'lb' ? (
              <p className="mt-1 text-xs text-muted-foreground">
                {formatMoney(pricePerUnitWeight, value.currency)} /{' '}
                {value.weightUnit}
              </p>
            ) : null}
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            Enter weight and cost to see the rate.
          </p>
        )}
      </div>
    </div>
  );
}

interface Props {
  input: PricePerPoundInput;
  errors: PricePerPoundFieldErrors;
  optionA: ProductOptionResult | null;
  optionB: ProductOptionResult | null;
  result: PricePerPoundResult | null;
  onChange: (next: PricePerPoundInput) => void;
}

export function PricePerPoundForm({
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

      <div className={cardClass}>
        <label className={labelClass} htmlFor="ppp-type">
          Type
        </label>
        <select
          id="ppp-type"
          className={`${selectClass} w-full`}
          value={input.measureType}
          onChange={(e) =>
            onChange({
              ...input,
              measureType: e.target.value as MeasureType,
            })
          }
        >
          {MEASURE_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          Weight-based unit pricing (avoirdupois pounds—not fluid volume).
        </p>
      </div>

      <OptionCard
        title="Option A"
        prefix="optionA"
        value={input.optionA}
        errors={errors}
        pricePerUnitWeight={optionA?.pricePerUnitWeight ?? null}
        pricePerPound={optionA?.pricePerPound ?? null}
        onChange={(next) => onChange({ ...input, optionA: next })}
      />
      <OptionCard
        title="Option B"
        prefix="optionB"
        value={input.optionB}
        errors={errors}
        pricePerUnitWeight={optionB?.pricePerUnitWeight ?? null}
        pricePerPound={optionB?.pricePerPound ?? null}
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
                Both options have the same price per pound.
              </p>
            ) : (
              <>
                <p className="font-medium">
                  Option {result.cheaperOption} is cheaper.
                </p>
                <p>
                  You save{' '}
                  <strong className="tabular-nums text-primary">
                    {formatMoney(result.savingsPerPound, result.currency)}
                  </strong>{' '}
                  / lb
                  {result.savingsPercentage != null ? (
                    <span className="text-muted-foreground">
                      {' '}
                      ({roundN(result.savingsPercentage, 2)}%)
                    </span>
                  ) : (
                    <span className="text-muted-foreground">
                      {' '}
                      (percentage undefined when cheaper price is zero)
                    </span>
                  )}
                </p>
              </>
            )}
            <p className="text-xs text-muted-foreground">
              Compared on a per-pound basis after converting weight units when
              needed—not by total purchase price.
            </p>
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Complete both Option A and Option B with the same currency to see
            which product is cheaper per pound.
          </p>
        )}
      </div>
    </div>
  );
}
