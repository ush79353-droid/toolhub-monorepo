'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  USAGE_ROLLS_PER_MONTH,
  type CalculationMode,
  type CustomUsageKind,
  type ToiletPaperFieldErrors,
  type ToiletPaperInput,
  type UsageLevel,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: ToiletPaperInput;
  errors: ToiletPaperFieldErrors;
  onChange: (next: ToiletPaperInput) => void;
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

export function ToiletPaperForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<ToiletPaperInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate rolls, packs, and stock duration from household size and an
        illustrative usage preset. Presets convert via a 200-sheet reference
        roll into sheets/day so your sheets-per-roll setting scales correctly.
      </p>

      <Section
        title="Calculation mode"
        open={input.modeOpen}
        onToggle={() => set({ modeOpen: !input.modeOpen })}
      >
        <fieldset>
          <legend className={labelClass}>What would you like to calculate?</legend>
          <div className="space-y-2 text-sm text-accent">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="tp-mode"
                checked={input.mode === 'rolls-needed'}
                onChange={() =>
                  set({ mode: 'rolls-needed' satisfies CalculationMode })
                }
              />
              How many rolls do I need?
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="tp-mode"
                checked={input.mode === 'supply-duration'}
                onChange={() => set({ mode: 'supply-duration' })}
              />
              How long will my supplies last?
            </label>
          </div>
        </fieldset>
      </Section>

      <Section
        title="Household details"
        open={input.householdOpen}
        onToggle={() => set({ householdOpen: !input.householdOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="tp-people">
            Number of people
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

        <fieldset>
          <legend className={labelClass}>Toilet paper usage</legend>
          <div className="space-y-2 text-sm text-accent">
            {(
              [
                ['low', `Low (~${USAGE_ROLLS_PER_MONTH.low} roll / person / 30 days)`],
                [
                  'average',
                  `Average (~${USAGE_ROLLS_PER_MONTH.average} rolls / person / 30 days)`,
                ],
                [
                  'high',
                  `High (~${USAGE_ROLLS_PER_MONTH.high} rolls / person / 30 days)`,
                ],
                ['custom', 'Custom'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="tp-usage"
                  checked={input.usageLevel === value}
                  onChange={() =>
                    set({ usageLevel: value satisfies UsageLevel })
                  }
                />
                {label}
              </label>
            ))}
          </div>
          <p className={hintClass}>
            Illustrative planning presets—not proven population averages.
          </p>
        </fieldset>

        {input.usageLevel === 'custom' ? (
          <div className="space-y-3">
            <fieldset>
              <legend className={labelClass}>Custom usage basis</legend>
              <div className="flex flex-wrap gap-4 text-sm text-accent">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="tp-custom-kind"
                    checked={input.customUsageKind === 'sheets-per-day'}
                    onChange={() =>
                      set({
                        customUsageKind:
                          'sheets-per-day' satisfies CustomUsageKind,
                      })
                    }
                  />
                  Sheets / person / day
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="tp-custom-kind"
                    checked={input.customUsageKind === 'rolls-per-month'}
                    onChange={() =>
                      set({ customUsageKind: 'rolls-per-month' })
                    }
                  />
                  Reference rolls / person / month
                </label>
              </div>
            </fieldset>
            {input.customUsageKind === 'sheets-per-day' ? (
              <div>
                <label className={labelClass} htmlFor="tp-custom-sheets">
                  Sheets per person per day
                </label>
                <input
                  id="tp-custom-sheets"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.customSheetsPerPersonPerDay}
                  onChange={(e) =>
                    set({ customSheetsPerPersonPerDay: e.target.value })
                  }
                />
                <FieldError message={errors.customSheetsPerPersonPerDay} />
              </div>
            ) : (
              <div>
                <label className={labelClass} htmlFor="tp-custom-rolls">
                  Rolls per person per month (200-sheet reference)
                </label>
                <input
                  id="tp-custom-rolls"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.customRollsPerPersonPerMonth}
                  onChange={(e) =>
                    set({ customRollsPerPersonPerMonth: e.target.value })
                  }
                />
                <FieldError message={errors.customRollsPerPersonPerMonth} />
              </div>
            )}
          </div>
        ) : null}
      </Section>

      <Section
        title="Supply details"
        open={input.supplyOpen}
        onToggle={() => set({ supplyOpen: !input.supplyOpen })}
      >
        {input.mode === 'rolls-needed' ? (
          <div>
            <label className={labelClass} htmlFor="tp-days">
              Days to calculate
            </label>
            <input
              id="tp-days"
              className={inputClass}
              inputMode="decimal"
              value={input.daysToCalculate}
              onChange={(e) => set({ daysToCalculate: e.target.value })}
            />
            <FieldError message={errors.daysToCalculate} />
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="tp-full-rolls">
                Full rolls available
              </label>
              <input
                id="tp-full-rolls"
                className={inputClass}
                inputMode="decimal"
                value={input.availableFullRolls}
                onChange={(e) => set({ availableFullRolls: e.target.value })}
              />
              <FieldError message={errors.availableFullRolls} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tp-start">
                Start date (optional)
              </label>
              <input
                id="tp-start"
                type="date"
                className={inputClass}
                value={input.startDate}
                onChange={(e) => set({ startDate: e.target.value })}
              />
            </div>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="tp-sheets">
              Sheets per roll
            </label>
            <input
              id="tp-sheets"
              className={inputClass}
              inputMode="decimal"
              value={input.sheetsPerRoll}
              onChange={(e) => set({ sheetsPerRoll: e.target.value })}
            />
            <FieldError message={errors.sheetsPerRoll} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tp-rpp">
              Rolls per pack
            </label>
            <input
              id="tp-rpp"
              className={inputClass}
              inputMode="numeric"
              value={input.rollsPerPack}
              onChange={(e) => set({ rollsPerPack: e.target.value })}
            />
            <FieldError message={errors.rollsPerPack} />
          </div>
        </div>
      </Section>

      {input.mode === 'supply-duration' ? (
        <Section
          title="Inventory extras"
          open={input.inventoryOpen}
          onToggle={() => set({ inventoryOpen: !input.inventoryOpen })}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="tp-partial">
                Partially used rolls
              </label>
              <input
                id="tp-partial"
                className={inputClass}
                inputMode="decimal"
                value={input.availablePartialRolls}
                onChange={(e) =>
                  set({ availablePartialRolls: e.target.value })
                }
              />
              <FieldError message={errors.availablePartialRolls} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tp-partial-pct">
                Remaining on each partial (%)
              </label>
              <input
                id="tp-partial-pct"
                className={inputClass}
                inputMode="decimal"
                value={input.partialRollRemainingPercent}
                onChange={(e) =>
                  set({ partialRollRemainingPercent: e.target.value })
                }
              />
              <FieldError message={errors.partialRollRemainingPercent} />
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="tp-packs-stock">
              Unopened packs (not counted in full rolls)
            </label>
            <input
              id="tp-packs-stock"
              className={inputClass}
              inputMode="decimal"
              value={input.availableUnopenedPacks}
              onChange={(e) =>
                set({ availableUnopenedPacks: e.target.value })
              }
            />
            <FieldError message={errors.availableUnopenedPacks} />
            <p className={hintClass}>
              Avoid double-counting: enter either loose rolls or packs, not both
              for the same paper.
            </p>
          </div>
        </Section>
      ) : null}

      <Section
        title="Advanced"
        open={input.advancedOpen}
        onToggle={() => set({ advancedOpen: !input.advancedOpen })}
      >
        {input.mode === 'rolls-needed' ? (
          <div>
            <label className={labelClass} htmlFor="tp-safety">
              Safety stock (%)
            </label>
            <input
              id="tp-safety"
              className={inputClass}
              inputMode="decimal"
              value={input.safetyStockPercent}
              onChange={(e) => set({ safetyStockPercent: e.target.value })}
            />
            <FieldError message={errors.safetyStockPercent} />
            <p className={hintClass}>
              Extra margin on top of expected consumption before rounding to
              packs.
            </p>
          </div>
        ) : (
          <p className={hintClass}>
            Safety stock applies in rolls-needed mode. Switch modes to add a
            purchase reserve.
          </p>
        )}
      </Section>

      <Section
        title="Cost (optional)"
        open={input.costOpen}
        onToggle={() => set({ costOpen: !input.costOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeCost}
            onChange={(e) => set({ includeCost: e.target.checked })}
          />
          Estimate purchasing costs
        </label>
        {input.includeCost ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="tp-price">
                Price per pack
              </label>
              <input
                id="tp-price"
                className={inputClass}
                inputMode="decimal"
                value={input.pricePerPack}
                onChange={(e) => set({ pricePerPack: e.target.value })}
              />
              <FieldError message={errors.pricePerPack} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tp-currency">
                Currency
              </label>
              <CurrencySelect
                id="tp-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) =>
                  set({ currency })
                }
              />
              <p className={hintClass}>
                Denomination only—does not convert prices between currencies.
              </p>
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
          Compare product A vs B
        </label>
        {input.includeCompare ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ['A', 'productA'],
                ['B', 'productB'],
              ] as const
            ).map(([label, prefix]) => (
              <div key={label} className="space-y-2 rounded-lg border border-border p-3">
                <p className="text-sm font-medium text-accent">Product {label}</p>
                <div>
                  <label className={labelClass} htmlFor={`tp-${prefix}-sheets`}>
                    Sheets / roll
                  </label>
                  <input
                    id={`tp-${prefix}-sheets`}
                    className={inputClass}
                    inputMode="decimal"
                    value={
                      prefix === 'productA'
                        ? input.productASheetsPerRoll
                        : input.productBSheetsPerRoll
                    }
                    onChange={(e) =>
                      set(
                        prefix === 'productA'
                          ? { productASheetsPerRoll: e.target.value }
                          : { productBSheetsPerRoll: e.target.value }
                      )
                    }
                  />
                  <FieldError
                    message={
                      prefix === 'productA'
                        ? errors.productASheetsPerRoll
                        : errors.productBSheetsPerRoll
                    }
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor={`tp-${prefix}-rpp`}>
                    Rolls / pack
                  </label>
                  <input
                    id={`tp-${prefix}-rpp`}
                    className={inputClass}
                    inputMode="numeric"
                    value={
                      prefix === 'productA'
                        ? input.productARollsPerPack
                        : input.productBRollsPerPack
                    }
                    onChange={(e) =>
                      set(
                        prefix === 'productA'
                          ? { productARollsPerPack: e.target.value }
                          : { productBRollsPerPack: e.target.value }
                      )
                    }
                  />
                  <FieldError
                    message={
                      prefix === 'productA'
                        ? errors.productARollsPerPack
                        : errors.productBRollsPerPack
                    }
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor={`tp-${prefix}-price`}>
                    Price / pack
                  </label>
                  <input
                    id={`tp-${prefix}-price`}
                    className={inputClass}
                    inputMode="decimal"
                    value={
                      prefix === 'productA'
                        ? input.productAPricePerPack
                        : input.productBPricePerPack
                    }
                    onChange={(e) =>
                      set(
                        prefix === 'productA'
                          ? { productAPricePerPack: e.target.value }
                          : { productBPricePerPack: e.target.value }
                      )
                    }
                  />
                  <FieldError
                    message={
                      prefix === 'productA'
                        ? errors.productAPricePerPack
                        : errors.productBPricePerPack
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </Section>

      <Section
        title="Environmental estimate (optional)"
        open={input.environmentOpen}
        onToggle={() => set({ environmentOpen: !input.environmentOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeEnvironment}
            onChange={(e) => set({ includeEnvironment: e.target.checked })}
          />
          Show illustrative mass / resource factors
        </label>
        {input.includeEnvironment ? (
          <div className="space-y-3">
            <p className={hintClass}>
              Water and wood stay at zero unless you enter verified factors.
              Mass-per-sheet is an editable illustration only.
            </p>
            <div>
              <label className={labelClass} htmlFor="tp-mass">
                Mass per sheet (g)
              </label>
              <input
                id="tp-mass"
                className={inputClass}
                inputMode="decimal"
                value={input.massPerSheetGrams}
                onChange={(e) => set({ massPerSheetGrams: e.target.value })}
              />
              <FieldError message={errors.massPerSheetGrams} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="tp-water">
                  Water L per g paper (optional)
                </label>
                <input
                  id="tp-water"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.waterLitersPerGramPaper}
                  onChange={(e) =>
                    set({ waterLitersPerGramPaper: e.target.value })
                  }
                />
                <FieldError message={errors.waterLitersPerGramPaper} />
              </div>
              <div>
                <label className={labelClass} htmlFor="tp-wood">
                  Wood kg per g paper (optional)
                </label>
                <input
                  id="tp-wood"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.woodKgPerGramPaper}
                  onChange={(e) =>
                    set({ woodKgPerGramPaper: e.target.value })
                  }
                />
                <FieldError message={errors.woodKgPerGramPaper} />
              </div>
            </div>
          </div>
        ) : null}
      </Section>

      {errors.form ? <FieldError message={errors.form} /> : null}
    </div>
  );
}
