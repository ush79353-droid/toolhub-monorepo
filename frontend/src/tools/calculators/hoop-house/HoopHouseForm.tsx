'use client';

import type {
  CoverMaterial,
  GreenhouseType,
  HoopHouseFieldErrors,
  HoopHouseInput,
  HoopHouseResult,
} from './types';
import { uForMaterial } from './types';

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
  input: HoopHouseInput;
  errors: HoopHouseFieldErrors;
  result: HoopHouseResult | null;
  onChange: (input: HoopHouseInput) => void;
}

export function HoopHouseForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<HoopHouseInput>) =>
    onChange({ ...input, ...patch });
  const uLocked = input.coverMaterial !== 'custom';
  const showH2 = input.greenhouseType !== 'quonset';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate greenhouse cover area, conductive heat loss, heater capacity,
        and optional material cost. Educational only.
      </p>

      <p className="text-[13px] font-semibold text-accent">Greenhouse details</p>
      <div>
        <label className={labelClass} htmlFor="hh-type">
          Greenhouse type
        </label>
        <div className={shellClass}>
          <select
            id="hh-type"
            className={`${inputClass} appearance-none`}
            value={input.greenhouseType}
            onChange={(e) =>
              set({ greenhouseType: e.target.value as GreenhouseType })
            }
          >
            <option value="gabled">Gabled roof</option>
            <option value="quonset">Quonset hut</option>
            <option value="lean_to">Lean-to</option>
            <option value="arched">Arched roof</option>
          </select>
        </div>
      </div>

      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">
          Total height (H1 + H2)
        </span>
        <span className="tabular-nums text-accent">
          {result ? `${result.totalHeightM} m` : '—'}
        </span>
      </div>

      <div>
        <label className={labelClass} htmlFor="hh-h1">
          Height of sidewalls (H1)
        </label>
        <div className={shellClass}>
          <input
            id="hh-h1"
            className={inputClass}
            inputMode="decimal"
            value={input.sidewallHeightM}
            onChange={(e) => set({ sidewallHeightM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.sidewallHeightM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.sidewallHeightM}</p>
        ) : null}
      </div>

      {showH2 ? (
        <div>
          <label className={labelClass} htmlFor="hh-h2">
            Gable / roof rise (H2)
          </label>
          <div className={shellClass}>
            <input
              id="hh-h2"
              className={inputClass}
              inputMode="decimal"
              value={input.gableHeightM}
              onChange={(e) => set({ gableHeightM: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>m</span>
          </div>
          {errors.gableHeightM ? (
            <p className="mt-1 text-xs text-rose-600">{errors.gableHeightM}</p>
          ) : null}
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="hh-w">
          Total width (W)
        </label>
        <div className={shellClass}>
          <input
            id="hh-w"
            className={inputClass}
            inputMode="decimal"
            value={input.widthM}
            onChange={(e) => set({ widthM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.widthM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.widthM}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="hh-l">
          Length (L)
        </label>
        <div className={shellClass}>
          <input
            id="hh-l"
            className={inputClass}
            inputMode="decimal"
            value={input.lengthM}
            onChange={(e) => set({ lengthM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.lengthM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.lengthM}</p>
        ) : null}
      </div>

      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Surface area</span>
        <span className="tabular-nums text-accent">
          {result ? `${result.surfaceAreaM2} m²` : '—'}
        </span>
      </div>

      <p className="text-[13px] font-semibold text-accent">
        Material / environment
      </p>
      <div>
        <label className={labelClass} htmlFor="hh-mat">
          Cover material
        </label>
        <div className={shellClass}>
          <select
            id="hh-mat"
            className={`${inputClass} appearance-none`}
            value={input.coverMaterial}
            onChange={(e) => {
              const coverMaterial = e.target.value as CoverMaterial;
              set({
                coverMaterial,
                heatLossCoefficient: uForMaterial(coverMaterial),
              });
            }}
          >
            <option value="poly_4mm">Polyethylene (4 mm)</option>
            <option value="poly_6mm">Polyethylene (6 mm)</option>
            <option value="polycarbonate">Polycarbonate</option>
            <option value="glass">Glass</option>
            <option value="custom">Custom U-value</option>
          </select>
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="hh-u">
          Heat-loss coefficient
        </label>
        <div className={shellClass}>
          <input
            id="hh-u"
            className={inputClass}
            inputMode="decimal"
            value={input.heatLossCoefficient}
            onChange={(e) => set({ heatLossCoefficient: e.target.value })}
            readOnly={uLocked}
            autoComplete="off"
          />
          <span className={unitClass}>W/(m²·K)</span>
        </div>
        {errors.heatLossCoefficient ? (
          <p className="mt-1 text-xs text-rose-600">
            {errors.heatLossCoefficient}
          </p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="hh-tin">
          Inside temperature
        </label>
        <div className={shellClass}>
          <input
            id="hh-tin"
            className={inputClass}
            inputMode="decimal"
            value={input.insideTempC}
            onChange={(e) => set({ insideTempC: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>°C</span>
        </div>
        {errors.insideTempC ? (
          <p className="mt-1 text-xs text-rose-600">{errors.insideTempC}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="hh-tout">
          Outside temperature
        </label>
        <div className={shellClass}>
          <input
            id="hh-tout"
            className={inputClass}
            inputMode="decimal"
            value={input.outsideTempC}
            onChange={(e) => set({ outsideTempC: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>°C</span>
        </div>
        {errors.outsideTempC ? (
          <p className="mt-1 text-xs text-rose-600">{errors.outsideTempC}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <p className="mb-1 text-[13px] font-semibold text-accent">
          Heat loss and heater details
        </p>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Conductive heat loss
          </span>
          <span className="tabular-nums text-accent">
            {result ? `${result.conductiveHeatLossW} W` : '—'}
          </span>
        </div>
        <div>
          <label className={labelClass} htmlFor="hh-eff">
            Heater efficiency
          </label>
          <div className={shellClass}>
            <input
              id="hh-eff"
              className={inputClass}
              inputMode="decimal"
              value={input.heaterEfficiencyPercent}
              onChange={(e) =>
                set({ heaterEfficiencyPercent: e.target.value })
              }
              autoComplete="off"
            />
            <span className={unitClass}>%</span>
          </div>
          {errors.heaterEfficiencyPercent ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.heaterEfficiencyPercent}
            </p>
          ) : null}
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Heater capacity needed
          </span>
          <span className="tabular-nums text-accent">
            {result?.heaterCapacityW != null
              ? `${result.heaterCapacityW} W`
              : '—'}
          </span>
        </div>
        <div>
          <label className={labelClass} htmlFor="hh-price">
            Material price per unit area
          </label>
          <div className={shellClass}>
            <input
              id="hh-price"
              className={inputClass}
              inputMode="decimal"
              value={input.materialPricePerM2}
              onChange={(e) => set({ materialPricePerM2: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>PKR/m²</span>
          </div>
          {errors.materialPricePerM2 ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.materialPricePerM2}
            </p>
          ) : null}
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Material cost</span>
          <span className="tabular-nums text-accent">
            {result?.materialCost != null ? `${result.materialCost} PKR` : '—'}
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
