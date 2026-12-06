'use client';

import type {
  LandscapeRockFieldErrors,
  LandscapeRockInput,
  LandscapeRockResult,
  LandscapeRockShape,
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
  input: LandscapeRockInput;
  errors: LandscapeRockFieldErrors;
  result: LandscapeRockResult | null;
  onChange: (input: LandscapeRockInput) => void;
}

export function LandscapeRockForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<LandscapeRockInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate landscaping rock volume from bed area and depth. Default 10%
        waste. Educational only.
      </p>

      <fieldset className="space-y-2">
        <legend className={labelClass}>Bed shape</legend>
        {(
          [
            ['rectangular', 'Rectangular'],
            ['circular', 'Circular'],
          ] as const
        ).map(([value, label]) => (
          <label
            key={value}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              name="lr-shape"
              checked={input.shape === value}
              onChange={() => set({ shape: value as LandscapeRockShape })}
            />
            {label}
          </label>
        ))}
      </fieldset>

      {input.shape === 'rectangular' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="lr-l">
              Length
            </label>
            <div className={shellClass}>
              <input
                id="lr-l"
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
            <label className={labelClass} htmlFor="lr-w">
              Width
            </label>
            <div className={shellClass}>
              <input
                id="lr-w"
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
        </>
      ) : (
        <div>
          <label className={labelClass} htmlFor="lr-d">
            Diameter
          </label>
          <div className={shellClass}>
            <input
              id="lr-d"
              className={inputClass}
              inputMode="decimal"
              value={input.diameterM}
              onChange={(e) => set({ diameterM: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>m</span>
          </div>
          {errors.diameterM ? (
            <p className="mt-1 text-xs text-rose-600">{errors.diameterM}</p>
          ) : null}
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="lr-depth">
          Depth
        </label>
        <div className={shellClass}>
          <input
            id="lr-depth"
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

      <div className="rounded-lg border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-accent"
          onClick={() => set({ showWaste: !input.showWaste })}
          aria-expanded={input.showWaste}
        >
          Adjust waste factor
          <span className="text-xs text-muted-foreground">
            {input.showWaste ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.showWaste ? (
          <div className="border-t border-border px-3 py-3">
            <label className={labelClass} htmlFor="lr-waste">
              Waste
            </label>
            <div className={shellClass}>
              <input
                id="lr-waste"
                className={inputClass}
                inputMode="decimal"
                value={input.wastePercent}
                onChange={(e) => set({ wastePercent: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>%</span>
            </div>
            {errors.wastePercent ? (
              <p className="mt-1 text-xs text-rose-600">{errors.wastePercent}</p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Bed area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.areaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Base volume</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.baseVolumeM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Total landscaping rock needed
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.orderVolumeM3} m³` : '—'}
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
