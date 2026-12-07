'use client';

import type {
  LitersPerMinuteFieldErrors,
  LitersPerMinuteInput,
  LitersPerMinuteResult,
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
  input: LitersPerMinuteInput;
  errors: LitersPerMinuteFieldErrors;
  result: LitersPerMinuteResult | null;
  onChange: (input: LitersPerMinuteInput) => void;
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
      <label className={labelClass} htmlFor={`lpm-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`lpm-${id}`}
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

export function LitersPerMinuteForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<LitersPerMinuteInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Flow Q = V/t in L/min, or Q = A×v with A in mm² and v in m/s (×0.06).
        Enter any solvable pair in a section.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Volume/time calculation
        </p>
        <Field
          id="V"
          label="Volume"
          unit="L"
          value={input.volumeL}
          error={errors.volumeL}
          onChange={(volumeL) => set({ volumeL })}
        />
        <Field
          id="T"
          label="Time"
          unit="min"
          value={input.timeMin}
          error={errors.timeMin}
          onChange={(timeMin) => set({ timeMin })}
        />
        <Field
          id="Q"
          label="Flow rate"
          unit="L/min"
          value={
            input.flowLpm ||
            (result?.flowLpm != null ? String(result.flowLpm) : '')
          }
          error={errors.flowLpm}
          onChange={(flowLpm) => set({ flowLpm })}
        />
      </div>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Cross-sectional area calculation
        </summary>
        <div className="mt-3 space-y-3">
          <Field
            id="diam"
            label="Internal diameter (circle)"
            unit="mm"
            value={input.diameterMm}
            error={errors.diameterMm}
            onChange={(diameterMm) => set({ diameterMm, areaMm2: '' })}
          />
          <p className="text-xs text-muted-foreground">
            Area = π(d/2)² feeds the volumetric section when set.
          </p>
        </div>
      </details>

      <details className={sectionClass} open>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Volumetric flow rate calculation
        </summary>
        <div className="mt-3 space-y-3">
          <Field
            id="A"
            label="Cross-sectional area"
            unit="mm²"
            value={
              input.areaMm2 ||
              (result?.areaMm2 != null ? String(result.areaMm2) : '')
            }
            error={errors.areaMm2}
            onChange={(areaMm2) => set({ areaMm2, diameterMm: '' })}
          />
          <Field
            id="vel"
            label="Velocity"
            unit="m/sec"
            value={input.velocityMs}
            error={errors.velocityMs}
            onChange={(velocityMs) => set({ velocityMs })}
          />
          <Field
            id="vq"
            label="Volumetric flow rate"
            unit="L/min"
            value={
              input.volumetricLpm ||
              (result?.volumetricLpm != null
                ? String(result.volumetricLpm)
                : '')
            }
            error={errors.volumetricLpm}
            onChange={(volumetricLpm) => set({ volumetricLpm })}
          />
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
