'use client';

import {
  STEEL_TYPES,
  type PlateShape,
  type SteelPlateWeightFieldErrors,
  type SteelPlateWeightInput,
  type SteelPlateWeightResult,
  type SteelTypeId,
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
  input: SteelPlateWeightInput;
  errors: SteelPlateWeightFieldErrors;
  result: SteelPlateWeightResult | null;
  onChange: (input: SteelPlateWeightInput) => void;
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
      <label className={labelClass} htmlFor={`spw-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`spw-${id}`}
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

function ResultRow({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-accent">
        {value}
        {unit ? (
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function SteelPlateWeightForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<SteelPlateWeightInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Plate weight from steel density × volume × quantity. Default carbon
        steel is 7,840 kg/m³.
      </p>

      <div>
        <label className={labelClass} htmlFor="spw-steel">
          Steel type
        </label>
        <select
          id="spw-steel"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.steelType}
          onChange={(e) => set({ steelType: e.target.value as SteelTypeId })}
        >
          {STEEL_TYPES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label} ({t.densityKgM3.toLocaleString('en-US')} kg/m³)
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className={labelClass}>Shape of the plate</legend>
        <div className="flex flex-col gap-2 text-[13px] text-accent">
          {(
            [
              ['rectangle', 'Rectangular'],
              ['square', 'Square'],
              ['circular', 'Circular'],
              ['other', 'Other'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="flex items-center gap-2">
              <input
                type="radio"
                name="spw-shape"
                checked={input.shape === value}
                onChange={() => set({ shape: value as PlateShape })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {input.shape === 'rectangle' ? (
        <>
          <Field
            id="length"
            label="Length (L)"
            unit="cm"
            value={input.lengthCm}
            error={errors.lengthCm}
            onChange={(lengthCm) => set({ lengthCm })}
          />
          <Field
            id="width"
            label="Width (W)"
            unit="cm"
            value={input.widthCm}
            error={errors.widthCm}
            onChange={(widthCm) => set({ widthCm })}
          />
        </>
      ) : null}

      {input.shape === 'square' ? (
        <Field
          id="side"
          label="Side"
          unit="cm"
          value={input.sideCm}
          error={errors.sideCm}
          onChange={(sideCm) => set({ sideCm })}
        />
      ) : null}

      {input.shape === 'circular' ? (
        <Field
          id="diameter"
          label="Diameter"
          unit="cm"
          value={input.diameterCm}
          error={errors.diameterCm}
          onChange={(diameterCm) => set({ diameterCm })}
        />
      ) : null}

      {input.shape === 'other' ? (
        <Field
          id="area"
          label="Area"
          unit="cm²"
          value={input.areaCm2}
          error={errors.areaCm2}
          onChange={(areaCm2) => set({ areaCm2 })}
        />
      ) : null}

      <Field
        id="thickness"
        label="Thickness (T)"
        unit="cm"
        value={input.thicknessCm}
        error={errors.thicknessCm}
        onChange={(thicknessCm) => set({ thicknessCm })}
      />
      <Field
        id="qty"
        label="Quantity"
        unit="—"
        value={input.quantity}
        error={errors.quantity}
        onChange={(quantity) => set({ quantity })}
      />

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <ResultRow
          label="Area"
          value={result ? result.areaCm2.toFixed(2) : '—'}
          unit="cm²"
        />
        <ResultRow
          label="Volume"
          value={result ? result.volumeCm3.toFixed(2) : '—'}
          unit="cm³"
        />
        <ResultRow
          label="Total weight"
          value={result ? result.totalWeightKg.toFixed(2) : '—'}
          unit="kg"
        />
      </div>
    </div>
  );
}
