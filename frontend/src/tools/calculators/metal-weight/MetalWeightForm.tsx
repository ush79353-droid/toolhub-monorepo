'use client';

import {
  METAL_DENSITY_KG_M3,
  METAL_LABELS,
  METAL_SHAPE_LABELS,
  type MetalId,
  type MetalShapeId,
  type MetalWeightFieldErrors,
  type MetalWeightInput,
  type MetalWeightResult,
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
  input: MetalWeightInput;
  errors: MetalWeightFieldErrors;
  result: MetalWeightResult | null;
  onChange: (input: MetalWeightInput) => void;
}

export function MetalWeightForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<MetalWeightInput>) =>
    onChange({ ...input, ...patch });

  const setMetal = (metal: MetalId) => {
    if (metal === 'custom') {
      set({ metal });
      return;
    }
    set({ metal, densityKgM3: String(METAL_DENSITY_KG_M3[metal]) });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate metal piece weight from alloy density and shape volume. Steel
        default 7,860 kg/m³. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="mw-metal">
          Metal
        </label>
        <select
          id="mw-metal"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.metal}
          onChange={(e) => setMetal(e.target.value as MetalId)}
        >
          {(Object.keys(METAL_LABELS) as MetalId[]).map((id) => (
            <option key={id} value={id}>
              {METAL_LABELS[id]}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.showDensity}
          onChange={(e) => set({ showDensity: e.target.checked })}
        />
        Display this material&apos;s density
      </label>

      {input.showDensity || input.metal === 'custom' ? (
        <div>
          <label className={labelClass} htmlFor="mw-dens">
            Density
          </label>
          <div className={shellClass}>
            <input
              id="mw-dens"
              className={inputClass}
              inputMode="decimal"
              value={input.densityKgM3}
              disabled={input.metal !== 'custom'}
              onChange={(e) => set({ densityKgM3: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>kg/m³</span>
          </div>
          {errors.densityKgM3 ? (
            <p className="mt-1 text-xs text-rose-600">{errors.densityKgM3}</p>
          ) : null}
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="mw-shape">
          Shape
        </label>
        <select
          id="mw-shape"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.shape}
          onChange={(e) => set({ shape: e.target.value as MetalShapeId })}
        >
          {(Object.keys(METAL_SHAPE_LABELS) as MetalShapeId[]).map((id) => (
            <option key={id} value={id}>
              {METAL_SHAPE_LABELS[id]}
            </option>
          ))}
        </select>
      </div>

      {input.shape === 'rectangular' ? (
        <>
          <Dim
            id="mw-l"
            label="Length"
            value={input.lengthM}
            error={errors.lengthM}
            onChange={(v) => set({ lengthM: v })}
          />
          <Dim
            id="mw-w"
            label="Width"
            value={input.widthM}
            error={errors.widthM}
            onChange={(v) => set({ widthM: v })}
          />
          <Dim
            id="mw-t"
            label="Thickness"
            value={input.thicknessM}
            error={errors.thicknessM}
            onChange={(v) => set({ thicknessM: v })}
          />
        </>
      ) : null}
      {input.shape === 'sphere' ? (
        <Dim
          id="mw-d"
          label="Diameter"
          value={input.diameterM}
          error={errors.diameterM}
          onChange={(v) => set({ diameterM: v })}
        />
      ) : null}
      {input.shape === 'pipe' ? (
        <>
          <Dim
            id="mw-l"
            label="Length"
            value={input.lengthM}
            error={errors.lengthM}
            onChange={(v) => set({ lengthM: v })}
          />
          <Dim
            id="mw-od"
            label="Outer diameter"
            value={input.outerDiameterM}
            error={errors.outerDiameterM}
            onChange={(v) => set({ outerDiameterM: v })}
          />
          <Dim
            id="mw-wt"
            label="Wall thickness"
            value={input.wallThicknessM}
            error={errors.wallThicknessM}
            onChange={(v) => set({ wallThicknessM: v })}
          />
        </>
      ) : null}
      {input.shape === 'circular' ||
      input.shape === 'wire' ||
      input.shape === 'hexagonal' ? (
        <>
          <Dim
            id="mw-l"
            label="Length"
            value={input.lengthM}
            error={errors.lengthM}
            onChange={(v) => set({ lengthM: v })}
          />
          <Dim
            id="mw-d"
            label={input.shape === 'hexagonal' ? 'Flat-to-flat' : 'Diameter'}
            value={input.diameterM}
            error={errors.diameterM}
            onChange={(v) => set({ diameterM: v })}
          />
        </>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="mw-q">
          Number of metal pieces
        </label>
        <div className={shellClass}>
          <input
            id="mw-q"
            className={inputClass}
            inputMode="decimal"
            value={input.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
            autoComplete="off"
          />
        </div>
        {errors.quantity ? (
          <p className="mt-1 text-xs text-rose-600">{errors.quantity}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total weight</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.totalWeightKg} kg` : '—'}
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

function Dim({
  id,
  label,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        <span className={unitClass}>m</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}
