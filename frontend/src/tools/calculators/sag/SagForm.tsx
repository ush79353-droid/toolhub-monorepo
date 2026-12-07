'use client';

import type { SagFieldErrors, SagInput, SagResult } from './types';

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
  input: SagInput;
  errors: SagFieldErrors;
  result: SagResult | null;
  onChange: (input: SagInput) => void;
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
      <label className={labelClass} htmlFor={`sag-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`sag-${id}`}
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

export function SagForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SagInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter any two of radius, chord diameter, and sag. Requires D ≤ 2R.
      </p>

      <Field
        id="radiusM"
        label="Radius of curvature (R)"
        unit="m"
        value={input.radiusM}
        error={errors.radiusM}
        onChange={(radiusM) => set({ radiusM })}
      />
      <Field
        id="diameterM"
        label="Diameter / chord (D)"
        unit="m"
        value={input.diameterM}
        error={errors.diameterM}
        onChange={(diameterM) => set({ diameterM })}
      />
      <Field
        id="sagM"
        label="SAG (sagitta)"
        unit="m"
        value={input.sagM}
        error={errors.sagM}
        onChange={(sagM) => set({ sagM })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Radius</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.radiusM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Diameter</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.diameterM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">SAG</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.sagM} m` : '—'}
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
