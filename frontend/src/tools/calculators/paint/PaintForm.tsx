'use client';

import type { PaintFieldErrors, PaintInput, PaintResult } from './types';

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
  input: PaintInput;
  errors: PaintFieldErrors;
  result: PaintResult | null;
  onChange: (input: PaintInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: keyof PaintInput;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`paint-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`paint-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function PaintForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PaintInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate wall paint volume from room size, openings, coats, and
        coverage. Educational estimate only.
      </p>

      <p className="text-[13px] font-semibold text-accent">Room dimensions</p>
      <Field id="lengthM" label="Length" unit="m" value={input.lengthM} error={errors.lengthM} onChange={(lengthM) => set({ lengthM })} />
      <Field id="widthM" label="Width" unit="m" value={input.widthM} error={errors.widthM} onChange={(widthM) => set({ widthM })} />
      <Field id="floorAreaM2" label="Floor area" unit="m²" value={input.floorAreaM2} error={errors.floorAreaM2} onChange={(floorAreaM2) => set({ floorAreaM2 })} />
      <Field id="ceilingHeightM" label="Ceiling height" unit="m" value={input.ceilingHeightM} error={errors.ceilingHeightM} onChange={(ceilingHeightM) => set({ ceilingHeightM })} />
      <Field id="volumeM3" label="Volume" unit="m³" value={input.volumeM3} error={errors.volumeM3} onChange={(volumeM3) => set({ volumeM3 })} />

      <p className="text-[13px] font-semibold text-accent">Doors</p>
      <Field id="doorHeightCm" label="Door height" unit="cm" value={input.doorHeightCm} error={errors.doorHeightCm} onChange={(doorHeightCm) => set({ doorHeightCm })} />
      <Field id="doorWidthCm" label="Door width" unit="cm" value={input.doorWidthCm} error={errors.doorWidthCm} onChange={(doorWidthCm) => set({ doorWidthCm })} />
      <Field id="doorCount" label="Number of doors" unit="—" value={input.doorCount} error={errors.doorCount} onChange={(doorCount) => set({ doorCount })} />

      <p className="text-[13px] font-semibold text-accent">Windows</p>
      <Field id="windowHeightCm" label="Window height" unit="cm" value={input.windowHeightCm} error={errors.windowHeightCm} onChange={(windowHeightCm) => set({ windowHeightCm })} />
      <Field id="windowWidthCm" label="Window width" unit="cm" value={input.windowWidthCm} error={errors.windowWidthCm} onChange={(windowWidthCm) => set({ windowWidthCm })} />
      <Field id="windowCount" label="Number of windows" unit="—" value={input.windowCount} error={errors.windowCount} onChange={(windowCount) => set({ windowCount })} />

      <p className="text-[13px] font-semibold text-accent">Amount of paint</p>
      <Field id="coats" label="Desired coats" unit="—" value={input.coats} error={errors.coats} onChange={(coats) => set({ coats })} />
      <Field id="efficiencyM2PerL" label="Paint efficiency" unit="m²/L" value={input.efficiencyM2PerL} error={errors.efficiencyM2PerL} onChange={(efficiencyM2PerL) => set({ efficiencyM2PerL })} />
      <Field id="pricePerL" label="Cost per litre" unit="PKR/L" value={input.pricePerL} error={errors.pricePerL} onChange={(pricePerL) => set({ pricePerL })} />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Area to paint</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.paintAreaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Paint needed</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.paintLiters} L` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost</span>
          <span className="tabular-nums text-accent">
            {result?.totalCost != null ? `${result.totalCost} PKR` : '—'}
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
