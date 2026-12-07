'use client';

import {
  SHAPE_OPTIONS,
  type SquareMeterFieldErrors,
  type SquareMeterInput,
  type SquareMeterResult,
  type SquareMeterShape,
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
  input: SquareMeterInput;
  errors: SquareMeterFieldErrors;
  result: SquareMeterResult | null;
  onChange: (input: SquareMeterInput) => void;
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
      <label className={labelClass} htmlFor={`sqm-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`sqm-${id}`}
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

export function SquareMeterForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SquareMeterInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Find area in square meters for common shapes. Dimensions in meters.
      </p>

      <div>
        <label className={labelClass} htmlFor="sqm-shape">
          Shape
        </label>
        <select
          id="sqm-shape"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.shape}
          onChange={(e) =>
            set({ shape: e.target.value as SquareMeterShape })
          }
        >
          {SHAPE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {input.shape === 'square' ? (
        <Field
          id="sideA"
          label="Side"
          unit="m"
          value={input.sideA}
          error={errors.sideA}
          onChange={(sideA) => set({ sideA })}
        />
      ) : null}

      {input.shape === 'rectangle' ? (
        <>
          <Field
            id="sideA"
            label="Side A"
            unit="m"
            value={input.sideA}
            error={errors.sideA}
            onChange={(sideA) => set({ sideA })}
          />
          <Field
            id="sideB"
            label="Side B"
            unit="m"
            value={input.sideB}
            error={errors.sideB}
            onChange={(sideB) => set({ sideB })}
          />
        </>
      ) : null}

      {input.shape === 'circle' ? (
        <Field
          id="radius"
          label="Radius"
          unit="m"
          value={input.radius}
          error={errors.radius}
          onChange={(radius) => set({ radius })}
        />
      ) : null}

      {input.shape === 'triangle' ? (
        <>
          <Field
            id="base"
            label="Base"
            unit="m"
            value={input.base}
            error={errors.base}
            onChange={(base) => set({ base })}
          />
          <Field
            id="height"
            label="Height"
            unit="m"
            value={input.height}
            error={errors.height}
            onChange={(height) => set({ height })}
          />
        </>
      ) : null}

      {input.shape === 'pentagon' ||
      input.shape === 'hexagon' ||
      input.shape === 'octagon' ? (
        <Field
          id="side"
          label="Side length"
          unit="m"
          value={input.side}
          error={errors.side}
          onChange={(side) => set({ side })}
        />
      ) : null}

      {input.shape === 'custom' ? (
        <Field
          id="area"
          label="Area"
          unit="m²"
          value={input.areaManual}
          error={errors.areaManual}
          onChange={(areaManual) => set({ areaManual })}
        />
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Area</span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result ? result.areaM2.toFixed(4) : '—'}
            <span className="ml-1 text-xs font-normal text-muted-foreground">
              m²
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
