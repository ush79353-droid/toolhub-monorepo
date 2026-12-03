'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { BATHTUB_CAPACITY_L, SHOWERHEAD_LPM } from './types';
import {
  EXAMPLE_PATCH,
  type BathVolumeMode,
  type BathVsShowerFieldErrors,
  type BathVsShowerInput,
  type BathtubType,
  type ComparisonPeriod,
  type DurationUnit,
  type FlowUnit,
  type HeaterType,
  type ShowerheadType,
  type TempUnit,
  type VolumeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: BathVsShowerInput;
  errors: BathVsShowerFieldErrors;
  onChange: (next: BathVsShowerInput) => void;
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

export function BathVsShowerForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<BathVsShowerInput>) =>
    onChange({ ...input, ...patch });

  const applyShowerhead = (head: ShowerheadType) => {
    if (head === 'custom') {
      set({ showerhead: head });
      return;
    }
    const lpm = SHOWERHEAD_LPM[head];
    const flow =
      input.flowUnit === 'lpm'
        ? String(lpm)
        : String(Math.round((lpm / 3.785411784) * 100) / 100);
    set({ showerhead: head, flowRate: flow });
  };

  const applyBathtub = (tub: BathtubType) => {
    if (tub === 'custom') {
      set({ bathtub: tub });
      return;
    }
    const capL = BATHTUB_CAPACITY_L[tub];
    const cap =
      input.volumeUnit === 'L'
        ? String(capL)
        : String(Math.round((capL / 3.785411784) * 100) / 100);
    set({ bathtub: tub, bathCapacity: cap });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Compare baths and showers by water volume, heating energy, and utility
        costs. Presets are editable estimates—not universal household facts.
      </p>

      <button
        type="button"
        className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
        onClick={() => onChange({ ...input, ...EXAMPLE_PATCH })}
      >
        Load example (8 min · 9.5 L/min · 120 L bath)
      </button>

      <Section
        title="Comparison settings"
        open={input.settingsOpen}
        onToggle={() => set({ settingsOpen: !input.settingsOpen })}
      >
        <fieldset>
          <legend className={labelClass}>Comparison period</legend>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {(
              [
                ['per_use', 'Per use'],
                ['week', 'Weekly'],
                ['month', 'Monthly'],
                ['year', 'Yearly'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="inline-flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="bvs-period"
                  checked={input.period === value}
                  onChange={() =>
                    set({ period: value as ComparisonPeriod })
                  }
                />
                {label}
              </label>
            ))}
          </div>
          <p className={hintClass}>
            Habit totals use each frequency. Substitution savings use bath
            events replaced by showers (equal-frequency).
          </p>
        </fieldset>
        <div>
          <label className={labelClass} htmlFor="bvs-currency">
            Currency (denomination)
          </label>
          <CurrencySelect
            id="bvs-currency"
            value={input.currency}
            onChange={(currency: SupportedCurrency) => set({ currency })}
          />
        </div>
      </Section>

      <Section
        title="Shower preferences"
        open={input.showerOpen}
        onToggle={() => set({ showerOpen: !input.showerOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="bvs-head">
            Showerhead type
          </label>
          <select
            id="bvs-head"
            className={inputClass}
            value={input.showerhead}
            onChange={(e) =>
              applyShowerhead(e.target.value as ShowerheadType)
            }
          >
            <option value="water-saving">Water-saving (~6 L/min)</option>
            <option value="standard">Standard (~9.5 L/min)</option>
            <option value="high-flow">High-flow (~15 L/min)</option>
            <option value="custom">Custom flow rate</option>
          </select>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bvs-dur">
              Shower duration
            </label>
            <input
              id="bvs-dur"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.duration}
              onChange={(e) => set({ duration: e.target.value })}
            />
            {errors.duration ? (
              <p className="mt-1 text-xs text-destructive">{errors.duration}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bvs-dur-u">
              Duration unit
            </label>
            <select
              id="bvs-dur-u"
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
            <label className={labelClass} htmlFor="bvs-flow">
              Flow rate
            </label>
            <input
              id="bvs-flow"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.flowRate}
              onChange={(e) =>
                set({ flowRate: e.target.value, showerhead: 'custom' })
              }
            />
            {errors.flowRate ? (
              <p className="mt-1 text-xs text-destructive">{errors.flowRate}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bvs-flow-u">
              Flow unit
            </label>
            <select
              id="bvs-flow-u"
              className={inputClass}
              value={input.flowUnit}
              onChange={(e) => set({ flowUnit: e.target.value as FlowUnit })}
            >
              <option value="lpm">L/min</option>
              <option value="gpm">US gal/min</option>
            </select>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bvs-st">
              Shower temperature
            </label>
            <input
              id="bvs-st"
              type="number"
              step="any"
              className={inputClass}
              value={input.showerTemp}
              onChange={(e) => set({ showerTemp: e.target.value })}
            />
            {errors.showerTemp ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.showerTemp}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bvs-stu">
              Temp unit
            </label>
            <select
              id="bvs-stu"
              className={inputClass}
              value={input.showerTempUnit}
              onChange={(e) =>
                set({ showerTempUnit: e.target.value as TempUnit })
              }
            >
              <option value="C">°C</option>
              <option value="F">°F</option>
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="bvs-sf">
            Showers per week
          </label>
          <input
            id="bvs-sf"
            type="number"
            min={0}
            step="any"
            className={inputClass}
            value={input.showersPerWeek}
            onChange={(e) => set({ showersPerWeek: e.target.value })}
          />
          {errors.showersPerWeek ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.showersPerWeek}
            </p>
          ) : null}
        </div>
      </Section>

      <Section
        title="Bath preferences"
        open={input.bathOpen}
        onToggle={() => set({ bathOpen: !input.bathOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="bvs-tub">
            Bathtub type
          </label>
          <select
            id="bvs-tub"
            className={inputClass}
            value={input.bathtub}
            onChange={(e) => applyBathtub(e.target.value as BathtubType)}
          >
            <option value="small">Small (~80 L usable)</option>
            <option value="standard">Standard (~160 L usable)</option>
            <option value="large">Large (~200 L usable)</option>
            <option value="custom">Custom</option>
          </select>
        </div>
        <fieldset>
          <legend className={labelClass}>Water volume mode</legend>
          <div className="flex flex-col gap-2 sm:flex-row">
            {(
              [
                ['direct', 'Direct volume used'],
                ['capacity-fill', 'Capacity × fill %'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="inline-flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="bvs-bath-mode"
                  checked={input.bathVolumeMode === value}
                  onChange={() =>
                    set({ bathVolumeMode: value as BathVolumeMode })
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        {input.bathVolumeMode === 'direct' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="bvs-bv">
                Water used per bath
              </label>
              <input
                id="bvs-bv"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.bathVolume}
                onChange={(e) => set({ bathVolume: e.target.value })}
              />
              {errors.bathVolume ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.bathVolume}
                </p>
              ) : (
                <p className={hintClass}>
                  Actual filled volume—not full geometric capacity.
                </p>
              )}
            </div>
            <div>
              <label className={labelClass} htmlFor="bvs-vu">
                Volume unit
              </label>
              <select
                id="bvs-vu"
                className={inputClass}
                value={input.volumeUnit}
                onChange={(e) =>
                  set({ volumeUnit: e.target.value as VolumeUnit })
                }
              >
                <option value="L">Liters</option>
                <option value="gal">US gallons</option>
              </select>
            </div>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="bvs-cap">
                Usable capacity
              </label>
              <input
                id="bvs-cap"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.bathCapacity}
                onChange={(e) =>
                  set({ bathCapacity: e.target.value, bathtub: 'custom' })
                }
              />
              {errors.bathCapacity ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.bathCapacity}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="bvs-fill">
                Fill %
              </label>
              <input
                id="bvs-fill"
                type="number"
                min={0}
                max={100}
                step="any"
                className={inputClass}
                value={input.fillPercent}
                onChange={(e) => set({ fillPercent: e.target.value })}
              />
              {errors.fillPercent ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.fillPercent}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="bvs-vu2">
                Volume unit
              </label>
              <select
                id="bvs-vu2"
                className={inputClass}
                value={input.volumeUnit}
                onChange={(e) =>
                  set({ volumeUnit: e.target.value as VolumeUnit })
                }
              >
                <option value="L">Liters</option>
                <option value="gal">US gallons</option>
              </select>
            </div>
          </div>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bvs-bt">
              Bath temperature
            </label>
            <input
              id="bvs-bt"
              type="number"
              step="any"
              className={inputClass}
              value={input.bathTemp}
              onChange={(e) => set({ bathTemp: e.target.value })}
            />
            {errors.bathTemp ? (
              <p className="mt-1 text-xs text-destructive">{errors.bathTemp}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bvs-btu">
              Temp unit
            </label>
            <select
              id="bvs-btu"
              className={inputClass}
              value={input.bathTempUnit}
              onChange={(e) =>
                set({ bathTempUnit: e.target.value as TempUnit })
              }
            >
              <option value="C">°C</option>
              <option value="F">°F</option>
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="bvs-bf">
            Baths per week
          </label>
          <input
            id="bvs-bf"
            type="number"
            min={0}
            step="any"
            className={inputClass}
            value={input.bathsPerWeek}
            onChange={(e) => set({ bathsPerWeek: e.target.value })}
          />
          {errors.bathsPerWeek ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.bathsPerWeek}
            </p>
          ) : null}
        </div>
      </Section>

      <Section
        title="Water & energy costs"
        open={input.costsOpen}
        onToggle={() => set({ costsOpen: !input.costsOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="bvs-wp">
            Water + wastewater cost (per m³)
          </label>
          <input
            id="bvs-wp"
            type="number"
            min={0}
            step="any"
            className={inputClass}
            value={input.waterPricePerM3}
            onChange={(e) => set({ waterPricePerM3: e.target.value })}
          />
          {errors.waterPricePerM3 ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.waterPricePerM3}
            </p>
          ) : (
            <p className={hintClass}>1 m³ = 1,000 liters.</p>
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bvs-in">
              Incoming water temperature
            </label>
            <input
              id="bvs-in"
              type="number"
              step="any"
              className={inputClass}
              value={input.inletTemp}
              onChange={(e) => set({ inletTemp: e.target.value })}
            />
            {errors.inletTemp ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.inletTemp}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bvs-inu">
              Temp unit
            </label>
            <select
              id="bvs-inu"
              className={inputClass}
              value={input.inletTempUnit}
              onChange={(e) =>
                set({ inletTempUnit: e.target.value as TempUnit })
              }
            >
              <option value="C">°C</option>
              <option value="F">°F</option>
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="bvs-ht">
            Water heater type
          </label>
          <select
            id="bvs-ht"
            className={inputClass}
            value={input.heaterType}
            onChange={(e) =>
              set({ heaterType: e.target.value as HeaterType })
            }
          >
            <option value="electric">Electric resistance</option>
            <option value="gas">Gas</option>
            <option value="heat-pump">Heat pump</option>
          </select>
        </div>
        {input.heaterType === 'heat-pump' ? (
          <div>
            <label className={labelClass} htmlFor="bvs-cop">
              Heat pump COP
            </label>
            <input
              id="bvs-cop"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.heatPumpCOP}
              onChange={(e) => set({ heatPumpCOP: e.target.value })}
            />
            {errors.heatPumpCOP ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.heatPumpCOP}
              </p>
            ) : null}
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="bvs-eff">
              Heater efficiency (%)
            </label>
            <input
              id="bvs-eff"
              type="number"
              min={0}
              max={100}
              step="any"
              className={inputClass}
              value={input.heaterEfficiency}
              onChange={(e) => set({ heaterEfficiency: e.target.value })}
            />
            {errors.heaterEfficiency ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.heaterEfficiency}
              </p>
            ) : null}
          </div>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bvs-ep">
              Electricity price / kWh
            </label>
            <input
              id="bvs-ep"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.electricityPricePerKwh}
              onChange={(e) =>
                set({ electricityPricePerKwh: e.target.value })
              }
            />
            {errors.electricityPricePerKwh ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.electricityPricePerKwh}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bvs-gp">
              Gas price / fuel-kWh
            </label>
            <input
              id="bvs-gp"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.gasPricePerKwh}
              onChange={(e) => set({ gasPricePerKwh: e.target.value })}
            />
            {errors.gasPricePerKwh ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.gasPricePerKwh}
              </p>
            ) : (
              <p className={hintClass}>Used only for gas heaters.</p>
            )}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bvs-ee">
              Electric emissions (kg CO₂e/kWh)
            </label>
            <input
              id="bvs-ee"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.electricEmissionsKgPerKwh}
              onChange={(e) =>
                set({ electricEmissionsKgPerKwh: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="bvs-ge">
              Gas emissions (kg CO₂e/kWh)
            </label>
            <input
              id="bvs-ge"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.gasEmissionsKgPerKwh}
              onChange={(e) => set({ gasEmissionsKgPerKwh: e.target.value })}
            />
          </div>
        </div>
        <p className={hintClass}>
          Emissions factors are optional illustrative values—not a full life-cycle
          footprint.
        </p>
        {errors.form ? (
          <p className="text-xs text-destructive">{errors.form}</p>
        ) : null}
      </Section>
    </div>
  );
}
