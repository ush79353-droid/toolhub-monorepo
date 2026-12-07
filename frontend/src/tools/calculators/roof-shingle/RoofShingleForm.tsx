'use client';

import type {
  PitchAltUnit,
  PitchEntryMode,
  RoofShingleFieldErrors,
  RoofShingleInput,
  RoofShingleResult,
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
  input: RoofShingleInput;
  errors: RoofShingleFieldErrors;
  result: RoofShingleResult | null;
  onChange: (input: RoofShingleInput) => void;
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
      <label className={labelClass} htmlFor={`rs-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rs-${id}`}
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

export function RoofShingleForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RoofShingleInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni shingles: footprint×√(1+(n/12)²). Default 2:12 multiplier ≈1.0138.
        Bundles = ceil(area ÷ coverage); shingles = bundles×size.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Roof dimensions</p>
        <Field
          id="L"
          label="Roof length"
          unit="m"
          value={input.lengthM}
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Field
          id="W"
          label="Roof width"
          unit="m"
          value={input.widthM}
          error={errors.widthM}
          onChange={(widthM) => set({ widthM })}
        />
        <div>
          <p className={labelClass}>Footprint area</p>
          <div className={readClass}>
            <span>{result ? result.footprintM2.toFixed(3) : '—'}</span>
            <span className="text-xs text-muted-foreground">m²</span>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.pitchEntry === 'percentOrDegrees'}
            onChange={(e) =>
              set({
                pitchEntry: (e.target.checked
                  ? 'percentOrDegrees'
                  : 'x12') as PitchEntryMode,
              })
            }
          />
          Enter roof pitch in % or degrees
        </label>

        {input.pitchEntry === 'x12' ? (
          <Field
            id="x12"
            label="Roof pitch (x:12)"
            unit=":12"
            value={input.pitchX12}
            error={errors.pitchX12}
            onChange={(pitchX12) => set({ pitchX12 })}
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <Field
              id="alt"
              label="Roof pitch"
              unit={input.pitchAltUnit === 'percent' ? '%' : 'deg'}
              value={input.pitchAltValue}
              error={errors.pitchAltValue}
              onChange={(pitchAltValue) => set({ pitchAltValue })}
            />
            <div>
              <p className={labelClass}>Unit</p>
              <select
                className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
                value={input.pitchAltUnit}
                onChange={(e) =>
                  set({ pitchAltUnit: e.target.value as PitchAltUnit })
                }
              >
                <option value="percent">%</option>
                <option value="degrees">deg</option>
              </select>
            </div>
          </div>
        )}

        <div>
          <p className={labelClass}>Multiplier</p>
          <div className={readClass}>
            <span>{result ? result.multiplier.toFixed(4) : '—'}</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Roof area</p>
          <div className={readClass}>
            <span>{result ? result.roofAreaM2.toFixed(3) : '—'}</span>
            <span className="text-xs text-muted-foreground">m²</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Roof area in squares</p>
          <div className={readClass}>
            <span>{result ? result.roofSquares.toFixed(3) : '—'}</span>
            <span className="text-xs text-muted-foreground">sq</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Shingle requirements</p>
        <Field
          id="cov"
          label="One bundle roof coverage"
          unit="m²"
          value={input.bundleCoverageM2}
          error={errors.bundleCoverageM2}
          onChange={(bundleCoverageM2) => set({ bundleCoverageM2 })}
        />
        <div>
          <p className={labelClass}>Shingle bundles</p>
          <div className={readClass}>
            <span>{result ? result.bundles : '—'}</span>
          </div>
        </div>
        <Field
          id="size"
          label="Bundle size"
          unit="shingles"
          value={input.bundleSize}
          error={errors.bundleSize}
          onChange={(bundleSize) => set({ bundleSize })}
        />
        <div>
          <p className={labelClass}>Shingles</p>
          <div className={readClass}>
            <span>{result ? result.shingles : '—'}</span>
          </div>
        </div>
      </div>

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
