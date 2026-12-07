'use client';

import type {
  GallonsPerSquareFootFieldErrors,
  GallonsPerSquareFootInput,
  GallonsPerSquareFootResult,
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

interface Props {
  input: GallonsPerSquareFootInput;
  errors: GallonsPerSquareFootFieldErrors;
  result: GallonsPerSquareFootResult | null;
  onChange: (input: GallonsPerSquareFootInput) => void;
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
      <label className={labelClass} htmlFor={`gpsf-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`gpsf-${id}`}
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

export function GallonsPerSquareFootForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<GallonsPerSquareFootInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        US gallons per square foot from area, liquid height, and volume. Enter
        any solvable pair. Not Imperial gallons.
      </p>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Calculate area
        </summary>
        <p className="mt-2 text-xs text-muted-foreground">
          Enter length×width elsewhere if needed, then paste the area below.
        </p>
      </details>

      <div className={sectionClass}>
        <Field
          id="a"
          label="Area"
          unit="ft²"
          value={input.areaFt2}
          error={errors.areaFt2}
          onChange={(areaFt2) => set({ areaFt2 })}
        />
        <Field
          id="h"
          label="Height"
          unit="ft"
          value={input.heightFt}
          error={errors.heightFt}
          onChange={(heightFt) => set({ heightFt })}
        />
        <Field
          id="v"
          label="Volume"
          unit="US gal"
          value={input.volumeGal}
          error={errors.volumeGal}
          onChange={(volumeGal) => set({ volumeGal })}
        />
        <Field
          id="g"
          label="Gallons per square foot"
          unit="US gal/ft²"
          value={input.galPerFt2}
          error={errors.galPerFt2}
          onChange={(galPerFt2) => set({ galPerFt2 })}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
