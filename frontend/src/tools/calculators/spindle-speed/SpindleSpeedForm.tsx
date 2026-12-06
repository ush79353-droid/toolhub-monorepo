'use client';

import type {
  SpindleSpeedFieldErrors,
  SpindleSpeedInput,
  SpindleSpeedResult,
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

interface Props {
  input: SpindleSpeedInput;
  errors: SpindleSpeedFieldErrors;
  result: SpindleSpeedResult | null;
  onChange: (input: SpindleSpeedInput) => void;
}

const FIELDS: {
  key: keyof SpindleSpeedInput;
  label: string;
  unit: string;
}[] = [
  { key: 'diameterMm', label: 'Diameter of part (D)', unit: 'mm' },
  {
    key: 'cuttingSpeedMPerMin',
    label: 'Cutting speed (V)',
    unit: 'm/min',
  },
  { key: 'teeth', label: 'Number of teeth (z)', unit: '' },
  {
    key: 'feedPerToothMm',
    label: 'Feed per tooth (Fₜ)',
    unit: 'mm/tooth',
  },
  { key: 'spindleRpm', label: 'Spindle speed (Nₛ)', unit: 'rpm' },
  {
    key: 'feedRateMPerMin',
    label: 'Feed rate (Fᵣ)',
    unit: 'm/min',
  },
];

export function SpindleSpeedForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<SpindleSpeedInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Linked spindle speed and feed-rate fields. Enter diameter with cutting
        speed (or RPM), plus teeth and feed per tooth. Educational only.
      </p>

      {FIELDS.map(({ key, label, unit }) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`ss-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`ss-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              aria-invalid={Boolean(errors[key])}
              autoComplete="off"
            />
            {unit ? <span className={unitClass}>{unit}</span> : null}
          </div>
          {errors[key] ? (
            <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
          ) : null}
        </div>
      ))}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Spindle speed</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.spindleRpm} rpm` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Feed rate</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.feedRateMPerMin} m/min` : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}
