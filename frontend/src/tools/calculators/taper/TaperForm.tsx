'use client';

import type {
  TaperFieldErrors,
  TaperInput,
  TaperResult,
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
  input: TaperInput;
  errors: TaperFieldErrors;
  result: TaperResult | null;
  onChange: (input: TaperInput) => void;
}

export function TaperForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TaperInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Linked straight taper fields. θ is the half-angle. Educational only.
      </p>

      {(
        [
          ['majorDiameterMm', 'Major diameter (D₁)', 'mm'],
          ['minorDiameterMm', 'Minor diameter (Dₛ)', 'mm'],
          ['taperLengthMm', 'Length of taper (Tₗ)', 'mm'],
          ['halfAngleDeg', 'Taper angle (θ)', '°'],
          ['taperRatio', 'Taper (T)', 'mm/mm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`tp-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`tp-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              aria-invalid={Boolean(errors[key])}
              autoComplete="off"
            />
            <span className={unitClass}>{unit}</span>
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
          <span className="text-sm text-muted-foreground">Taper ratio T</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? result.taperRatio : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Half-angle θ
          </span>
          <span className="tabular-nums text-accent">
            {result ? `${result.halfAngleDeg}°` : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}
