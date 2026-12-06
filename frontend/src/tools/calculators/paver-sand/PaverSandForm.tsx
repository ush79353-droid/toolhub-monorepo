'use client';

import type {
  PaverSandFieldErrors,
  PaverSandInput,
  PaverSandResult,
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
  input: PaverSandInput;
  errors: PaverSandFieldErrors;
  result: PaverSandResult | null;
  onChange: (input: PaverSandInput) => void;
}

export function PaverSandForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PaverSandInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate bedding sand volume, weight, and cost. Educational estimate
        only.
      </p>

      {(
        [
          ['widthCm', 'Width', 'cm'],
          ['lengthCm', 'Length', 'cm'],
          ['areaM2', 'Area', 'm²'],
          ['depthCm', 'Depth', 'cm'],
          ['densityKgPerM3', 'Density', 'kg/m³'],
          ['pricePerTonne', 'Price', 'PKR/t'],
          ['pricePerM3', 'Price per volume', 'PKR/m³'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`ps-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`ps-${key}`}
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

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Sand volume</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.volumeM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Weight needed</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.weightTonnes} t` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result?.totalCost != null ? `${result.totalCost} PKR` : '—'}
          </span>
        </div>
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
