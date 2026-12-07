'use client';

import type { GroutFieldErrors, GroutInput, GroutResult } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: GroutInput;
  errors: GroutFieldErrors;
  result: GroutResult | null;
  onChange: (input: GroutInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`grout-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`grout-${id}`}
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

function Readout({
  label,
  unit,
  value,
}: {
  label: string;
  unit: string;
  value: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function GroutForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<GroutInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni joint ratio R = (l×w)/((l+g)×(w+g)). Grout volume = A(1−R)×depth.
        Bags use 1,600 kg/m³ and 50% dry material by default.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Area to be tiled</p>
        <Field
          id="L"
          label="Length of the area (L)"
          unit="m"
          value={input.lengthM}
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Field
          id="W"
          label="Width of the area (W)"
          unit="m"
          value={input.widthM}
          error={errors.widthM}
          onChange={(widthM) => set({ widthM })}
        />
        <Readout
          label="Total area to be tiled"
          unit="m²"
          value={result ? result.areaM2.toFixed(4) : '—'}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Tile details</p>
        <Field
          id="l"
          label="Length of tile (l)"
          unit="cm"
          value={input.tileLengthCm}
          error={errors.tileLengthCm}
          onChange={(tileLengthCm) => set({ tileLengthCm })}
        />
        <Field
          id="w"
          label="Width of tile (w)"
          unit="cm"
          value={input.tileWidthCm}
          error={errors.tileWidthCm}
          onChange={(tileWidthCm) => set({ tileWidthCm })}
        />
        <Readout
          label="Area covered by a single tile"
          unit="cm²"
          value={result ? result.tileAreaCm2.toFixed(2) : '—'}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Gap details</p>
        <Field
          id="g"
          label="Gap width (g)"
          unit="mm"
          value={input.gapWidthMm}
          error={errors.gapWidthMm}
          onChange={(gapWidthMm) => set({ gapWidthMm })}
        />
        <Field
          id="d"
          label="Gap depth"
          unit="mm"
          value={input.gapDepthMm}
          error={errors.gapDepthMm}
          onChange={(gapDepthMm) => set({ gapDepthMm })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Grout requirements</p>
        <Readout
          label="Grout volume"
          unit="cm³"
          value={result ? result.volumeCm3.toFixed(2) : '—'}
        />
        <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showMaterial}
            onChange={(e) => set({ showMaterial: e.target.checked })}
          />
          Show grout material details
        </label>
        {input.showMaterial ? (
          <div className="space-y-3 border-t border-border pt-3">
            <Field
              id="rho"
              label="Grout density"
              unit="kg/m³"
              value={input.densityKgM3}
              error={errors.densityKgM3}
              onChange={(densityKgM3) => set({ densityKgM3 })}
            />
            <Field
              id="dry"
              label="Dry material percentage"
              unit="%"
              value={input.dryMaterialPct}
              error={errors.dryMaterialPct}
              onChange={(dryMaterialPct) => set({ dryMaterialPct })}
            />
            <Readout
              label="Wet grout weight"
              unit="kg"
              value={result ? result.wetWeightKg.toFixed(4) : '—'}
            />
            <Readout
              label="Dry grout weight"
              unit="kg"
              value={result ? result.dryWeightKg.toFixed(4) : '—'}
            />
          </div>
        ) : null}
        <Field
          id="bag"
          label="Weight per bag"
          unit="kg"
          value={input.weightPerBagKg}
          error={errors.weightPerBagKg}
          onChange={(weightPerBagKg) => set({ weightPerBagKg })}
        />
        <Readout
          label="Number of bags needed"
          unit="—"
          value={result ? String(result.bagsNeeded) : '—'}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">{result.interpretation}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
