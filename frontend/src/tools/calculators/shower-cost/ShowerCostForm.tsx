'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  SHOWERHEAD_LPM,
  type DurationUnit,
  type FlowUnit,
  type FrequencyUnit,
  type HeaterType,
  type ShowerCostFieldErrors,
  type ShowerCostInput,
  type ShowerheadPreset,
  type TempUnit,
  type WaterPriceUnit,
} from './types';
import { fromLitersPerMinute, toLitersPerMinute } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: ShowerCostInput;
  errors: ShowerCostFieldErrors;
  onChange: (next: ShowerCostInput) => void;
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

export function ShowerCostForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<ShowerCostInput>) =>
    onChange({ ...input, ...patch });

  const applyShowerhead = (preset: ShowerheadPreset) => {
    if (preset === 'custom') {
      set({ showerhead: preset });
      return;
    }
    const lpm = SHOWERHEAD_LPM[preset];
    const display = fromLitersPerMinute(lpm, input.flowUnit);
    set({
      showerhead: preset,
      flowRate: String(Math.round(display * 1000) / 1000),
    });
  };

  const changeFlowUnit = (next: FlowUnit) => {
    const n = Number(input.flowRate.trim().replace(/,/g, ''));
    if (!Number.isFinite(n) || n < 0) {
      set({ flowUnit: next });
      return;
    }
    const lpm = toLitersPerMinute(n, input.flowUnit);
    const converted = fromLitersPerMinute(lpm, next);
    set({
      flowUnit: next,
      flowRate: String(Math.round(converted * 1000) / 1000),
      showerhead: 'custom',
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate shower water use and costs from flow, duration, household
        habits, and your tariffs. Defaults are illustrative—not local utility
        rates.
      </p>

      <Section
        title="Household shower usage"
        open={input.usageOpen}
        onToggle={() => set({ usageOpen: !input.usageOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="sc-people">
            People in household
          </label>
          <input
            id="sc-people"
            className={inputClass}
            inputMode="numeric"
            value={input.people}
            onChange={(e) => set({ people: e.target.value })}
          />
          <FieldError message={errors.people} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sc-duration">
              Average shower duration
            </label>
            <input
              id="sc-duration"
              className={inputClass}
              inputMode="decimal"
              value={input.duration}
              onChange={(e) => set({ duration: e.target.value })}
            />
            <FieldError message={errors.duration} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sc-dur-unit">
              Duration unit
            </label>
            <select
              id="sc-dur-unit"
              className={inputClass}
              value={input.durationUnit}
              onChange={(e) =>
                set({ durationUnit: e.target.value as DurationUnit })
              }
            >
              <option value="seconds">Seconds</option>
              <option value="minutes">Minutes</option>
              <option value="hours">Hours</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sc-freq">
              Showers per person
            </label>
            <input
              id="sc-freq"
              className={inputClass}
              inputMode="decimal"
              value={input.showersPerPerson}
              onChange={(e) => set({ showersPerPerson: e.target.value })}
            />
            <FieldError message={errors.showersPerPerson} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sc-freq-unit">
              Frequency unit
            </label>
            <select
              id="sc-freq-unit"
              className={inputClass}
              value={input.frequencyUnit}
              onChange={(e) =>
                set({ frequencyUnit: e.target.value as FrequencyUnit })
              }
            >
              <option value="day">Per day</option>
              <option value="week">Per week</option>
              <option value="month">Per avg month</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="sc-head">
            Showerhead preset
          </label>
          <select
            id="sc-head"
            className={inputClass}
            value={input.showerhead}
            onChange={(e) =>
              applyShowerhead(e.target.value as ShowerheadPreset)
            }
          >
            <option value="water-saving">Water-saving (~6 L/min)</option>
            <option value="standard">Standard (~8 L/min)</option>
            <option value="high-flow">High-flow (~15 L/min)</option>
            <option value="custom">Custom</option>
          </select>
          <p className={hintClass}>
            Illustrative presets—not universal product specs. Editable anytime.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sc-flow">
              Shower flow rate
            </label>
            <input
              id="sc-flow"
              className={inputClass}
              inputMode="decimal"
              value={input.flowRate}
              onChange={(e) =>
                set({ flowRate: e.target.value, showerhead: 'custom' })
              }
            />
            <FieldError message={errors.flowRate} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sc-flow-unit">
              Flow unit
            </label>
            <select
              id="sc-flow-unit"
              className={inputClass}
              value={input.flowUnit}
              onChange={(e) => changeFlowUnit(e.target.value as FlowUnit)}
            >
              <option value="L/min">L/min</option>
              <option value="gal/min">US gal/min</option>
              <option value="L/h">L/h</option>
              <option value="gal/h">US gal/h</option>
            </select>
          </div>
        </div>
      </Section>

      <Section
        title="Water and energy details"
        open={input.costsOpen}
        onToggle={() => set({ costsOpen: !input.costsOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="sc-currency">
            Currency
          </label>
          <CurrencySelect
            id="sc-currency"
            value={input.currency}
            onChange={(currency: SupportedCurrency) => set({ currency })}
          />
          <p className={hintClass}>
            Formats amounts only—does not convert FX rates.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sc-water">
              Water supply price
            </label>
            <input
              id="sc-water"
              className={inputClass}
              inputMode="decimal"
              value={input.waterPrice}
              onChange={(e) => set({ waterPrice: e.target.value })}
            />
            <FieldError message={errors.waterPrice} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sc-water-unit">
              Water price unit
            </label>
            <select
              id="sc-water-unit"
              className={inputClass}
              value={input.waterPriceUnit}
              onChange={(e) =>
                set({ waterPriceUnit: e.target.value as WaterPriceUnit })
              }
            >
              <option value="per_m3">Per m³</option>
              <option value="per_L">Per liter</option>
              <option value="per_gal">Per US gallon</option>
              <option value="per_1000_gal">Per 1,000 US gallons</option>
            </select>
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeWastewater}
            onChange={(e) => set({ includeWastewater: e.target.checked })}
          />
          Include wastewater charge
        </label>
        {input.includeWastewater ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="sc-ww">
                Wastewater price
              </label>
              <input
                id="sc-ww"
                className={inputClass}
                inputMode="decimal"
                value={input.wastewaterPrice}
                onChange={(e) => set({ wastewaterPrice: e.target.value })}
              />
              <FieldError message={errors.wastewaterPrice} />
            </div>
            <div>
              <label className={labelClass} htmlFor="sc-ww-unit">
                Wastewater unit
              </label>
              <select
                id="sc-ww-unit"
                className={inputClass}
                value={input.wastewaterPriceUnit}
                onChange={(e) =>
                  set({
                    wastewaterPriceUnit: e.target.value as WaterPriceUnit,
                  })
                }
              >
                <option value="per_m3">Per m³</option>
                <option value="per_L">Per liter</option>
                <option value="per_gal">Per US gallon</option>
                <option value="per_1000_gal">Per 1,000 US gallons</option>
              </select>
            </div>
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sc-energy">
              Energy price (per kWh)
            </label>
            <input
              id="sc-energy"
              className={inputClass}
              inputMode="decimal"
              value={input.energyPrice}
              onChange={(e) => set({ energyPrice: e.target.value })}
            />
            <p className={hintClass}>
              Enter gas as a kWh-equivalent tariff for this model.
            </p>
            <FieldError message={errors.energyPrice} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sc-heater">
              Heating method
            </label>
            <select
              id="sc-heater"
              className={inputClass}
              value={input.heaterType}
              onChange={(e) =>
                set({ heaterType: e.target.value as HeaterType })
              }
            >
              <option value="electric">Electric</option>
              <option value="gas">Gas</option>
              <option value="heat-pump">Heat pump</option>
            </select>
          </div>
        </div>

        {input.heaterType === 'heat-pump' ? (
          <div>
            <label className={labelClass} htmlFor="sc-cop">
              Heat pump COP
            </label>
            <input
              id="sc-cop"
              className={inputClass}
              inputMode="decimal"
              value={input.heatPumpCOP}
              onChange={(e) => set({ heatPumpCOP: e.target.value })}
            />
            <FieldError message={errors.heatPumpCOP} />
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="sc-eff">
              Heater efficiency (%)
            </label>
            <input
              id="sc-eff"
              className={inputClass}
              inputMode="decimal"
              value={input.heaterEfficiency}
              onChange={(e) => set({ heaterEfficiency: e.target.value })}
            />
            <FieldError message={errors.heaterEfficiency} />
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="sc-inlet">
              Cold water (inlet)
            </label>
            <input
              id="sc-inlet"
              className={inputClass}
              inputMode="decimal"
              value={input.inletTemp}
              onChange={(e) => set({ inletTemp: e.target.value })}
            />
            <FieldError message={errors.inletTemp} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sc-temp">
              Shower temperature
            </label>
            <input
              id="sc-temp"
              className={inputClass}
              inputMode="decimal"
              value={input.showerTemp}
              onChange={(e) => set({ showerTemp: e.target.value })}
            />
            <FieldError message={errors.showerTemp} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sc-temp-unit">
              Temp unit
            </label>
            <select
              id="sc-temp-unit"
              className={inputClass}
              value={input.tempUnit}
              onChange={(e) => set({ tempUnit: e.target.value as TempUnit })}
            >
              <option value="C">°C</option>
              <option value="F">°F</option>
            </select>
          </div>
        </div>
        <p className={hintClass}>
          Heating model: raise full shower volume from inlet to shower
          temperature (idealized; ignores mixing/losses).
        </p>
      </Section>

      <Section
        title="Water-saving comparison (optional)"
        open={input.compareOpen}
        onToggle={() => set({ compareOpen: !input.compareOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.compareEnabled}
            onChange={(e) => set({ compareEnabled: e.target.checked })}
          />
          Compare an alternative shower scenario
        </label>
        {input.compareEnabled ? (
          <div className="space-y-3">
            <p className={hintClass}>
              Scenario B uses the same household size, tariffs, and heating
              settings.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="sc-alt-flow">
                  Alt flow rate
                </label>
                <input
                  id="sc-alt-flow"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.altFlowRate}
                  onChange={(e) => set({ altFlowRate: e.target.value })}
                />
                <FieldError message={errors.altFlowRate} />
              </div>
              <div>
                <label className={labelClass} htmlFor="sc-alt-flow-unit">
                  Alt flow unit
                </label>
                <select
                  id="sc-alt-flow-unit"
                  className={inputClass}
                  value={input.altFlowUnit}
                  onChange={(e) =>
                    set({ altFlowUnit: e.target.value as FlowUnit })
                  }
                >
                  <option value="L/min">L/min</option>
                  <option value="gal/min">US gal/min</option>
                  <option value="L/h">L/h</option>
                  <option value="gal/h">US gal/h</option>
                </select>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="sc-alt-dur">
                  Alt duration
                </label>
                <input
                  id="sc-alt-dur"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.altDuration}
                  onChange={(e) => set({ altDuration: e.target.value })}
                />
                <FieldError message={errors.altDuration} />
              </div>
              <div>
                <label className={labelClass} htmlFor="sc-alt-dur-unit">
                  Alt duration unit
                </label>
                <select
                  id="sc-alt-dur-unit"
                  className={inputClass}
                  value={input.altDurationUnit}
                  onChange={(e) =>
                    set({ altDurationUnit: e.target.value as DurationUnit })
                  }
                >
                  <option value="seconds">Seconds</option>
                  <option value="minutes">Minutes</option>
                  <option value="hours">Hours</option>
                </select>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="sc-alt-freq">
                  Alt showers / person
                </label>
                <input
                  id="sc-alt-freq"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.altShowersPerPerson}
                  onChange={(e) => set({ altShowersPerPerson: e.target.value })}
                />
                <FieldError message={errors.altShowersPerPerson} />
              </div>
              <div>
                <label className={labelClass} htmlFor="sc-alt-freq-unit">
                  Alt frequency unit
                </label>
                <select
                  id="sc-alt-freq-unit"
                  className={inputClass}
                  value={input.altFrequencyUnit}
                  onChange={(e) =>
                    set({
                      altFrequencyUnit: e.target.value as FrequencyUnit,
                    })
                  }
                >
                  <option value="day">Per day</option>
                  <option value="week">Per week</option>
                  <option value="month">Per avg month</option>
                </select>
              </div>
            </div>
          </div>
        ) : null}
      </Section>

      <FieldError message={errors.form} />
    </div>
  );
}
