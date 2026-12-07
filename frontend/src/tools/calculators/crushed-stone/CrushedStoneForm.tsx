'use client';

import type {
  CrushedStoneFieldErrors,
  CrushedStoneInput,
  CrushedStoneResult,
  SurfaceShape,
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
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: CrushedStoneInput;
  errors: CrushedStoneFieldErrors;
  result: CrushedStoneResult | null;
  onChange: (input: CrushedStoneInput) => void;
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
      <label className={labelClass} htmlFor={`crs-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`crs-${id}`}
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

export function CrushedStoneForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CrushedStoneInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Crushed stone volume and tonnage for rectangular or circular surfaces
        using Omni 1.5 ton/yd³ bulk density.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Shape and dimensions
        </h3>
        <fieldset>
          <legend className={labelClass}>Surface shape</legend>
          <div className="flex flex-wrap gap-3 text-sm">
            {(
              [
                ['rectangular', 'Rectangular'],
                ['circular', 'Circular'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="flex items-center gap-1.5">
                <input
                  type="radio"
                  checked={input.shape === id}
                  onChange={() => set({ shape: id as SurfaceShape })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        {input.shape === 'rectangular' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              id="l"
              label="Surface length"
              unit="m"
              value={input.lengthM}
              error={errors.lengthM}
              onChange={(lengthM) => set({ lengthM })}
            />
            <Field
              id="w"
              label="Surface width"
              unit="m"
              value={input.widthM}
              error={errors.widthM}
              onChange={(widthM) => set({ widthM })}
            />
          </div>
        ) : (
          <Field
            id="d"
            label="Diameter"
            unit="m"
            value={input.diameterM}
            error={errors.diameterM}
            onChange={(diameterM) => set({ diameterM })}
          />
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="dep"
            label="Depth"
            unit="cm"
            value={input.depthCm}
            error={errors.depthCm}
            onChange={(depthCm) => set({ depthCm })}
          />
          <Field
            id="waste"
            label="Waste factor"
            unit="%"
            value={input.wastePct}
            error={errors.wastePct}
            onChange={(wastePct) => set({ wastePct })}
          />
        </div>
      </div>

      {result ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Required crushed stone
          </h3>
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">Quantity</span>
            <span className="text-sm font-semibold tabular-nums text-accent">
              {result.volumeM3}
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                m³
              </span>
            </span>
          </div>
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">Weight</span>
            <span className="text-sm font-semibold tabular-nums text-accent">
              {result.weightT}
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                t
              </span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
