'use client';

import type {
  RiverRockFieldErrors,
  RiverRockInput,
  RiverRockResult,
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
  input: RiverRockInput;
  errors: RiverRockFieldErrors;
  result: RiverRockResult | null;
  onChange: (input: RiverRockInput) => void;
}

export function RiverRockForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RiverRockInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate river rock volume and tonnes (ρ = 1,425 kg/m³) with wastage.
        Optional PKR cost by tonne or m³. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="rrk-l">
          Length
        </label>
        <div className={shellClass}>
          <input
            id="rrk-l"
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
      <div>
        <label className={labelClass} htmlFor="rrk-w">
          Width
        </label>
        <div className={shellClass}>
          <input
            id="rrk-w"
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
        <label className={labelClass} htmlFor="rrk-d">
          Depth
        </label>
        <div className={shellClass}>
          <input
            id="rrk-d"
            className={inputClass}
            inputMode="decimal"
            value={input.depthCm}
            onChange={(e) => set({ depthCm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.depthCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.depthCm}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="rrk-waste">
          Wastage
        </label>
        <div className={shellClass}>
          <input
            id="rrk-waste"
            className={inputClass}
            inputMode="decimal"
            value={input.wastePct}
            onChange={(e) => set({ wastePct: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>%</span>
        </div>
        {errors.wastePct ? (
          <p className="mt-1 text-xs text-rose-600">{errors.wastePct}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.areaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Volume needed</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.volumeM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Weight needed</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.weightT} t` : '—'}
          </span>
        </div>
      </div>

      <p className="text-[13px] font-semibold text-accent">Optional cost (PKR)</p>
      <div>
        <label className={labelClass} htmlFor="rrk-pt">
          Price per tonne
        </label>
        <div className={shellClass}>
          <input
            id="rrk-pt"
            className={inputClass}
            inputMode="decimal"
            value={input.pricePerTonne}
            onChange={(e) =>
              set({ pricePerTonne: e.target.value, pricePerM3: '' })
            }
            autoComplete="off"
          />
          <span className={unitClass}>PKR/t</span>
        </div>
        {errors.pricePerTonne ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pricePerTonne}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="rrk-pv">
          Price per cubic metre
        </label>
        <div className={shellClass}>
          <input
            id="rrk-pv"
            className={inputClass}
            inputMode="decimal"
            value={input.pricePerM3}
            onChange={(e) =>
              set({ pricePerM3: e.target.value, pricePerTonne: '' })
            }
            autoComplete="off"
          />
          <span className={unitClass}>PKR/m³</span>
        </div>
        {errors.pricePerM3 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pricePerM3}</p>
        ) : null}
      </div>
      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Total cost</span>
        <span className="tabular-nums text-accent">
          {result?.totalCostPkr != null ? `${result.totalCostPkr} PKR` : '—'}
        </span>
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
