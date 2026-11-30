'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  MEASURE_KIND_LABELS,
  compareTargets,
  defaultUnit,
  unitsForKind,
  type DiscountType,
  type MeasureKind,
  type MeasureUnit,
  type ProductOptionInput,
  type TaxMode,
  type UnitPriceFieldErrors,
  type UnitPriceInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

function ProductFields({
  title,
  prefix,
  value,
  errors,
  kind,
  onChange,
}: {
  title: string;
  prefix: 'optionA' | 'optionB';
  value: ProductOptionInput;
  errors: UnitPriceFieldErrors;
  kind: MeasureKind;
  onChange: (next: ProductOptionInput) => void;
}) {
  const set = (patch: Partial<ProductOptionInput>) =>
    onChange({ ...value, ...patch });
  const units = unitsForKind(kind);

  return (
    <section className={sectionClass}>
      <h3 className="text-sm font-semibold text-accent">{title}</h3>
      <div className="mt-3 space-y-3">
        <div>
          <label className={labelClass} htmlFor={`${prefix}-name`}>
            Product name (optional)
          </label>
          <FieldShell>
            <input
              id={`${prefix}-name`}
              className={inputClass}
              value={value.name}
              onChange={(e) => set({ name: e.target.value })}
            />
          </FieldShell>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor={`${prefix}-qty`}>
              Quantity per package
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors[`${prefix}.quantity`]}>
                <input
                  id={`${prefix}-qty`}
                  className={inputClass}
                  inputMode="decimal"
                  value={value.quantity}
                  onChange={(e) => set({ quantity: e.target.value })}
                />
              </FieldShell>
              <select
                aria-label={`${title} unit`}
                className={`${selectClass} w-28 shrink-0`}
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
            {errors[`${prefix}.quantity`] ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors[`${prefix}.quantity`]}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor={`${prefix}-price`}>
              Total package price
            </label>
            <FieldShell error={errors[`${prefix}.price`]}>
              <input
                id={`${prefix}-price`}
                className={inputClass}
                inputMode="decimal"
                value={value.price}
                onChange={(e) => set({ price: e.target.value })}
              />
            </FieldShell>
            {errors[`${prefix}.price`] ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors[`${prefix}.price`]}
              </p>
            ) : null}
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor={`${prefix}-pkg`}>
            Number of packages
          </label>
          <FieldShell error={errors[`${prefix}.packages`]}>
            <input
              id={`${prefix}-pkg`}
              className={inputClass}
              inputMode="decimal"
              value={value.packages}
              onChange={(e) => set({ packages: e.target.value })}
            />
          </FieldShell>
        </div>

        <div>
          <label className={labelClass} htmlFor={`${prefix}-disc`}>
            Discount
          </label>
          <select
            id={`${prefix}-disc`}
            className={selectClass}
            value={value.discountType}
            onChange={(e) =>
              set({ discountType: e.target.value as DiscountType })
            }
          >
            <option value="none">No discount</option>
            <option value="percent">Percentage discount</option>
            <option value="fixed">Fixed amount discount</option>
            <option value="bogo">Buy X Get Y Free</option>
            <option value="coupon">Coupon discount</option>
          </select>
        </div>
        {value.discountType === 'percent' ||
        value.discountType === 'fixed' ? (
          <FieldShell error={errors[`${prefix}.discountValue`]}>
            <input
              className={inputClass}
              inputMode="decimal"
              value={value.discountValue}
              onChange={(e) => set({ discountValue: e.target.value })}
              aria-label="Discount value"
            />
            <span className="pr-3 text-xs text-muted-foreground">
              {value.discountType === 'percent' ? '%' : ''}
            </span>
          </FieldShell>
        ) : null}
        {value.discountType === 'coupon' ? (
          <FieldShell error={errors[`${prefix}.discountValue`]}>
            <input
              className={inputClass}
              inputMode="decimal"
              value={value.coupon}
              onChange={(e) => set({ coupon: e.target.value })}
              aria-label="Coupon amount"
            />
          </FieldShell>
        ) : null}
        {value.discountType === 'bogo' ? (
          <div className="grid grid-cols-2 gap-2">
            <FieldShell>
              <input
                className={inputClass}
                inputMode="numeric"
                value={value.bogoBuy}
                onChange={(e) => set({ bogoBuy: e.target.value })}
                aria-label="Buy X"
              />
            </FieldShell>
            <FieldShell>
              <input
                className={inputClass}
                inputMode="numeric"
                value={value.bogoGet}
                onChange={(e) => set({ bogoGet: e.target.value })}
                aria-label="Get Y free"
              />
            </FieldShell>
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor={`${prefix}-tax`}>
              Tax
            </label>
            <select
              id={`${prefix}-tax`}
              className={selectClass}
              value={value.taxMode}
              onChange={(e) =>
                set({ taxMode: e.target.value as TaxMode })
              }
            >
              <option value="none">No tax adjustment</option>
              <option value="excluded">Tax excluded (add)</option>
              <option value="included">Tax included (do not add)</option>
            </select>
          </div>
          {value.taxMode !== 'none' ? (
            <div>
              <label className={labelClass} htmlFor={`${prefix}-taxp`}>
                Tax %
              </label>
              <FieldShell error={errors[`${prefix}.taxPercent`]}>
                <input
                  id={`${prefix}-taxp`}
                  className={inputClass}
                  inputMode="decimal"
                  value={value.taxPercent}
                  onChange={(e) => set({ taxPercent: e.target.value })}
                />
              </FieldShell>
            </div>
          ) : null}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor={`${prefix}-ship`}>
              Shipping
            </label>
            <FieldShell>
              <input
                id={`${prefix}-ship`}
                className={inputClass}
                inputMode="decimal"
                value={value.shipping}
                onChange={(e) => set({ shipping: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor={`${prefix}-fee`}>
              Other fees
            </label>
            <FieldShell>
              <input
                id={`${prefix}-fee`}
                className={inputClass}
                inputMode="decimal"
                value={value.otherFees}
                onChange={(e) => set({ otherFees: e.target.value })}
              />
            </FieldShell>
          </div>
        </div>
      </div>
    </section>
  );
}

interface Props {
  input: UnitPriceInput;
  errors: UnitPriceFieldErrors;
  onChange: (next: UnitPriceInput) => void;
}

export function UnitPriceForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<UnitPriceInput>) =>
    onChange({ ...input, ...patch });

  const changeKind = (kind: MeasureKind) => {
    const unit = defaultUnit(kind);
    const targets = compareTargets(kind);
    set({
      kind,
      compareTargetId: targets[0].id,
      desiredQtyUnit: unit,
      optionA: { ...input.optionA, unit },
      optionB: { ...input.optionB, unit },
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Default rice figures are examples only—not live market prices. Both
        options share one currency (denomination only; no FX).
      </p>

      <div>
        <label className={labelClass} htmlFor="up-kind">
          What are you comparing?
        </label>
        <select
          id="up-kind"
          className={selectClass}
          value={input.kind}
          onChange={(e) => changeKind(e.target.value as MeasureKind)}
        >
          {(Object.keys(MEASURE_KIND_LABELS) as MeasureKind[]).map((k) => (
            <option key={k} value={k}>
              {MEASURE_KIND_LABELS[k]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="up-currency">
          Currency
          <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
        </label>
        <CurrencySelect
          id="up-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {CURRENCY_DENOMINATION_NOTE}
        </p>
      </div>

      <div>
        <label className={labelClass} htmlFor="up-cmp">
          Compare prices per
        </label>
        <select
          id="up-cmp"
          className={selectClass}
          value={input.compareTargetId}
          onChange={(e) => set({ compareTargetId: e.target.value })}
        >
          {compareTargets(input.kind).map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <ProductFields
        title="Option A"
        prefix="optionA"
        value={input.optionA}
        errors={errors}
        kind={input.kind}
        onChange={(optionA) => set({ optionA })}
      />
      <ProductFields
        title="Option B"
        prefix="optionB"
        value={input.optionB}
        errors={errors}
        kind={input.kind}
        onChange={(optionB) => set({ optionB })}
      />

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Savings on a desired quantity
        </h3>
        <div className="mt-3 flex gap-2">
          <FieldShell error={errors.desiredQty}>
            <input
              className={inputClass}
              inputMode="decimal"
              value={input.desiredQty}
              onChange={(e) => set({ desiredQty: e.target.value })}
              aria-label="Desired quantity"
            />
          </FieldShell>
          <select
            aria-label="Desired quantity unit"
            className={`${selectClass} w-28 shrink-0`}
            value={input.desiredQtyUnit}
            onChange={(e) =>
              set({ desiredQtyUnit: e.target.value as MeasureUnit })
            }
          >
            {unitsForKind(input.kind).map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </section>
    </div>
  );
}
