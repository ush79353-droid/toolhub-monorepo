'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatMoney, roundN } from './calculation';
import {
  LAND_AREA_UNITS,
  type LandAreaUnit,
  type LandOptionFields,
  type LandOptionResult,
  type PricePerAcreFieldErrors,
  type PricePerAcreInput,
  type PricePerAcreResult,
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
  pricePerUnitArea,
  pricePerAcre,
  onChange,
}: {
  title: string;
  prefix: 'optionA' | 'optionB';
  value: LandOptionFields;
  errors: PricePerAcreFieldErrors;
  pricePerUnitArea: number | null;
  pricePerAcre: number | null;
  onChange: (next: LandOptionFields) => void;
}) {
  const set = (patch: Partial<LandOptionFields>) =>
    onChange({ ...value, ...patch });

  return (
    <div className={cardClass}>
      <h3 className="text-[15px] font-semibold text-accent">{title}</h3>

      <div>
        <label className={labelClass} htmlFor={`${prefix}-area`}>
          Land area
        </label>
        <div className="flex gap-2">
          <div
            className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors[`${prefix}.area`] ? 'border-rose-400' : ''
            }`}
          >
            <input
              id={`${prefix}-area`}
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={value.area}
              placeholder="e.g. 26"
              onChange={(e) => set({ area: e.target.value })}
              aria-invalid={Boolean(errors[`${prefix}.area`])}
            />
          </div>
          <select
            aria-label={`${title} land area unit`}
            className={`${selectClass} w-[5.5rem]`}
            value={value.areaUnit}
            onChange={(e) =>
              set({ areaUnit: e.target.value as LandAreaUnit })
            }
          >
            {LAND_AREA_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors[`${prefix}.area`]} />
      </div>

      <div>
        <label className={labelClass} htmlFor={`${prefix}-cost`}>
          Total cost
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
              placeholder="e.g. 309900"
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
          Price per unit area
        </p>
        {pricePerUnitArea != null && pricePerAcre != null ? (
          <>
            <p className="mt-1 text-lg font-semibold tabular-nums text-primary">
              {formatMoney(pricePerAcre, value.currency)}
              <span className="ml-1 text-sm font-medium text-muted-foreground">
                / acre
              </span>
            </p>
            {value.areaUnit !== 'acre' ? (
              <p className="mt-1 text-xs text-muted-foreground">
                {formatMoney(pricePerUnitArea, value.currency)} /{' '}
                {LAND_AREA_UNITS.find((u) => u.value === value.areaUnit)
                  ?.label ?? value.areaUnit}
              </p>
            ) : null}
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            Enter land area and total cost to see the rate.
          </p>
        )}
      </div>
    </div>
  );
}

interface Props {
  input: PricePerAcreInput;
  errors: PricePerAcreFieldErrors;
  optionA: LandOptionResult | null;
  optionB: LandOptionResult | null;
  result: PricePerAcreResult | null;
  onChange: (next: PricePerAcreInput) => void;
}

export function PricePerAcreForm({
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
        title="Land option A"
        prefix="optionA"
        value={input.optionA}
        errors={errors}
        pricePerUnitArea={optionA?.pricePerUnitArea ?? null}
        pricePerAcre={optionA?.pricePerAcre ?? null}
        onChange={(next) => onChange({ ...input, optionA: next })}
      />
      <OptionCard
        title="Land option B"
        prefix="optionB"
        value={input.optionB}
        errors={errors}
        pricePerUnitArea={optionB?.pricePerUnitArea ?? null}
        pricePerAcre={optionB?.pricePerAcre ?? null}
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
                Both land options have the same price per acre.
              </p>
            ) : (
              <>
                <p className="font-medium">
                  Land Option {result.cheaperOption} is cheaper.
                </p>
                <p>
                  You save{' '}
                  <strong className="tabular-nums text-primary">
                    {formatMoney(result.savingsPerAcre, result.currency)}
                  </strong>{' '}
                  / acre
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
              Compared on a per-acre basis after converting area units when
              needed—not by total purchase price.
            </p>
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Complete both Land Option A and Land Option B with the same currency
            to see which property is cheaper per acre.
          </p>
        )}
      </div>
    </div>
  );
}
