'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  PORTION_PRESET_ML,
  type CapacityUnit,
  type PeriodUnit,
  type PortionPreset,
  type PortionUnit,
  type ToothpasteFieldErrors,
  type ToothpasteInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: ToothpasteInput;
  errors: ToothpasteFieldErrors;
  onChange: (next: ToothpasteInput) => void;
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

export function ToothpasteForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<ToothpasteInput>) =>
    onChange({ ...input, ...patch });

  const needsDensity =
    input.capacityUnit === 'g' ||
    input.capacityUnit === 'oz' ||
    (input.portionPreset === 'custom' &&
      (input.portionUnit === 'g' || input.portionUnit === 'mg'));

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate tube life and household toothpaste costs from capacity,
        wastage, portion size, and brushing habits. Portion presets are labeled
        math assumptions—not personalized dental advice.
      </p>

      <Section
        title="Toothpaste details"
        open={input.detailsOpen}
        onToggle={() => set({ detailsOpen: !input.detailsOpen })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="tp-capacity">
              Toothpaste capacity
            </label>
            <input
              id="tp-capacity"
              className={inputClass}
              inputMode="decimal"
              value={input.capacity}
              onChange={(e) => set({ capacity: e.target.value })}
            />
            <FieldError message={errors.capacity} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tp-cap-unit">
              Capacity unit
            </label>
            <select
              id="tp-cap-unit"
              className={inputClass}
              value={input.capacityUnit}
              onChange={(e) =>
                set({ capacityUnit: e.target.value as CapacityUnit })
              }
            >
              <option value="ml">mL</option>
              <option value="l">L</option>
              <option value="us-fl-oz">US fl oz</option>
              <option value="g">g (needs density)</option>
              <option value="oz">oz weight (needs density)</option>
            </select>
          </div>
        </div>

        {needsDensity || input.advancedOpen ? (
          <div>
            <label className={labelClass} htmlFor="tp-density">
              Density (g/mL)
            </label>
            <input
              id="tp-density"
              className={inputClass}
              inputMode="decimal"
              value={input.densityGPerMl}
              onChange={(e) => set({ densityGPerMl: e.target.value })}
            />
            <FieldError message={errors.densityGPerMl} />
            <p className={hintClass}>
              Required for mass↔volume. Default 1.3 g/mL is illustrative—not a
              universal formula property.
            </p>
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="tp-wastage">
            Wastage (%)
          </label>
          <input
            id="tp-wastage"
            className={inputClass}
            inputMode="decimal"
            value={input.wastagePercent}
            onChange={(e) => set({ wastagePercent: e.target.value })}
          />
          <FieldError message={errors.wastagePercent} />
        </div>

        <fieldset>
          <legend className={labelClass}>Toothpaste per brushing</legend>
          <div className="space-y-2 text-sm text-accent">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="tp-portion"
                checked={input.portionPreset === 'pea-sized'}
                onChange={() =>
                  set({
                    portionPreset: 'pea-sized' satisfies PortionPreset,
                    toothpastePerBrushing: String(PORTION_PRESET_ML['pea-sized']),
                    portionUnit: 'ml',
                  })
                }
              />
              Pea-sized (≈ {PORTION_PRESET_ML['pea-sized']} mL assumption)
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="tp-portion"
                checked={input.portionPreset === 'rice-grain'}
                onChange={() =>
                  set({
                    portionPreset: 'rice-grain',
                    toothpastePerBrushing: String(
                      PORTION_PRESET_ML['rice-grain']
                    ),
                    portionUnit: 'ml',
                  })
                }
              />
              Rice-grain smear (≈ {PORTION_PRESET_ML['rice-grain']} mL assumption)
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="tp-portion"
                checked={input.portionPreset === 'custom'}
                onChange={() => set({ portionPreset: 'custom' })}
              />
              Custom amount
            </label>
          </div>
          <p className={hintClass}>
            Common educational notes cite rice-grain for under 3 and pea-sized
            for ages 3–6 under caregiver guidance—confirm with a dental
            professional. Adult amounts vary.
          </p>
        </fieldset>

        {input.portionPreset === 'custom' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="tp-portion-amt">
                Amount per brushing
              </label>
              <input
                id="tp-portion-amt"
                className={inputClass}
                inputMode="decimal"
                value={input.toothpastePerBrushing}
                onChange={(e) =>
                  set({ toothpastePerBrushing: e.target.value })
                }
              />
              <FieldError message={errors.toothpastePerBrushing} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tp-portion-unit">
                Portion unit
              </label>
              <select
                id="tp-portion-unit"
                className={inputClass}
                value={input.portionUnit}
                onChange={(e) =>
                  set({ portionUnit: e.target.value as PortionUnit })
                }
              >
                <option value="ml">mL</option>
                <option value="g">g</option>
                <option value="mg">mg</option>
              </select>
            </div>
          </div>
        ) : null}
      </Section>

      <Section
        title="Brushing habits"
        open={input.habitsOpen}
        onToggle={() => set({ habitsOpen: !input.habitsOpen })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="tp-brushes">
              Daily brushes per person
            </label>
            <input
              id="tp-brushes"
              className={inputClass}
              inputMode="decimal"
              value={input.dailyBrushesPerPerson}
              onChange={(e) =>
                set({ dailyBrushesPerPerson: e.target.value })
              }
            />
            <FieldError message={errors.dailyBrushesPerPerson} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tp-people">
              People in household
            </label>
            <input
              id="tp-people"
              className={inputClass}
              inputMode="numeric"
              value={input.people}
              onChange={(e) => set({ people: e.target.value })}
            />
            <FieldError message={errors.people} />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="tp-period">
              Planning period amount
            </label>
            <input
              id="tp-period"
              className={inputClass}
              inputMode="decimal"
              value={input.calculationAmount}
              onChange={(e) => set({ calculationAmount: e.target.value })}
            />
            <FieldError message={errors.calculationAmount} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tp-period-unit">
              Period unit
            </label>
            <select
              id="tp-period-unit"
              className={inputClass}
              value={input.calculationUnit}
              onChange={(e) =>
                set({ calculationUnit: e.target.value as PeriodUnit })
              }
            >
              <option value="days">Days</option>
              <option value="weeks">Weeks</option>
              <option value="months">Months (30-day)</option>
              <option value="years">Years (365-day)</option>
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="tp-start">
            Start date (optional depletion estimate)
          </label>
          <input
            id="tp-start"
            type="date"
            className={inputClass}
            value={input.startDate}
            onChange={(e) => set({ startDate: e.target.value })}
          />
        </div>
      </Section>

      <Section
        title="Cost details"
        open={input.costOpen}
        onToggle={() => set({ costOpen: !input.costOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeCost}
            onChange={(e) => set({ includeCost: e.target.checked })}
          />
          Estimate toothpaste costs
        </label>
        {input.includeCost ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="tp-price">
                Price per tube
              </label>
              <input
                id="tp-price"
                className={inputClass}
                inputMode="decimal"
                value={input.toothpastePrice}
                onChange={(e) => set({ toothpastePrice: e.target.value })}
              />
              <FieldError message={errors.toothpastePrice} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tp-currency">
                Currency
              </label>
              <CurrencySelect
                id="tp-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) => set({ currency })}
              />
              <p className={hintClass}>Denomination only—no FX conversion.</p>
            </div>
          </div>
        ) : null}
      </Section>

      <Section
        title="Product comparison (optional)"
        open={input.compareOpen}
        onToggle={() => set({ compareOpen: !input.compareOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeCompare}
            onChange={(e) => set({ includeCompare: e.target.checked })}
          />
          Compare two tubes (same display currency)
        </label>
        {input.includeCompare ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ['A', 'productA'],
                ['B', 'productB'],
              ] as const
            ).map(([label, prefix]) => (
              <div
                key={label}
                className="space-y-2 rounded-lg border border-border p-3"
              >
                <p className="text-sm font-medium text-accent">
                  Product {label}
                </p>
                <input
                  className={inputClass}
                  aria-label={`Product ${label} name`}
                  value={
                    prefix === 'productA'
                      ? input.productAName
                      : input.productBName
                  }
                  onChange={(e) =>
                    set(
                      prefix === 'productA'
                        ? { productAName: e.target.value }
                        : { productBName: e.target.value }
                    )
                  }
                />
                <input
                  className={inputClass}
                  aria-label={`Product ${label} capacity mL`}
                  placeholder="Capacity mL"
                  value={
                    prefix === 'productA'
                      ? input.productACapacityMl
                      : input.productBCapacityMl
                  }
                  onChange={(e) =>
                    set(
                      prefix === 'productA'
                        ? { productACapacityMl: e.target.value }
                        : { productBCapacityMl: e.target.value }
                    )
                  }
                />
                <FieldError
                  message={
                    prefix === 'productA'
                      ? errors.productACapacityMl
                      : errors.productBCapacityMl
                  }
                />
                <input
                  className={inputClass}
                  aria-label={`Product ${label} price`}
                  placeholder="Price"
                  value={
                    prefix === 'productA'
                      ? input.productAPrice
                      : input.productBPrice
                  }
                  onChange={(e) =>
                    set(
                      prefix === 'productA'
                        ? { productAPrice: e.target.value }
                        : { productBPrice: e.target.value }
                    )
                  }
                />
                <FieldError
                  message={
                    prefix === 'productA'
                      ? errors.productAPrice
                      : errors.productBPrice
                  }
                />
                <input
                  className={inputClass}
                  aria-label={`Product ${label} wastage`}
                  placeholder="Wastage %"
                  value={
                    prefix === 'productA'
                      ? input.productAWastagePercent
                      : input.productBWastagePercent
                  }
                  onChange={(e) =>
                    set(
                      prefix === 'productA'
                        ? { productAWastagePercent: e.target.value }
                        : { productBWastagePercent: e.target.value }
                    )
                  }
                />
                <FieldError
                  message={
                    prefix === 'productA'
                      ? errors.productAWastagePercent
                      : errors.productBWastagePercent
                  }
                />
              </div>
            ))}
          </div>
        ) : null}
      </Section>

      <Section
        title="Wastage savings (optional)"
        open={input.savingsOpen}
        onToggle={() => set({ savingsOpen: !input.savingsOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeWastageSavings}
            onChange={(e) =>
              set({ includeWastageSavings: e.target.checked })
            }
          />
          Compare current vs improved wastage
        </label>
        {input.includeWastageSavings ? (
          <div>
            <label className={labelClass} htmlFor="tp-improved">
              Improved wastage (%)
            </label>
            <input
              id="tp-improved"
              className={inputClass}
              inputMode="decimal"
              value={input.improvedWastagePercent}
              onChange={(e) =>
                set({ improvedWastagePercent: e.target.value })
              }
            />
            <FieldError message={errors.improvedWastagePercent} />
            <p className={hintClass}>
              Savings use whole-tube annual purchase differences—not theoretical
              volume alone.
            </p>
          </div>
        ) : null}
      </Section>

      <Section
        title="Advanced"
        open={input.advancedOpen}
        onToggle={() => set({ advancedOpen: !input.advancedOpen })}
      >
        <p className={hintClass}>
          Density field also appears when mass units are selected. Keep primary
          defaults simple; expand only when converting grams/ounces.
        </p>
        {!needsDensity ? (
          <div>
            <label className={labelClass} htmlFor="tp-density-adv">
              Density (g/mL)
            </label>
            <input
              id="tp-density-adv"
              className={inputClass}
              inputMode="decimal"
              value={input.densityGPerMl}
              onChange={(e) => set({ densityGPerMl: e.target.value })}
            />
            <FieldError message={errors.densityGPerMl} />
          </div>
        ) : null}
      </Section>

      {errors.form ? <FieldError message={errors.form} /> : null}
    </div>
  );
}
