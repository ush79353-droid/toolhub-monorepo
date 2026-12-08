'use client';

import type {
  GrainBinFieldErrors,
  GrainBinInput,
  GrainBinResult,
  GrainBinRoof,
  GrainBinShape,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';
const radioRowClass = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: GrainBinInput;
  errors: GrainBinFieldErrors;
  result: GrainBinResult | null;
  onChange: (input: GrainBinInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function NumField({
  id,
  label,
  value,
  onChange,
  error,
  unit,
  readOnly,
}: {
  id: string;
  label: string;
  value: string;
  onChange?: (v: string) => void;
  error?: string;
  unit: string;
  readOnly?: boolean;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div
        className={
          readOnly
            ? 'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent'
            : shellClass
        }
      >
        {readOnly ? (
          <span>
            {value || '—'} {unit}
          </span>
        ) : (
          <>
            <input
              id={id}
              className={inputClass}
              inputMode="decimal"
              value={value}
              onChange={(e) => onChange?.(e.target.value)}
              aria-invalid={Boolean(error)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              {unit}
            </span>
          </>
        )}
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function GrainBinForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<GrainBinInput>) =>
    onChange({ ...input, ...patch });

  const radius =
    input.diameterM.trim() === ''
      ? ''
      : String(Number(input.diameterM) / 2 || '');

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Grain bin type</p>
        <div className={radioRowClass} role="radiogroup" aria-label="Shape">
          {(
            [
              ['round', 'Round'],
              ['rectangular', 'Rectangular'],
            ] as const
          ).map(([v, label]) => (
            <label key={v} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="gb-shape"
                checked={input.shape === v}
                onChange={() => set({ shape: v as GrainBinShape })}
              />
              {label}
            </label>
          ))}
        </div>
        <p className="text-sm font-semibold text-accent">Roof</p>
        <div className={radioRowClass} role="radiogroup" aria-label="Roof">
          {(
            [
              ['none', 'No'],
              ['conical', 'Conical'],
              ['curved', 'Curved'],
            ] as const
          ).map(([v, label]) => (
            <label key={v} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="gb-roof"
                checked={input.roof === v}
                onChange={() => set({ roof: v as GrainBinRoof })}
              />
              {label}
            </label>
          ))}
        </div>

        {(input.shape === 'round' ||
          input.roof !== 'none' ||
          input.hasHopper) && (
          <>
            <NumField
              id="gb-d"
              label="Diameter"
              value={input.diameterM}
              onChange={(diameterM) => set({ diameterM })}
              error={errors.diameterM}
              unit="m"
            />
            <NumField
              id="gb-r"
              label="Radius"
              value={radius}
              unit="m"
              readOnly
            />
          </>
        )}

        {input.shape === 'rectangular' ? (
          <>
            <NumField
              id="gb-l"
              label="Length"
              value={input.lengthM}
              onChange={(lengthM) => set({ lengthM })}
              error={errors.lengthM}
              unit="m"
            />
            <NumField
              id="gb-w"
              label="Width"
              value={input.widthM}
              onChange={(widthM) => set({ widthM })}
              error={errors.widthM}
              unit="m"
            />
          </>
        ) : null}

        <NumField
          id="gb-h"
          label="Sidewall height"
          value={input.sidewallHeightM}
          onChange={(sidewallHeightM) => set({ sidewallHeightM })}
          error={errors.sidewallHeightM}
          unit="m"
        />

        {input.roof !== 'none' ? (
          <NumField
            id="gb-rh"
            label="Roof / top-fill height"
            value={input.roofHeightM}
            onChange={(roofHeightM) => set({ roofHeightM })}
            error={errors.roofHeightM}
            unit="m"
          />
        ) : null}

        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.hasHopper}
            onChange={(e) => set({ hasHopper: e.target.checked })}
          />
          The grain bin has a hopper
        </label>
        {input.hasHopper ? (
          <NumField
            id="gb-hh"
            label="Hopper height"
            value={input.hopperHeightM}
            onChange={(hopperHeightM) => set({ hopperHeightM })}
            error={errors.hopperHeightM}
            unit="m"
          />
        ) : null}

        <NumField
          id="gb-den"
          label="Grain weight"
          value={input.grainDensityKgM3}
          onChange={(grainDensityKgM3) => set({ grainDensityKgM3 })}
          error={errors.grainDensityKgM3}
          unit="kg/m³"
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Results</p>
        <div>
          <p className={labelClass}>Volume of grain</p>
          <div className={readClass}>
            {result ? `${result.volumeM3} m³` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Grain volume in bushels</p>
          <div className={readClass}>
            {result ? `${result.volumeBushels} Bu` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Total grain weight</p>
          <div className={readClass}>
            {result ? `${result.totalWeightKg} kg` : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <div className="rounded-xl border border-border bg-white p-3 text-sm text-muted-foreground sm:p-4">
          <p className="font-medium text-accent">{result.interpretation}</p>
          <p className="mt-2 text-xs">{result.disclaimer}</p>
        </div>
      ) : null}
    </div>
  );
}
