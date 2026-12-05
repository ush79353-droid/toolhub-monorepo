'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  PRODUCT_TYPES,
  type BeautyFieldErrors,
  type BeautyProductsInput,
  type ProductTypeId,
  type QuantityUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

const VOLUME_UNITS: QuantityUnit[] = ['mL', 'L', 'fl_oz'];
const MASS_UNITS: QuantityUnit[] = ['g', 'kg', 'oz'];
const ALL_UNITS: QuantityUnit[] = [...VOLUME_UNITS, ...MASS_UNITS];

interface Props {
  input: BeautyProductsInput;
  errors: BeautyFieldErrors;
  onChange: (next: BeautyProductsInput) => void;
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BeautyProductsForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<BeautyProductsInput>) =>
    onChange({ ...input, ...patch });

  const applyProductType = (id: ProductTypeId) => {
    const meta = PRODUCT_TYPES.find((p) => p.id === id);
    if (!meta) {
      set({ productType: id });
      return;
    }
    set({
      productType: id,
      quantity: String(meta.defaultQuantity),
      quantityUnit: meta.defaultUnit,
      quantityPerApp: String(meta.defaultPerApp),
      appUnit: meta.defaultUnit,
      useSprayModel: id === 'perfume' ? input.useSprayModel : false,
    });
  };

  const unitLabel = (u: QuantityUnit) =>
    u === 'fl_oz' ? 'fl oz (US)' : u;

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate applications, lifespan, and cost per use from package size,
        usable %, and your habits. Presets are editable illustrations—not
        universal averages. Do not convert mass↔volume without density.
      </p>

      <Section
        title="Product details"
        open={input.detailsOpen}
        onToggle={() => set({ detailsOpen: !input.detailsOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="bp-type">
            Product type
          </label>
          <select
            id="bp-type"
            className={inputClass}
            value={input.productType}
            onChange={(e) => applyProductType(e.target.value as ProductTypeId)}
          >
            {PRODUCT_TYPES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          {PRODUCT_TYPES.find((p) => p.id === input.productType)?.note ? (
            <p className={hintClass}>
              {PRODUCT_TYPES.find((p) => p.id === input.productType)?.note}
            </p>
          ) : null}
        </div>

        {input.productType === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="bp-name">
              Product name (optional)
            </label>
            <input
              id="bp-name"
              className={inputClass}
              value={input.productName}
              onChange={(e) => set({ productName: e.target.value })}
              placeholder="e.g. Night cream"
            />
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bp-qty">
              Product quantity
            </label>
            <input
              id="bp-qty"
              className={inputClass}
              inputMode="decimal"
              value={input.quantity}
              onChange={(e) => set({ quantity: e.target.value })}
            />
            <FieldError message={errors.quantity} />
          </div>
          <div>
            <label className={labelClass} htmlFor="bp-qty-unit">
              Quantity unit
            </label>
            <select
              id="bp-qty-unit"
              className={inputClass}
              value={input.quantityUnit}
              onChange={(e) => {
                const u = e.target.value as QuantityUnit;
                const patch: Partial<BeautyProductsInput> = {
                  quantityUnit: u,
                };
                // Keep app unit in the same dimension when possible.
                const dimVol = VOLUME_UNITS.includes(u);
                if (dimVol && !VOLUME_UNITS.includes(input.appUnit)) {
                  patch.appUnit = 'mL';
                } else if (!dimVol && !MASS_UNITS.includes(input.appUnit)) {
                  patch.appUnit = 'g';
                }
                set(patch);
              }}
            >
              {ALL_UNITS.map((u) => (
                <option key={u} value={u}>
                  {unitLabel(u)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="bp-usable">
            Usable product (%)
          </label>
          <input
            id="bp-usable"
            className={inputClass}
            inputMode="decimal"
            value={input.usablePercent}
            onChange={(e) => set({ usablePercent: e.target.value })}
          />
          <p className={hintClass}>
            Models leftover in packaging. 100% means the full labeled quantity
            is usable.
          </p>
          <FieldError message={errors.usablePercent} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bp-price">
              Product price
            </label>
            <input
              id="bp-price"
              className={inputClass}
              inputMode="decimal"
              value={input.price}
              onChange={(e) => set({ price: e.target.value })}
            />
            <FieldError message={errors.price} />
          </div>
          <div>
            <label className={labelClass} htmlFor="bp-currency">
              Currency
            </label>
            <CurrencySelect
              id="bp-currency"
              value={input.currency}
              onChange={(currency: SupportedCurrency) => set({ currency })}
            />
            <p className={hintClass}>
              Labels amounts only—does not convert between currencies.
            </p>
          </div>
        </div>
        <FieldError message={errors.units} />
      </Section>

      <Section
        title="Your beauty habits"
        open={input.habitsOpen}
        onToggle={() => set({ habitsOpen: !input.habitsOpen })}
      >
        {input.productType === 'perfume' ? (
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.useSprayModel}
              onChange={(e) => set({ useSprayModel: e.target.checked })}
            />
            Estimate from sprays × mL per spray
          </label>
        ) : null}

        {input.productType === 'perfume' && input.useSprayModel ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="bp-sprays">
                Sprays per application
              </label>
              <input
                id="bp-sprays"
                className={inputClass}
                inputMode="decimal"
                value={input.spraysPerApp}
                onChange={(e) => set({ spraysPerApp: e.target.value })}
              />
              <FieldError message={errors.spraysPerApp} />
            </div>
            <div>
              <label className={labelClass} htmlFor="bp-ml-spray">
                Assumed mL per spray
              </label>
              <input
                id="bp-ml-spray"
                className={inputClass}
                inputMode="decimal"
                value={input.mlPerSpray}
                onChange={(e) => set({ mlPerSpray: e.target.value })}
              />
              <p className={hintClass}>Editable assumption—not a lab measurement.</p>
              <FieldError message={errors.mlPerSpray} />
            </div>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="bp-per-app">
                Product per application
              </label>
              <input
                id="bp-per-app"
                className={inputClass}
                inputMode="decimal"
                value={input.quantityPerApp}
                onChange={(e) => set({ quantityPerApp: e.target.value })}
              />
              <FieldError message={errors.quantityPerApp} />
            </div>
            <div>
              <label className={labelClass} htmlFor="bp-app-unit">
                Application unit
              </label>
              <select
                id="bp-app-unit"
                className={inputClass}
                value={input.appUnit}
                onChange={(e) =>
                  set({ appUnit: e.target.value as QuantityUnit })
                }
              >
                {ALL_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {unitLabel(u)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bp-apps-day">
              Applications per usage day
            </label>
            <input
              id="bp-apps-day"
              className={inputClass}
              inputMode="decimal"
              value={input.appsPerUsageDay}
              onChange={(e) => set({ appsPerUsageDay: e.target.value })}
            />
            <FieldError message={errors.appsPerUsageDay} />
          </div>
          <div>
            <label className={labelClass} htmlFor="bp-days-week">
              Usage days per week
            </label>
            <input
              id="bp-days-week"
              className={inputClass}
              inputMode="decimal"
              value={input.usageDaysPerWeek}
              onChange={(e) => set({ usageDaysPerWeek: e.target.value })}
            />
            <p className={hintClass}>0–7. Use 5 for weekdays only.</p>
            <FieldError message={errors.usageDaysPerWeek} />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="bp-start">
            Date you started using the product
          </label>
          <input
            id="bp-start"
            type="date"
            className={inputClass}
            value={input.startDate}
            onChange={(e) => set({ startDate: e.target.value })}
          />
          <FieldError message={errors.startDate} />
        </div>
      </Section>

      <Section
        title="Compare another product (optional)"
        open={input.compareOpen}
        onToggle={() => set({ compareOpen: !input.compareOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.compareEnabled}
            onChange={(e) => set({ compareEnabled: e.target.checked })}
          />
          Enable Product A vs Product B comparison
        </label>
        {input.compareEnabled ? (
          <div className="space-y-3">
            <p className={hintClass}>
              Primary inputs above are Product A. Enter Product B below. Cheaper
              cost/app is not a quality judgment.
            </p>
            <div>
              <label className={labelClass} htmlFor="bp-b-name">
                Product B name
              </label>
              <input
                id="bp-b-name"
                className={inputClass}
                value={input.bName}
                onChange={(e) => set({ bName: e.target.value })}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="bp-b-qty">
                  B quantity
                </label>
                <input
                  id="bp-b-qty"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.bQuantity}
                  onChange={(e) => set({ bQuantity: e.target.value })}
                />
                <FieldError message={errors.bQuantity} />
              </div>
              <div>
                <label className={labelClass} htmlFor="bp-b-unit">
                  B unit
                </label>
                <select
                  id="bp-b-unit"
                  className={inputClass}
                  value={input.bQuantityUnit}
                  onChange={(e) =>
                    set({ bQuantityUnit: e.target.value as QuantityUnit })
                  }
                >
                  {ALL_UNITS.map((u) => (
                    <option key={u} value={u}>
                      {unitLabel(u)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="bp-b-usable">
                  B usable %
                </label>
                <input
                  id="bp-b-usable"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.bUsablePercent}
                  onChange={(e) => set({ bUsablePercent: e.target.value })}
                />
                <FieldError message={errors.bUsablePercent} />
              </div>
              <div>
                <label className={labelClass} htmlFor="bp-b-price">
                  B price
                </label>
                <input
                  id="bp-b-price"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.bPrice}
                  onChange={(e) => set({ bPrice: e.target.value })}
                />
                <FieldError message={errors.bPrice} />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="bp-b-per">
                  B per application
                </label>
                <input
                  id="bp-b-per"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.bQuantityPerApp}
                  onChange={(e) => set({ bQuantityPerApp: e.target.value })}
                />
                <FieldError message={errors.bQuantityPerApp} />
              </div>
              <div>
                <label className={labelClass} htmlFor="bp-b-app-unit">
                  B app unit
                </label>
                <select
                  id="bp-b-app-unit"
                  className={inputClass}
                  value={input.bAppUnit}
                  onChange={(e) =>
                    set({ bAppUnit: e.target.value as QuantityUnit })
                  }
                >
                  {ALL_UNITS.map((u) => (
                    <option key={u} value={u}>
                      {unitLabel(u)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="bp-b-apps">
                  B apps / usage day
                </label>
                <input
                  id="bp-b-apps"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.bAppsPerUsageDay}
                  onChange={(e) => set({ bAppsPerUsageDay: e.target.value })}
                />
                <FieldError message={errors.bAppsPerUsageDay} />
              </div>
              <div>
                <label className={labelClass} htmlFor="bp-b-days">
                  B days / week
                </label>
                <input
                  id="bp-b-days"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.bUsageDaysPerWeek}
                  onChange={(e) => set({ bUsageDaysPerWeek: e.target.value })}
                />
                <FieldError message={errors.bUsageDaysPerWeek} />
              </div>
            </div>
            <FieldError message={errors.bUnits} />
          </div>
        ) : null}
      </Section>

      <Section
        title="Shelf life (optional)"
        open={input.shelfOpen}
        onToggle={() => set({ shelfOpen: !input.shelfOpen })}
      >
        <p className={hintClass}>
          Enter manufacturer PAO / expiry only. Shelf limits are separate from
          consumption lifespan.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="bp-open">
              Opening date
            </label>
            <input
              id="bp-open"
              type="date"
              className={inputClass}
              value={input.openingDate}
              onChange={(e) => set({ openingDate: e.target.value })}
            />
            <FieldError message={errors.openingDate} />
          </div>
          <div>
            <label className={labelClass} htmlFor="bp-pao">
              Period after opening (months)
            </label>
            <input
              id="bp-pao"
              className={inputClass}
              inputMode="decimal"
              value={input.paoMonths}
              onChange={(e) => set({ paoMonths: e.target.value })}
            />
            <FieldError message={errors.paoMonths} />
          </div>
          <div>
            <label className={labelClass} htmlFor="bp-exp">
              Expiration date
            </label>
            <input
              id="bp-exp"
              type="date"
              className={inputClass}
              value={input.expirationDate}
              onChange={(e) => set({ expirationDate: e.target.value })}
            />
            <FieldError message={errors.expirationDate} />
          </div>
        </div>
      </Section>

      <FieldError message={errors.form} />
    </div>
  );
}
