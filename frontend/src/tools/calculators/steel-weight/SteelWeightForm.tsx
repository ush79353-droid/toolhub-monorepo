'use client';

import {
  SHAPE_OPTIONS,
  STEEL_TYPES,
  type SteelShape,
  type SteelTypeId,
  type SteelWeightFieldErrors,
  type SteelWeightInput,
  type SteelWeightResult,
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
  input: SteelWeightInput;
  errors: SteelWeightFieldErrors;
  result: SteelWeightResult | null;
  onChange: (input: SteelWeightInput) => void;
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
      <label className={labelClass} htmlFor={`sw-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`sw-${id}`}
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

export function SteelWeightForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SteelWeightInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Steel piece weight from alloy density and shape volume. Default carbon
        steel is 7,840 kg/m³. Dimensions in millimeters.
      </p>

      <div>
        <label className={labelClass} htmlFor="sw-steel">
          Steel type
        </label>
        <select
          id="sw-steel"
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

      <div>
        <label className={labelClass} htmlFor="sw-shape">
          Shape
        </label>
        <select
          id="sw-shape"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.shape}
          onChange={(e) => set({ shape: e.target.value as SteelShape })}
        >
          {SHAPE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {input.shape === 'roundBar' ||
      input.shape === 'hexBar' ||
      input.shape === 'circularTube' ? (
        <Field
          id="diameter"
          label={
            input.shape === 'hexBar'
              ? 'Flat-to-flat'
              : input.shape === 'circularTube'
                ? 'Outer diameter'
                : 'Diameter'
          }
          unit="mm"
          value={input.diameterMm}
          error={errors.diameterMm}
          onChange={(diameterMm) => set({ diameterMm })}
        />
      ) : null}

      {input.shape === 'squareBar' ? (
        <Field
          id="side"
          label="Side"
          unit="mm"
          value={input.sideMm}
          error={errors.sideMm}
          onChange={(sideMm) => set({ sideMm })}
        />
      ) : null}

      {input.shape === 'rectangularBar' || input.shape === 'plate' ? (
        <>
          <Field
            id="width"
            label="Width"
            unit="mm"
            value={input.widthMm}
            error={errors.widthMm}
            onChange={(widthMm) => set({ widthMm })}
          />
          <Field
            id="height"
            label={input.shape === 'plate' ? 'Length' : 'Height'}
            unit="mm"
            value={input.heightMm}
            error={errors.heightMm}
            onChange={(heightMm) => set({ heightMm })}
          />
        </>
      ) : null}

      {input.shape === 'circularTube' ? (
        <Field
          id="wall"
          label="Wall thickness"
          unit="mm"
          value={input.wallMm}
          error={errors.wallMm}
          onChange={(wallMm) => set({ wallMm })}
        />
      ) : null}

      {input.shape === 'plate' ? (
        <Field
          id="thickness"
          label="Thickness"
          unit="mm"
          value={input.thicknessMm}
          error={errors.thicknessMm}
          onChange={(thicknessMm) => set({ thicknessMm })}
        />
      ) : (
        <Field
          id="length"
          label="Length"
          unit="mm"
          value={input.lengthMm}
          error={errors.lengthMm}
          onChange={(lengthMm) => set({ lengthMm })}
        />
      )}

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
          label="Cross-sectional area"
          value={result ? result.areaMm2.toFixed(2) : '—'}
          unit="mm²"
        />
        <ResultRow
          label="Volume"
          value={result ? result.volumeMm3.toFixed(2) : '—'}
          unit="mm³"
        />
        <ResultRow
          label="Weight"
          value={result ? result.weightPerPieceKg.toFixed(3) : '—'}
          unit="kg"
        />
        <ResultRow
          label="Total weight"
          value={result ? result.totalWeightKg.toFixed(3) : '—'}
          unit="kg"
        />
      </div>
    </div>
  );
}
