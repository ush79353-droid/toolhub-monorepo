'use client';

import type { RockFieldErrors, RockInput, RockResult } from './types';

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
  input: RockInput;
  errors: RockFieldErrors;
  result: RockResult | null;
  onChange: (input: RockInput) => void;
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
      <label className={labelClass} htmlFor={`rock-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rock-${id}`}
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

export function RockForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RockInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Rectangular rock gravel fill (ρ = 1,800 kg/m³). Optional waste and
        PKR/t cost. Educational only.
      </p>

      <p className="text-[13px] font-semibold text-accent">
        Shape of the space to fill: Rectangular
      </p>
      <Field
        id="lengthM"
        label="Length"
        unit="m"
        value={input.lengthM}
        error={errors.lengthM}
        onChange={(lengthM) => set({ lengthM })}
      />
      <Field
        id="widthM"
        label="Width"
        unit="m"
        value={input.widthM}
        error={errors.widthM}
        onChange={(widthM) => set({ widthM })}
      />
      <Field
        id="depthCm"
        label="Depth"
        unit="cm"
        value={input.depthCm}
        error={errors.depthCm}
        onChange={(depthCm) => set({ depthCm })}
      />

      <label className="flex items-center gap-2 text-[13px] text-accent">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-border"
          checked={input.includeWaste}
          onChange={(e) => set({ includeWaste: e.target.checked })}
        />
        Include waste
      </label>
      {input.includeWaste ? (
        <Field
          id="wastePct"
          label="Waste"
          unit="%"
          value={input.wastePct}
          error={errors.wastePct}
          onChange={(wastePct) => set({ wastePct })}
        />
      ) : null}

      <Field
        id="pricePerTonne"
        label="Price per tonne"
        unit="PKR/t"
        value={input.pricePerTonne}
        error={errors.pricePerTonne}
        onChange={(pricePerTonne) => set({ pricePerTonne })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total volume to fill</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.volumeM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Weight of the rock</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.weightT} t` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Final weight incl. waste
          </span>
          <span className="tabular-nums text-accent">
            {result ? `${result.finalWeightT} t` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost</span>
          <span className="tabular-nums text-accent">
            {result?.totalCostPkr != null ? `${result.totalCostPkr} PKR` : '—'}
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
