'use client';

import type {
  Co2GrowRoomFieldErrors,
  Co2GrowRoomInput,
  Co2GrowRoomResult,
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

interface Props {
  input: Co2GrowRoomInput;
  errors: Co2GrowRoomFieldErrors;
  result: Co2GrowRoomResult | null;
  onChange: (input: Co2GrowRoomInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Field({
  id,
  label,
  value,
  error,
  suffix,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  suffix: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {suffix}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function Co2GrowRoomForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<Co2GrowRoomInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p
        className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950"
        role="note"
      >
        Elevated CO₂ can harm people. Do not occupy enriched rooms; ventilate
        after enrichment. This is not an occupational safety calculator.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Grow room dimensions</p>
        <Field
          id="cgr-w"
          label="Width"
          value={input.widthM}
          error={errors.widthM}
          suffix="m"
          onChange={(widthM) => set({ widthM })}
        />
        <Field
          id="cgr-l"
          label="Length"
          value={input.lengthM}
          error={errors.lengthM}
          suffix="m"
          onChange={(lengthM) => set({ lengthM })}
        />
        <Field
          id="cgr-h"
          label="Height"
          value={input.heightM}
          error={errors.heightM}
          suffix="m"
          onChange={(heightM) => set({ heightM })}
        />
        <div>
          <p className={labelClass}>Area</p>
          <div className={readClass}>
            {result?.areaM2 != null ? `${result.areaM2.toFixed(4)} m²` : '—'}
          </div>
        </div>
        <Field
          id="cgr-v"
          label="Volume"
          value={input.volumeM3}
          error={errors.volumeM3}
          suffix="m³"
          onChange={(volumeM3) => set({ volumeM3 })}
        />
        {result && input.volumeM3.trim() === '' ? (
          <p className="text-xs text-muted-foreground">
            Solved volume: {result.volumeM3.toFixed(4)} m³
          </p>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">CO₂ levels</p>
        <Field
          id="cgr-cur"
          label="Current CO₂"
          value={input.currentPpm}
          error={errors.currentPpm}
          suffix="ppm"
          onChange={(currentPpm) => set({ currentPpm })}
        />
        <Field
          id="cgr-tgt"
          label="Target CO₂"
          value={input.targetPpm}
          error={errors.targetPpm}
          suffix="ppm"
          onChange={(targetPpm) => set({ targetPpm })}
        />
        <div>
          <p className={labelClass}>Required CO₂</p>
          <div className={readClass}>
            {result ? `${result.requiredCo2M3.toFixed(6)} m³` : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">CO₂ tank</p>
        <Field
          id="cgr-t"
          label="Time"
          value={input.timeMinutes}
          error={errors.timeMinutes}
          suffix="min"
          onChange={(timeMinutes) => set({ timeMinutes })}
        />
        <div>
          <p className={labelClass}>CO₂ flow rate</p>
          <div className={readClass}>
            {result?.flowRateM3PerHr != null
              ? `${result.flowRateM3PerHr.toFixed(6)} m³/hr`
              : '—'}
          </div>
        </div>
      </div>

      {result?.safetyNote ? (
        <p className="text-xs text-amber-800" role="status">
          {result.safetyNote}
        </p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
