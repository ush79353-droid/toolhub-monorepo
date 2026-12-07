'use client';

import type {
  CountersinkDepthFieldErrors,
  CountersinkDepthInput,
  CountersinkDepthResult,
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
  input: CountersinkDepthInput;
  errors: CountersinkDepthFieldErrors;
  result: CountersinkDepthResult | null;
  onChange: (input: CountersinkDepthInput) => void;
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
      <label className={labelClass} htmlFor={`cs-${id}`}>
        {label}
        {solved ? (
          <span className="ml-2 text-xs font-normal text-emerald-700">
            (solved)
          </span>
        ) : null}
      </label>
      <div className={shellClass}>
        <input
          id={`cs-${id}`}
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

export function CountersinkDepthForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CountersinkDepthInput>) =>
    onChange({ ...input, ...patch });

  const displayDiameter =
    result && result.solvedField === 'diameterCm' && input.diameterCm.trim() === ''
      ? String(result.diameterCm)
      : input.diameterCm;
  const displayAngle =
    result && result.solvedField === 'angleDeg' && input.angleDeg.trim() === ''
      ? String(result.angleDeg)
      : input.angleDeg;
  const displayDepth =
    result && result.solvedField === 'depthCm' && input.depthCm.trim() === ''
      ? String(result.depthCm)
      : input.depthCm;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Conical countersink with included angle θ: depth = (D/2) / tan(θ/2).
        Enter any two values to solve the third.
      </p>

      <div className={sectionClass}>
        <Field
          id="d"
          label="Diameter"
          unit="cm"
          value={displayDiameter}
          error={errors.diameterCm}
          solved={result?.solvedField === 'diameterCm'}
          onChange={(diameterCm) => set({ diameterCm })}
        />
        <Field
          id="a"
          label="Angle"
          unit="deg"
          value={displayAngle}
          error={errors.angleDeg}
          solved={result?.solvedField === 'angleDeg'}
          onChange={(angleDeg) => set({ angleDeg })}
        />
        <Field
          id="h"
          label="Depth"
          unit="cm"
          value={displayDepth}
          error={errors.depthCm}
          solved={result?.solvedField === 'depthCm'}
          onChange={(depthCm) => set({ depthCm })}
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
