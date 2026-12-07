'use client';

import type {
  PipeVolumeFieldErrors,
  PipeVolumeInput,
  PipeVolumeResult,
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
  input: PipeVolumeInput;
  errors: PipeVolumeFieldErrors;
  result: PipeVolumeResult | null;
  onChange: (input: PipeVolumeInput) => void;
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
      <label className={labelClass} htmlFor={`pv-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`pv-${id}`}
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

export function PipeVolumeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PipeVolumeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni pipe cylinder: V=π(d/2)²L using inner diameter. Volume in litres;
        mass = V(m³)×density (water default 997 kg/m³).
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Pipe dimensions</p>
        <Field
          id="d"
          label="Inner diameter"
          unit="cm"
          value={input.innerDiameterCm}
          error={errors.innerDiameterCm}
          onChange={(innerDiameterCm) => set({ innerDiameterCm })}
        />
        <Field
          id="L"
          label="Length"
          unit="cm"
          value={input.lengthCm}
          error={errors.lengthCm}
          onChange={(lengthCm) => set({ lengthCm })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Liquid</p>
        <Field
          id="rho"
          label="Liquid density"
          unit="kg/m³"
          value={input.densityKgM3}
          error={errors.densityKgM3}
          onChange={(densityKgM3) => set({ densityKgM3 })}
        />
        <div>
          <p className={labelClass}>Mass of liquid</p>
          <div className={readClass}>
            <span>{result ? result.massKg.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">kg</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Result</p>
        <div>
          <p className={labelClass}>Volume</p>
          <div className={readClass}>
            <span>{result ? result.volumeL.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">L</span>
          </div>
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">{result.interpretation}</p>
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
