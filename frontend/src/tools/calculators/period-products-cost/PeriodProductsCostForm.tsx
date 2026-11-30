'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  PRODUCT_LABELS,
  applyProductPreset,
  type HorizonPreset,
  type PeriodProductSideInput,
  type PeriodProductsCostInput,
  type PeriodProductsCostResult,
  type PeriodProductsFieldErrors,
  type ProductCategory,
  type ProductKind,
} from './types';
import { resolveCategory } from './calculation';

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

function SideFields({
  title,
  side,
  errors,
  onChange,
  prefix,
}: {
  title: string;
  side: PeriodProductSideInput;
  errors: PeriodProductsFieldErrors;
  onChange: (next: PeriodProductSideInput) => void;
  prefix: 'primary' | 'secondary';
}) {
  const set = (patch: Partial<PeriodProductSideInput>) =>
    onChange({ ...side, ...patch });
  const cat = resolveCategory(side.product, side.customCategory);
  const e = (key: keyof PeriodProductsFieldErrors) => errors[key];

  return (
    <section className={sectionClass}>
      <h3 className="text-sm font-semibold text-accent">{title}</h3>
      <div className="mt-3 space-y-3">
        <div>
          <label className={labelClass} htmlFor={`${prefix}-product`}>
            Period product
          </label>
          <select
            id={`${prefix}-product`}
            className={selectClass}
            value={side.product}
            onChange={(ev) =>
              onChange(applyProductPreset(side, ev.target.value as ProductKind))
            }
          >
            {(Object.keys(PRODUCT_LABELS) as ProductKind[]).map((key) => (
              <option key={key} value={key}>
                {PRODUCT_LABELS[key]}
              </option>
            ))}
          </select>
        </div>

        {side.product === 'custom' ? (
          <>
            <div>
              <label className={labelClass} htmlFor={`${prefix}-name`}>
                Product name
              </label>
              <FieldShell>
                <input
                  id={`${prefix}-name`}
                  className={inputClass}
                  value={side.customName}
                  onChange={(ev) => set({ customName: ev.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor={`${prefix}-cat`}>
                Product category
              </label>
              <select
                id={`${prefix}-cat`}
                className={selectClass}
                value={side.customCategory}
                onChange={(ev) =>
                  set({
                    customCategory: ev.target.value as ProductCategory,
                  })
                }
              >
                <option value="disposable">Disposable</option>
                <option value="reusable">Reusable</option>
              </select>
            </div>
          </>
        ) : null}

        {cat === 'disposable' ? (
          <>
            <div>
              <label className={labelClass} htmlFor={`${prefix}-upp`}>
                Units used per period
              </label>
              <FieldShell error={e(`${prefix}UnitsPerPeriod`)}>
                <input
                  id={`${prefix}-upp`}
                  className={inputClass}
                  inputMode="decimal"
                  value={side.unitsPerPeriod}
                  onChange={(ev) => set({ unitsPerPeriod: ev.target.value })}
                />
              </FieldShell>
              {e(`${prefix}UnitsPerPeriod`) ? (
                <p className="mt-1 text-xs text-rose-600">
                  {e(`${prefix}UnitsPerPeriod`)}
                </p>
              ) : null}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor={`${prefix}-pkg`}>
                  Units per package
                </label>
                <FieldShell error={e(`${prefix}UnitsPerPackage`)}>
                  <input
                    id={`${prefix}-pkg`}
                    className={inputClass}
                    inputMode="decimal"
                    value={side.unitsPerPackage}
                    onChange={(ev) =>
                      set({ unitsPerPackage: ev.target.value })
                    }
                  />
                </FieldShell>
                {e(`${prefix}UnitsPerPackage`) ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {e(`${prefix}UnitsPerPackage`)}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor={`${prefix}-price`}>
                  Price per package
                </label>
                <FieldShell error={e(`${prefix}PackagePrice`)}>
                  <input
                    id={`${prefix}-price`}
                    className={inputClass}
                    inputMode="decimal"
                    value={side.packagePrice}
                    onChange={(ev) => set({ packagePrice: ev.target.value })}
                  />
                </FieldShell>
                {e(`${prefix}PackagePrice`) ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {e(`${prefix}PackagePrice`)}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor={`${prefix}-extra`}>
                  Extra units / period
                </label>
                <FieldShell error={e(`${prefix}ExtraUnits`)}>
                  <input
                    id={`${prefix}-extra`}
                    className={inputClass}
                    inputMode="decimal"
                    value={side.extraUnitsPerPeriod}
                    onChange={(ev) =>
                      set({ extraUnitsPerPeriod: ev.target.value })
                    }
                  />
                </FieldShell>
              </div>
              <div>
                <label className={labelClass} htmlFor={`${prefix}-waste`}>
                  Waste allowance %
                </label>
                <FieldShell error={e(`${prefix}WastePercent`)}>
                  <input
                    id={`${prefix}-waste`}
                    className={inputClass}
                    inputMode="decimal"
                    value={side.wastePercent}
                    onChange={(ev) => set({ wastePercent: ev.target.value })}
                  />
                </FieldShell>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Costs use prorated product consumption (units used), not whole
              packages purchased.
            </p>
          </>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor={`${prefix}-qty`}>
                  Quantity purchased
                </label>
                <FieldShell error={e(`${prefix}Quantity`)}>
                  <input
                    id={`${prefix}-qty`}
                    className={inputClass}
                    inputMode="decimal"
                    value={side.quantity}
                    onChange={(ev) => set({ quantity: ev.target.value })}
                  />
                </FieldShell>
                {e(`${prefix}Quantity`) ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {e(`${prefix}Quantity`)}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor={`${prefix}-up`}>
                  Price per product
                </label>
                <FieldShell error={e(`${prefix}UnitPrice`)}>
                  <input
                    id={`${prefix}-up`}
                    className={inputClass}
                    inputMode="decimal"
                    value={side.unitPrice}
                    onChange={(ev) => set({ unitPrice: ev.target.value })}
                  />
                </FieldShell>
                {e(`${prefix}UnitPrice`) ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {e(`${prefix}UnitPrice`)}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor={`${prefix}-life`}>
                  Expected lifespan
                </label>
                <FieldShell error={e(`${prefix}LifespanYears`)}>
                  <input
                    id={`${prefix}-life`}
                    className={inputClass}
                    inputMode="decimal"
                    value={side.lifespanYears}
                    onChange={(ev) => set({ lifespanYears: ev.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">
                    years
                  </span>
                </FieldShell>
                {e(`${prefix}LifespanYears`) ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {e(`${prefix}LifespanYears`)}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor={`${prefix}-maint`}>
                  Maintenance / year
                </label>
                <FieldShell error={e(`${prefix}Maintenance`)}>
                  <input
                    id={`${prefix}-maint`}
                    className={inputClass}
                    inputMode="decimal"
                    value={side.maintenanceAnnual}
                    onChange={(ev) =>
                      set({ maintenanceAnnual: ev.target.value })
                    }
                  />
                </FieldShell>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Replacements occur at each lifespan boundary strictly before the
              horizon end—no automatic buy exactly at horizon end.
            </p>
          </>
        )}
      </div>
    </section>
  );
}

interface Props {
  input: PeriodProductsCostInput;
  errors: PeriodProductsFieldErrors;
  result: PeriodProductsCostResult | null;
  onChange: (next: PeriodProductsCostInput) => void;
}

export function PeriodProductsCostForm({
  input,
  errors,
  result: _result,
  onChange,
}: Props) {
  void _result;
  const set = (patch: Partial<PeriodProductsCostInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Budgeting tool only. No account, age, or medical history is required.
        Inputs stay in your browser session unless you copy or share results.
      </p>

      <div>
        <label className={labelClass} htmlFor="ppc-currency">
          Currency
          <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
        </label>
        <CurrencySelect
          id="ppc-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {CURRENCY_DENOMINATION_NOTE}
        </p>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Menstrual cycle</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ppc-cycle">
              Your menstrual cycle
            </label>
            <FieldShell error={errors.cycleLengthDays}>
              <input
                id="ppc-cycle"
                className={inputClass}
                inputMode="decimal"
                value={input.cycleLengthDays}
                onChange={(e) => set({ cycleLengthDays: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">days</span>
            </FieldShell>
            {errors.cycleLengthDays ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.cycleLengthDays}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ppc-duration">
              Average period duration
            </label>
            <FieldShell error={errors.periodDurationDays}>
              <input
                id="ppc-duration"
                className={inputClass}
                inputMode="decimal"
                value={input.periodDurationDays}
                onChange={(e) => set({ periodDurationDays: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">days</span>
            </FieldShell>
            {errors.periodDurationDays ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.periodDurationDays}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <SideFields
        title="Primary product"
        side={input.primary}
        errors={errors}
        prefix="primary"
        onChange={(primary) => set({ primary })}
      />

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showComparison}
            onChange={(e) => set({ showComparison: e.target.checked })}
          />
          Compare with another product
        </label>
      </section>

      {input.showComparison ? (
        <SideFields
          title="Comparison product"
          side={input.secondary}
          errors={errors}
          prefix="secondary"
          onChange={(secondary) => set({ secondary })}
        />
      ) : null}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Long-term projection
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="ppc-horizon">
              Time horizon
            </label>
            <select
              id="ppc-horizon"
              className={selectClass}
              value={input.horizonPreset}
              onChange={(e) =>
                set({ horizonPreset: e.target.value as HorizonPreset })
              }
            >
              <option value="1">1 year</option>
              <option value="5">5 years</option>
              <option value="10">10 years</option>
              <option value="20">20 years</option>
              <option value="30">30 years</option>
              <option value="40">40 years</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          {input.horizonPreset === 'custom' ? (
            <div>
              <label className={labelClass} htmlFor="ppc-years">
                Custom years
              </label>
              <FieldShell error={errors.customYears}>
                <input
                  id="ppc-years"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.customYears}
                  onChange={(e) => set({ customYears: e.target.value })}
                />
              </FieldShell>
              {errors.customYears ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.customYears}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Optional adjustments
        </h3>
        <div className="mt-3 space-y-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showInflation}
              onChange={(e) => set({ showInflation: e.target.checked })}
            />
            Annual price inflation
          </label>
          {input.showInflation ? (
            <FieldShell error={errors.inflationRatePercent}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.inflationRatePercent}
                onChange={(e) =>
                  set({ inflationRatePercent: e.target.value })
                }
                aria-label="Inflation percent"
              />
              <span className="pr-3 text-xs text-muted-foreground">%/yr</span>
            </FieldShell>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showTax}
              onChange={(e) => set({ showTax: e.target.checked })}
            />
            Sales tax / VAT (if not in prices)
          </label>
          {input.showTax ? (
            <FieldShell error={errors.taxPercent}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.taxPercent}
                onChange={(e) => set({ taxPercent: e.target.value })}
                aria-label="Tax percent"
              />
              <span className="pr-3 text-xs text-muted-foreground">%</span>
            </FieldShell>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showDiscount}
              onChange={(e) => set({ showDiscount: e.target.checked })}
            />
            Discount
          </label>
          {input.showDiscount ? (
            <FieldShell error={errors.discountPercent}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.discountPercent}
                onChange={(e) => set({ discountPercent: e.target.value })}
                aria-label="Discount percent"
              />
              <span className="pr-3 text-xs text-muted-foreground">%</span>
            </FieldShell>
          ) : null}

          <div>
            <label className={labelClass} htmlFor="ppc-emerg">
              Extra emergency spend / year
            </label>
            <FieldShell error={errors.emergencyAnnual}>
              <input
                id="ppc-emerg"
                className={inputClass}
                inputMode="decimal"
                value={input.emergencyAnnual}
                onChange={(e) => set({ emergencyAnnual: e.target.value })}
              />
            </FieldShell>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showBackup}
              onChange={(e) => set({ showBackup: e.target.checked })}
            />
            Backup disposable products (e.g. liners)
          </label>
          {input.showBackup ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <FieldShell error={errors.backupUnitsPerPeriod}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.backupUnitsPerPeriod}
                  onChange={(e) =>
                    set({ backupUnitsPerPeriod: e.target.value })
                  }
                  aria-label="Backup units per period"
                  placeholder="Units / period"
                />
              </FieldShell>
              <FieldShell error={errors.backupUnitCost}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.backupUnitCost}
                  onChange={(e) => set({ backupUnitCost: e.target.value })}
                  aria-label="Backup unit cost"
                  placeholder="Cost / unit"
                />
              </FieldShell>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
