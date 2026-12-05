'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  USAGE_ROLLS_PER_MONTH,
  type CalculationMode,
  type CustomUsageKind,
  type ToiletPaperTariffFieldErrors,
  type ToiletPaperTariffInput,
  type TradeCountry,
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
  input: ToiletPaperTariffInput;
  errors: ToiletPaperTariffFieldErrors;
  onChange: (next: ToiletPaperTariffInput) => void;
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

export function ToiletPaperTariffForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<ToiletPaperTariffInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate rolls and packs, then model how an ad valorem duty on customs
        value might affect pack cost under a pass-through scenario you choose.
        Not customs advice and not a price forecast.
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
                name="tpt-mode"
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
                name="tpt-mode"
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
          <label className={labelClass} htmlFor="tpt-people">
            Number of people
          </label>
          <input
            id="tpt-people"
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
                ['low', `Low (~${USAGE_ROLLS_PER_MONTH.low}/person/30d)`],
                [
                  'average',
                  `Average (~${USAGE_ROLLS_PER_MONTH.average}/person/30d)`,
                ],
                ['high', `High (~${USAGE_ROLLS_PER_MONTH.high}/person/30d)`],
                ['custom', 'Custom'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="tpt-usage"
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
            Illustrative presets via a 200-sheet reference roll—not proven averages.
          </p>
        </fieldset>

        {input.usageLevel === 'custom' ? (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-4 text-sm text-accent">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="tpt-custom-kind"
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
                  name="tpt-custom-kind"
                  checked={input.customUsageKind === 'rolls-per-month'}
                  onChange={() =>
                    set({ customUsageKind: 'rolls-per-month' })
                  }
                />
                Reference rolls / person / month
              </label>
            </div>
            {input.customUsageKind === 'sheets-per-day' ? (
              <div>
                <label className={labelClass} htmlFor="tpt-custom-sheets">
                  Sheets per person per day
                </label>
                <input
                  id="tpt-custom-sheets"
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
                <label className={labelClass} htmlFor="tpt-custom-rolls">
                  Rolls per person per month
                </label>
                <input
                  id="tpt-custom-rolls"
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
            <label className={labelClass} htmlFor="tpt-days">
              Supply period (days)
            </label>
            <input
              id="tpt-days"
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
              <label className={labelClass} htmlFor="tpt-full">
                Full rolls available
              </label>
              <input
                id="tpt-full"
                className={inputClass}
                inputMode="decimal"
                value={input.availableFullRolls}
                onChange={(e) => set({ availableFullRolls: e.target.value })}
              />
              <FieldError message={errors.availableFullRolls} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tpt-packs-stock">
                Unopened packs
              </label>
              <input
                id="tpt-packs-stock"
                className={inputClass}
                inputMode="decimal"
                value={input.availableUnopenedPacks}
                onChange={(e) =>
                  set({ availableUnopenedPacks: e.target.value })
                }
              />
              <FieldError message={errors.availableUnopenedPacks} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tpt-start">
                Start date (optional)
              </label>
              <input
                id="tpt-start"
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
            <label className={labelClass} htmlFor="tpt-sheets">
              Sheets per roll
            </label>
            <input
              id="tpt-sheets"
              className={inputClass}
              inputMode="decimal"
              value={input.sheetsPerRoll}
              onChange={(e) => set({ sheetsPerRoll: e.target.value })}
            />
            <FieldError message={errors.sheetsPerRoll} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tpt-rpp">
              Rolls per pack
            </label>
            <input
              id="tpt-rpp"
              className={inputClass}
              inputMode="numeric"
              value={input.rollsPerPack}
              onChange={(e) => set({ rollsPerPack: e.target.value })}
            />
            <FieldError message={errors.rollsPerPack} />
          </div>
        </div>
      </Section>

      <Section
        title="Tariff comparison"
        open={input.tariffOpen}
        onToggle={() => set({ tariffOpen: !input.tariffOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeTariff}
            onChange={(e) => set({ includeTariff: e.target.checked })}
          />
          Compare prices before and after tariffs
        </label>
        {input.includeTariff ? (
          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="tpt-origin">
                  Origin country
                </label>
                <select
                  id="tpt-origin"
                  className={inputClass}
                  value={input.originCountry}
                  onChange={(e) =>
                    set({
                      originCountry: e.target.value as TradeCountry,
                    })
                  }
                >
                  <option value="CA">Canada</option>
                  <option value="US">United States</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="tpt-dest">
                  Destination country
                </label>
                <select
                  id="tpt-dest"
                  className={inputClass}
                  value={input.destinationCountry}
                  onChange={(e) =>
                    set({
                      destinationCountry: e.target.value as TradeCountry,
                    })
                  }
                >
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <p className={hintClass}>
              Origin/destination label scenarios only—they do not look up live
              tariff schedules.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="tpt-price">
                  Baseline price per pack
                </label>
                <input
                  id="tpt-price"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.baselinePricePerPack}
                  onChange={(e) =>
                    set({ baselinePricePerPack: e.target.value })
                  }
                />
                <FieldError message={errors.baselinePricePerPack} />
              </div>
              <div>
                <label className={labelClass} htmlFor="tpt-currency">
                  Currency
                </label>
                <CurrencySelect
                  id="tpt-currency"
                  value={input.currency}
                  onChange={(currency: SupportedCurrency) =>
                    set({ currency })
                  }
                />
                <p className={hintClass}>Denomination only—no FX conversion.</p>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.useRetailAsCustomsProxy}
                onChange={(e) =>
                  set({ useRetailAsCustomsProxy: e.target.checked })
                }
              />
              Use baseline retail as customs-value proxy (illustrative)
            </label>

            {!input.useRetailAsCustomsProxy ? (
              <div>
                <label className={labelClass} htmlFor="tpt-customs">
                  Customs value per pack
                </label>
                <input
                  id="tpt-customs"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.customsValuePerPack}
                  onChange={(e) =>
                    set({ customsValuePerPack: e.target.value })
                  }
                />
                <FieldError message={errors.customsValuePerPack} />
                <p className={hintClass}>
                  Duty basis—usually not the shelf price.
                </p>
              </div>
            ) : null}

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="tpt-rate">
                  Tariff rate (%)
                </label>
                <input
                  id="tpt-rate"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.tariffRatePercent}
                  onChange={(e) => set({ tariffRatePercent: e.target.value })}
                />
                <FieldError message={errors.tariffRatePercent} />
              </div>
              <div>
                <label className={labelClass} htmlFor="tpt-pass">
                  Tariff pass-through (%)
                </label>
                <input
                  id="tpt-pass"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.tariffPassThroughPercent}
                  onChange={(e) =>
                    set({ tariffPassThroughPercent: e.target.value })
                  }
                />
                <FieldError message={errors.tariffPassThroughPercent} />
                <p className={hintClass}>
                  0% = fully absorbed; 100% = full duty added to modeled retail.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="tpt-charges">
                  Other import charges / pack
                </label>
                <input
                  id="tpt-charges"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.additionalImportChargesPerPack}
                  onChange={(e) =>
                    set({ additionalImportChargesPerPack: e.target.value })
                  }
                />
                <FieldError message={errors.additionalImportChargesPerPack} />
              </div>
              <div>
                <label className={labelClass} htmlFor="tpt-tax">
                  Sales tax on modeled price (%)
                </label>
                <input
                  id="tpt-tax"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.salesTaxRatePercent}
                  onChange={(e) =>
                    set({ salesTaxRatePercent: e.target.value })
                  }
                />
                <FieldError message={errors.salesTaxRatePercent} />
              </div>
            </div>
          </div>
        ) : null}
      </Section>

      <Section
        title="Advanced"
        open={input.advancedOpen}
        onToggle={() => set({ advancedOpen: !input.advancedOpen })}
      >
        {input.mode === 'rolls-needed' ? (
          <div>
            <label className={labelClass} htmlFor="tpt-safety">
              Safety stock (%)
            </label>
            <input
              id="tpt-safety"
              className={inputClass}
              inputMode="decimal"
              value={input.safetyStockPercent}
              onChange={(e) => set({ safetyStockPercent: e.target.value })}
            />
            <FieldError message={errors.safetyStockPercent} />
          </div>
        ) : (
          <p className={hintClass}>
            Safety stock applies in rolls-needed mode.
          </p>
        )}
      </Section>

      <Section
        title="US vs Canada / domestic compare"
        open={input.compareOpen}
        onToggle={() => set({ compareOpen: !input.compareOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeUsCanadaCompare}
            onChange={(e) =>
              set({ includeUsCanadaCompare: e.target.checked })
            }
          />
          Compare US vs Canada packs (user FX rate)
        </label>
        {input.includeUsCanadaCompare ? (
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="tpt-fx">
                CAD per 1 USD (user-supplied)
              </label>
              <input
                id="tpt-fx"
                className={inputClass}
                inputMode="decimal"
                value={input.cadPerUsd}
                onChange={(e) => set({ cadPerUsd: e.target.value })}
              />
              <FieldError message={errors.cadPerUsd} />
              <p className={hintClass}>
                Not a live exchange rate—enter a dated rate you trust.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2 rounded-lg border border-border p-3">
                <p className="text-sm font-medium text-accent">United States</p>
                <input
                  className={inputClass}
                  aria-label="US price per pack"
                  placeholder="Price / pack USD"
                  value={input.usPricePerPack}
                  onChange={(e) => set({ usPricePerPack: e.target.value })}
                />
                <FieldError message={errors.usPricePerPack} />
                <input
                  className={inputClass}
                  aria-label="US rolls per pack"
                  placeholder="Rolls / pack"
                  value={input.usRollsPerPack}
                  onChange={(e) => set({ usRollsPerPack: e.target.value })}
                />
                <FieldError message={errors.usRollsPerPack} />
                <input
                  className={inputClass}
                  aria-label="US sheets per roll"
                  placeholder="Sheets / roll"
                  value={input.usSheetsPerRoll}
                  onChange={(e) => set({ usSheetsPerRoll: e.target.value })}
                />
                <FieldError message={errors.usSheetsPerRoll} />
              </div>
              <div className="space-y-2 rounded-lg border border-border p-3">
                <p className="text-sm font-medium text-accent">Canada</p>
                <input
                  className={inputClass}
                  aria-label="Canada price per pack"
                  placeholder="Price / pack CAD"
                  value={input.caPricePerPack}
                  onChange={(e) => set({ caPricePerPack: e.target.value })}
                />
                <FieldError message={errors.caPricePerPack} />
                <input
                  className={inputClass}
                  aria-label="Canada rolls per pack"
                  placeholder="Rolls / pack"
                  value={input.caRollsPerPack}
                  onChange={(e) => set({ caRollsPerPack: e.target.value })}
                />
                <FieldError message={errors.caRollsPerPack} />
                <input
                  className={inputClass}
                  aria-label="Canada sheets per roll"
                  placeholder="Sheets / roll"
                  value={input.caSheetsPerRoll}
                  onChange={(e) => set({ caSheetsPerRoll: e.target.value })}
                />
                <FieldError message={errors.caSheetsPerRoll} />
              </div>
            </div>
          </div>
        ) : null}

        <label className="mt-3 flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeDomesticCompare}
            onChange={(e) =>
              set({ includeDomesticCompare: e.target.checked })
            }
          />
          Compare domestic alternative vs modeled import
        </label>
        {input.includeDomesticCompare ? (
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="tpt-dom-price">
                Domestic price / pack
              </label>
              <input
                id="tpt-dom-price"
                className={inputClass}
                value={input.domesticPricePerPack}
                onChange={(e) =>
                  set({ domesticPricePerPack: e.target.value })
                }
              />
              <FieldError message={errors.domesticPricePerPack} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tpt-dom-rpp">
                Domestic rolls / pack
              </label>
              <input
                id="tpt-dom-rpp"
                className={inputClass}
                value={input.domesticRollsPerPack}
                onChange={(e) =>
                  set({ domesticRollsPerPack: e.target.value })
                }
              />
              <FieldError message={errors.domesticRollsPerPack} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tpt-dom-sheets">
                Domestic sheets / roll
              </label>
              <input
                id="tpt-dom-sheets"
                className={inputClass}
                value={input.domesticSheetsPerRoll}
                onChange={(e) =>
                  set({ domesticSheetsPerRoll: e.target.value })
                }
              />
              <FieldError message={errors.domesticSheetsPerRoll} />
            </div>
          </div>
        ) : null}
      </Section>

      <Section
        title="Tariff / pass-through scenarios"
        open={input.scenarioOpen}
        onToggle={() => set({ scenarioOpen: !input.scenarioOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeScenarios}
            onChange={(e) => set({ includeScenarios: e.target.checked })}
          />
          Show hypothetical tariff &amp; pass-through tables
        </label>
        {input.includeScenarios ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="tpt-alt-rate">
                Custom alt tariff (%)
              </label>
              <input
                id="tpt-alt-rate"
                className={inputClass}
                value={input.altTariffRatePercent}
                onChange={(e) =>
                  set({ altTariffRatePercent: e.target.value })
                }
              />
              <FieldError message={errors.altTariffRatePercent} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tpt-alt-pass">
                Custom alt pass-through (%)
              </label>
              <input
                id="tpt-alt-pass"
                className={inputClass}
                value={input.altPassThroughPercent}
                onChange={(e) =>
                  set({ altPassThroughPercent: e.target.value })
                }
              />
              <FieldError message={errors.altPassThroughPercent} />
            </div>
            <p className={`${hintClass} sm:col-span-2`}>
              Preset rates (0–25%) are hypothetical scenarios—not current law.
            </p>
          </div>
        ) : null}
      </Section>

      {errors.form ? <FieldError message={errors.form} /> : null}
    </div>
  );
}
