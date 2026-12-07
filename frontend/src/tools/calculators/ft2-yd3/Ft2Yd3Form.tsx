'use client';

import type { Ft2Yd3FieldErrors, Ft2Yd3Input, Ft2Yd3Result } from './types';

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
  input: Ft2Yd3Input;
  errors: Ft2Yd3FieldErrors;
  result: Ft2Yd3Result | null;
  onChange: (input: Ft2Yd3Input) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  solved,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  solved?: boolean;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`fy-${id}`}>
        {label}
        {solved ? (
          <span className="ml-2 text-xs font-normal text-emerald-700">
            (solved)
          </span>
        ) : null}
      </label>
      <div className={shellClass}>
        <input
          id={`fy-${id}`}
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

export function Ft2Yd3Form({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<Ft2Yd3Input>) => onChange({ ...input, ...patch });

  const area =
    result && result.solvedField === 'areaFt2' && input.areaFt2.trim() === ''
      ? String(result.areaFt2)
      : input.areaFt2;
  const depth =
    result && result.solvedField === 'depthIn' && input.depthIn.trim() === ''
      ? String(result.depthIn)
      : input.depthIn;
  const volume =
    result && result.solvedField === 'volumeYd3' && input.volumeYd3.trim() === ''
      ? String(result.volumeYd3)
      : input.volumeYd3;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Convert between area (ft²), depth (in), and volume (cu yd) using V =
        A×d/324. Enter any two values.
      </p>

      <div className={sectionClass}>
        <Field
          id="a"
          label="Area"
          unit="ft²"
          value={area}
          error={errors.areaFt2}
          solved={result?.solvedField === 'areaFt2'}
          onChange={(areaFt2) => set({ areaFt2 })}
        />
        <Field
          id="d"
          label="Height / depth"
          unit="in"
          value={depth}
          error={errors.depthIn}
          solved={result?.solvedField === 'depthIn'}
          onChange={(depthIn) => set({ depthIn })}
        />
        <Field
          id="v"
          label="Volume"
          unit="cu yd"
          value={volume}
          error={errors.volumeYd3}
          solved={result?.solvedField === 'volumeYd3'}
          onChange={(volumeYd3) => set({ volumeYd3 })}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Examples</h3>
        <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
          <li>Concrete patio slab</li>
          <li>Garden bed soil</li>
          <li>Mulch for landscaping</li>
        </ul>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
