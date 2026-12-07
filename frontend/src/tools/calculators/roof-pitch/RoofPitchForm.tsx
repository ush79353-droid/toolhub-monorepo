'use client';

import type {
  RoofPitchFieldErrors,
  RoofPitchInput,
  RoofPitchResult,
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
  input: RoofPitchInput;
  errors: RoofPitchFieldErrors;
  result: RoofPitchResult | null;
  onChange: (input: RoofPitchInput) => void;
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
      <label className={labelClass} htmlFor={`rp-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rp-${id}`}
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

export function RoofPitchForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RoofPitchInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni linked pitch: enter any two independent values among rise, run,
        rafter, degrees, percent, or x:12. x:12 is rise per 12 run.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Dimensions</p>
        <Field
          id="rise"
          label="Rise"
          unit="m"
          value={input.riseM}
          error={errors.riseM}
          onChange={(riseM) => set({ riseM })}
        />
        <Field
          id="run"
          label="Run length"
          unit="m"
          value={input.runM}
          error={errors.runM}
          onChange={(runM) => set({ runM })}
        />
        <Field
          id="rafter"
          label="Rafter length"
          unit="m"
          value={input.rafterM}
          error={errors.rafterM}
          onChange={(rafterM) => set({ rafterM })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Pitch</p>
        <Field
          id="deg"
          label="Roof pitch"
          unit="deg"
          value={input.pitchDeg}
          error={errors.pitchDeg}
          onChange={(pitchDeg) => set({ pitchDeg })}
        />
        <Field
          id="pct"
          label="Roof pitch"
          unit="%"
          value={input.pitchPct}
          error={errors.pitchPct}
          onChange={(pitchPct) => set({ pitchPct })}
        />
        <Field
          id="x12"
          label="Roof pitch (x:12)"
          unit=":12"
          value={input.pitchX12}
          error={errors.pitchX12}
          onChange={(pitchX12) => set({ pitchX12 })}
        />
      </div>

      {result ? (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">Resolved values</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className={readClass}>
              <span>Rise {result.riseM.toFixed(3)} m</span>
            </div>
            <div className={readClass}>
              <span>Run {result.runM.toFixed(3)} m</span>
            </div>
            <div className={readClass}>
              <span>Rafter {result.rafterM.toFixed(3)} m</span>
            </div>
            <div className={readClass}>
              <span>
                {result.pitchX12.toFixed(2)}:12 · {result.pitchPct.toFixed(1)}% ·{' '}
                {result.pitchDeg.toFixed(1)}°
              </span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">{result.interpretation}</p>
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
