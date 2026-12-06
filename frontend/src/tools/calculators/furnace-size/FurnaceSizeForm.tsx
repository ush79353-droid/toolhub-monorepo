'use client';

import type {
  ClimateIndicator,
  ClimateZone,
  FurnaceSizeFieldErrors,
  FurnaceSizeInput,
  FurnaceSizeResult,
  InsulationLevel,
  SunlightLevel,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: FurnaceSizeInput;
  errors: FurnaceSizeFieldErrors;
  result: FurnaceSizeResult | null;
  onChange: (input: FurnaceSizeInput) => void;
}

export function FurnaceSizeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FurnaceSizeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate furnace BTU/h capacity from climate, floor area, insulation,
        sunlight, and efficiency. Educational only — not Manual J.
      </p>

      <p className="text-[13px] font-semibold text-accent">
        Environment &amp; home details
      </p>

      <div>
        <label className={labelClass} htmlFor="fsz-ind">
          Indicator
        </label>
        <div className={shellClass}>
          <select
            id="fsz-ind"
            className={`${inputClass} appearance-none`}
            value={input.indicator}
            onChange={(e) =>
              set({ indicator: e.target.value as ClimateIndicator })
            }
          >
            <option value="zone">Climate zone</option>
            <option value="outdoor_temp">Average outdoor temperature</option>
          </select>
        </div>
      </div>

      {input.indicator === 'zone' ? (
        <div>
          <label className={labelClass} htmlFor="fsz-zone">
            Climate zone
          </label>
          <div className={shellClass}>
            <select
              id="fsz-zone"
              className={`${inputClass} appearance-none`}
              value={input.climateZone}
              onChange={(e) =>
                set({
                  climateZone: Number(e.target.value) as ClimateZone,
                })
              }
            >
              <option value={1}>Zone 1 (21°C and up)</option>
              <option value={2}>Zone 2 (16 to 20°C)</option>
              <option value={3}>Zone 3 (11 to 15°C)</option>
              <option value={4}>Zone 4 (6 to 10°C)</option>
              <option value={5}>Zone 5 (−4 to 5°C)</option>
              <option value={6}>Zone 6 (−9 to −5°C)</option>
              <option value={7}>Zone 7 (−19 to −10°C)</option>
              <option value={8}>Zone 8 (−24 to −20°C)</option>
              <option value={9}>Zone 9 (−25°C and below)</option>
            </select>
          </div>
        </div>
      ) : (
        <div>
          <label className={labelClass} htmlFor="fsz-temp">
            Average outdoor temperature
          </label>
          <div className={shellClass}>
            <input
              id="fsz-temp"
              className={inputClass}
              inputMode="decimal"
              value={input.outdoorTempC}
              onChange={(e) => set({ outdoorTempC: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>°C</span>
          </div>
          {errors.outdoorTempC ? (
            <p className="mt-1 text-xs text-rose-600">{errors.outdoorTempC}</p>
          ) : null}
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="fsz-area">
          Room floor area
        </label>
        <div className={shellClass}>
          <input
            id="fsz-area"
            className={inputClass}
            inputMode="decimal"
            value={input.floorAreaM2}
            onChange={(e) => set({ floorAreaM2: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m²</span>
        </div>
        {errors.floorAreaM2 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.floorAreaM2}</p>
        ) : null}
      </div>

      <fieldset className="space-y-2">
        <legend className={labelClass}>Insulation</legend>
        {(
          [
            ['light', 'Lightly insulated (lots of leakage)'],
            ['average', 'Average insulation'],
            ['heavy', 'Heavily insulated (no leakage)'],
          ] as const
        ).map(([value, label]) => (
          <label
            key={value}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              name="fsz-ins"
              checked={input.insulation === value}
              onChange={() => set({ insulation: value as InsulationLevel })}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <fieldset className="space-y-2">
        <legend className={labelClass}>Sunlight</legend>
        {(
          [
            ['sunny', 'Sunny'],
            ['neither', 'Neither shaded nor sunny'],
            ['shaded', 'Shaded'],
          ] as const
        ).map(([value, label]) => (
          <label
            key={value}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              name="fsz-sun"
              checked={input.sunlight === value}
              onChange={() => set({ sunlight: value as SunlightLevel })}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="fsz-eff">
          Furnace efficiency
        </label>
        <div className={shellClass}>
          <input
            id="fsz-eff"
            className={inputClass}
            inputMode="decimal"
            value={input.efficiencyPercent}
            onChange={(e) => set({ efficiencyPercent: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>%</span>
        </div>
        {errors.efficiencyPercent ? (
          <p className="mt-1 text-xs text-rose-600">
            {errors.efficiencyPercent}
          </p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Minimum furnace capacity
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.minCapacityBtuH} BTU/h` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Maximum furnace capacity
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.maxCapacityBtuH} BTU/h` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
