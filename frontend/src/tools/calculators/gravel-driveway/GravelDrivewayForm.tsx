'use client';

import type {
  GravelDrivewayFieldErrors,
  GravelDrivewayInput,
  GravelDrivewayResult,
} from './types';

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
  input: GravelDrivewayInput;
  errors: GravelDrivewayFieldErrors;
  result: GravelDrivewayResult | null;
  onChange: (input: GravelDrivewayInput) => void;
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
      <label className={labelClass} htmlFor={`gd-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`gd-${id}`}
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

export function GravelDrivewayForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<GravelDrivewayInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Crushed stone volume from driveway L×W×depth. Weight uses Omni’s 1.25
        t/m³ default (editable). Cost is volume × price per m³.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Driveway dimensions</p>
        <Field
          id="L"
          label="Length"
          unit="m"
          value={input.lengthM}
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Field
          id="W"
          label="Width"
          unit="m"
          value={input.widthM}
          error={errors.widthM}
          onChange={(widthM) => set({ widthM })}
        />
        <Field
          id="D"
          label="Depth"
          unit="cm"
          value={input.depthCm}
          error={errors.depthCm}
          onChange={(depthCm) => set({ depthCm })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Volume of stone</p>
        <div>
          <p className={labelClass}>Total crushed stone</p>
          <div className={readClass}>
            <span>
              {result ? result.volumeM3.toFixed(4) : '—'}
            </span>
            <span className="text-xs text-muted-foreground">m³</span>
          </div>
        </div>
      </div>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Total weight
        </summary>
        <div className="mt-3 space-y-3">
          <Field
            id="dens"
            label="Crushed stone density"
            unit="t/m³"
            value={input.densityTPerM3}
            error={errors.densityTPerM3}
            onChange={(densityTPerM3) => set({ densityTPerM3 })}
          />
          <div>
            <p className={labelClass}>Total weight</p>
            <div className={readClass}>
              <span>{result ? result.weightT.toFixed(4) : '—'}</span>
              <span className="text-xs text-muted-foreground">t</span>
            </div>
          </div>
        </div>
      </details>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Total cost
        </summary>
        <div className="mt-3 space-y-3">
          <Field
            id="price"
            label="Price per cubic metre"
            unit="/m³"
            value={input.pricePerM3}
            error={errors.pricePerM3}
            onChange={(pricePerM3) => set({ pricePerM3 })}
          />
          <div>
            <p className={labelClass}>Total cost</p>
            <div className={readClass}>
              <span>
                {result?.totalCost == null ? '—' : result.totalCost.toFixed(2)}
              </span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Enter price in your currency; total uses the same unit (no FX).
          </p>
        </div>
      </details>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
