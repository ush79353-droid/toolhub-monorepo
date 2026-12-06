'use client';

import type {
  DiyShedCostFieldErrors,
  DiyShedCostInput,
  DiyShedCostResult,
  ShedRoofType,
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
  input: DiyShedCostInput;
  errors: DiyShedCostFieldErrors;
  result: DiyShedCostResult | null;
  onChange: (input: DiyShedCostInput) => void;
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
      <label className={labelClass} htmlFor={`shed-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`shed-${id}`}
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

export function DiyShedCostForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DiyShedCostInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate shed floor, wall, and roof areas plus material cost from
        dimensions and unit prices. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="shed-roof">
          Shed roof type
        </label>
        <div className={shellClass}>
          <select
            id="shed-roof"
            className={`${inputClass} appearance-none`}
            value={input.roofType}
            onChange={(e) =>
              set({ roofType: e.target.value as ShedRoofType })
            }
          >
            <option value="slanted">Slanted roof</option>
            <option value="gable">Gable roof</option>
            <option value="flat">Flat roof</option>
          </select>
        </div>
      </div>

      <p className="text-[13px] font-semibold text-accent">Shed details</p>
      <Field
        id="widthM"
        label="Shed width (W)"
        unit="m"
        value={input.widthM}
        error={errors.widthM}
        onChange={(widthM) => set({ widthM })}
      />
      <Field
        id="lengthM"
        label="Shed length (L)"
        unit="m"
        value={input.lengthM}
        error={errors.lengthM}
        onChange={(lengthM) => set({ lengthM })}
      />
      <Field
        id="wallHeightM"
        label="Wall height (H)"
        unit="m"
        value={input.wallHeightM}
        error={errors.wallHeightM}
        onChange={(wallHeightM) => set({ wallHeightM })}
      />
      {input.roofType !== 'flat' ? (
        <Field
          id="roofRiseM"
          label="Roof rise (R)"
          unit="m"
          value={input.roofRiseM}
          error={errors.roofRiseM}
          onChange={(roofRiseM) => set({ roofRiseM })}
        />
      ) : null}
      <Field
        id="overhangM"
        label="Overhang (O)"
        unit="m"
        value={input.overhangM}
        error={errors.overhangM}
        onChange={(overhangM) => set({ overhangM })}
      />

      <p className="text-[13px] font-semibold text-accent">Material prices</p>
      <Field
        id="priceFloor"
        label="Price per area of slab or foundation"
        unit="PKR/m²"
        value={input.priceFloor}
        error={errors.priceFloor}
        onChange={(priceFloor) => set({ priceFloor })}
      />
      <Field
        id="priceWall"
        label="Price per area of wall"
        unit="PKR/m²"
        value={input.priceWall}
        error={errors.priceWall}
        onChange={(priceWall) => set({ priceWall })}
      />
      <Field
        id="priceRoof"
        label="Price per area of the roofing"
        unit="PKR/m²"
        value={input.priceRoof}
        error={errors.priceRoof}
        onChange={(priceRoof) => set({ priceRoof })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Rafter length (S)</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.rafterSpanM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Floor area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.floorAreaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Wall area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.wallAreaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Roof area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.roofAreaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Cost of slab</span>
          <span className="tabular-nums text-accent">
            {result?.costFloor != null ? `${result.costFloor} PKR` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Cost of wall</span>
          <span className="tabular-nums text-accent">
            {result?.costWall != null ? `${result.costWall} PKR` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Cost of roofing</span>
          <span className="tabular-nums text-accent">
            {result?.costRoof != null ? `${result.costRoof} PKR` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm font-medium text-accent">Total cost</span>
          <span className="text-base font-semibold tabular-nums text-accent">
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
