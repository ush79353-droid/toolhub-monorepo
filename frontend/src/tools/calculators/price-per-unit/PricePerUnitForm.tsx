'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import {
  formatMoney,
  roundN,
  savingsInUnit,
  unitLabel,
} from './calculation';
import {
  MEASURE_KINDS,
  quantityLabel,
  unitsForKind,
  withKind,
  type MeasureKind,
  type MeasureUnit,
  type ProductOptionFields,
  type ProductOptionResult,
  type PricePerUnitFieldErrors,
  type PricePerUnitInput,
  type PricePerUnitResult,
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
  kind,
  value,
  errors,
  pricePerUnit,
  onChange,
}: {
  title: string;
  prefix: 'optionA' | 'optionB';
  kind: MeasureKind;
  value: ProductOptionFields;
  errors: PricePerUnitFieldErrors;
  pricePerUnit: number | null;
  onChange: (next: ProductOptionFields) => void;
}) {
  const set = (patch: Partial<ProductOptionFields>) =>
    onChange({ ...value, ...patch });
  const units = unitsForKind(kind);

  return (
    <div className={cardClass}>
      <h3 className="text-[15px] font-semibold text-accent">{title}</h3>

      <div>
        <label className={labelClass} htmlFor={`${prefix}-qty`}>
          {quantityLabel(kind)}
        </label>
        <div className="flex gap-2">
          <div
            className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors[`${prefix}.quantity`] ? 'border-rose-400' : ''
            }`}
          >
            <input
              id={`${prefix}-qty`}
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={value.quantity}
              placeholder="e.g. 10"
              onChange={(e) => set({ quantity: e.target.value })}
              aria-invalid={Boolean(errors[`${prefix}.quantity`])}
            />
          </div>
          <select
            aria-label={`${title} unit`}
            className={`${selectClass} min-w-[5.5rem]`}
            value={value.unit}
            onChange={(e) =>
              set({ unit: e.target.value as MeasureUnit })
            }
          >
            {units.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors[`${prefix}.quantity`]} />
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
              placeholder="e.g. 8.40"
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
          Unit price
        </p>
        {pricePerUnit != null ? (
          <p className="mt-1 text-lg font-semibold tabular-nums text-primary">
            {formatMoney(pricePerUnit, value.currency)}
            <span className="ml-1 text-sm font-medium text-muted-foreground">
              / {unitLabel(value.unit, kind)}
            </span>
          </p>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            Enter quantity and cost to see the rate.
          </p>
        )}
      </div>
    </div>
  );
}

interface Props {
  input: PricePerUnitInput;
  errors: PricePerUnitFieldErrors;
  optionA: ProductOptionResult | null;
  optionB: ProductOptionResult | null;
  result: PricePerUnitResult | null;
  onChange: (next: PricePerUnitInput) => void;
}

export function PricePerUnitForm({
  input,
  errors,
  optionA,
  optionB,
  result,
  onChange,
}: Props) {
  const savingsUnit = result
    ? unitLabel(result.optionA.unit, result.kind)
    : '';
  const savingsAmt =
    result != null
      ? savingsInUnit(
          result.savingsPerBase,
          result.optionA.unit,
          result.kind
        )
      : null;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{CURRENCY_DENOMINATION_NOTE}</p>

      <div className={cardClass}>
        <label className={labelClass} htmlFor="ppu-type">
          Type
        </label>
        <select
          id="ppu-type"
          className={`${selectClass} w-full`}
          value={input.kind}
          onChange={(e) =>
            onChange(withKind(input, e.target.value as MeasureKind))
          }
        >
          {MEASURE_KINDS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          Compare two products using the same measurement type. Do not mix
          weight with volume, length, area, or item counts.
        </p>
      </div>

      <OptionCard
        title="Option A"
        prefix="optionA"
        kind={input.kind}
        value={input.optionA}
        errors={errors}
        pricePerUnit={optionA?.pricePerUnit ?? null}
        onChange={(next) => onChange({ ...input, optionA: next })}
      />
      <OptionCard
        title="Option B"
        prefix="optionB"
        kind={input.kind}
        value={input.optionB}
        errors={errors}
        pricePerUnit={optionB?.pricePerUnit ?? null}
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
                Both options have the same unit price.
              </p>
            ) : (
              <>
                <p className="font-medium">
                  Option {result.cheaperOption} is cheaper.
                </p>
                <p>
                  You save{' '}
                  <strong className="tabular-nums text-primary">
                    {savingsAmt != null && Number.isFinite(savingsAmt)
                      ? formatMoney(savingsAmt, result.currency)
                      : '—'}
                  </strong>{' '}
                  / {savingsUnit}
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
              Compared on a normalized unit-price basis—not by total purchase
              price.
            </p>
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Complete both Option A and Option B with the same currency and
            measurement type to see which is cheaper per unit.
          </p>
        )}
      </div>
    </div>
  );
}
