'use client';

import type {
  FloorAreaRatioFieldErrors,
  FloorAreaRatioInput,
  FloorAreaRatioResult,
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
const sectionClass = 'text-[13px] font-semibold text-accent';

interface Props {
  input: FloorAreaRatioInput;
  errors: FloorAreaRatioFieldErrors;
  result: FloorAreaRatioResult | null;
  onChange: (input: FloorAreaRatioInput) => void;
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
  unit?: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`far-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`far-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        {unit ? <span className={unitClass}>{unit}</span> : null}
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function Out({ label, value }: { label: string; value: string }) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="tabular-nums text-accent">{value}</span>
    </div>
  );
}

export function FloorAreaRatioForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<FloorAreaRatioInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate carpet, built-up, super built-up, FAR/FSI, OSR, and loading
        factor. Use one consistent area unit (defaults shown as sq ft).
        Educational only.
      </p>

      <p className={sectionClass}>Areas</p>
      <Field
        id="carpet"
        label="Carpet area"
        unit="sq ft"
        value={input.carpetArea}
        error={errors.carpetArea}
        onChange={(carpetArea) => set({ carpetArea })}
      />
      <Field
        id="built"
        label="Built-up area"
        unit="sq ft"
        value={input.builtUpArea}
        error={errors.builtUpArea}
        onChange={(builtUpArea) => set({ builtUpArea })}
      />
      <Field
        id="ratio"
        label="Carpet to built-up area ratio"
        unit="%"
        value={input.carpetToBuiltUpRatioPct}
        error={errors.carpetToBuiltUpRatioPct}
        onChange={(carpetToBuiltUpRatioPct) =>
          set({ carpetToBuiltUpRatioPct })
        }
      />
      <Field
        id="units"
        label="Number of units"
        value={input.numberOfUnits}
        error={errors.numberOfUnits}
        onChange={(numberOfUnits) => set({ numberOfUnits })}
      />
      <Out
        label="Super built-up area"
        value={
          result?.superBuiltUpArea != null
            ? `${result.superBuiltUpArea} sq ft`
            : '—'
        }
      />
      <Out
        label="Total built-up area"
        value={result ? `${result.totalBuiltUpArea} sq ft` : '—'}
      />

      <p className={sectionClass}>Indoor areas</p>
      <Field
        id="indoor"
        label="Indoor area"
        unit="sq ft"
        value={input.indoorArea}
        error={errors.indoorArea}
        onChange={(indoorArea) => set({ indoorArea })}
      />
      <Field
        id="walls"
        label="Walls area"
        unit="sq ft"
        value={input.wallsArea}
        error={errors.wallsArea}
        onChange={(wallsArea) => set({ wallsArea })}
      />
      {result ? (
        <>
          <Out label="Resolved indoor" value={`${result.indoorArea} sq ft`} />
          <Out label="Resolved walls" value={`${result.wallsArea} sq ft`} />
        </>
      ) : null}

      <p className={sectionClass}>Outdoor / site</p>
      <Field
        id="common"
        label="Common area"
        unit="sq ft"
        value={input.commonArea}
        error={errors.commonArea}
        onChange={(commonArea) => set({ commonArea })}
      />
      <Field
        id="open"
        label="Open-space area"
        unit="sq ft"
        value={input.openSpaceArea}
        error={errors.openSpaceArea}
        onChange={(openSpaceArea) => set({ openSpaceArea })}
      />
      <Field
        id="land"
        label="Total land area"
        unit="sq ft"
        value={input.totalLandArea}
        error={errors.totalLandArea}
        onChange={(totalLandArea) => set({ totalLandArea })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <p className="mb-1 text-[13px] font-semibold text-accent">Indices</p>
        <Out
          label="Loading factor (LF)"
          value={
            result?.loadingFactor != null ? String(result.loadingFactor) : '—'
          }
        />
        <Out
          label="Open space ratio (OSR)"
          value={
            result?.openSpaceRatio != null
              ? String(result.openSpaceRatio)
              : '—'
          }
        />
        <Out
          label="Floor area ratio (FAR) / FSI"
          value={
            result?.floorAreaRatio != null
              ? String(result.floorAreaRatio)
              : '—'
          }
        />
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
