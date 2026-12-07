'use client';

import type {
  RollingOffsetFieldErrors,
  RollingOffsetInput,
  RollingOffsetResult,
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
  input: RollingOffsetInput;
  errors: RollingOffsetFieldErrors;
  result: RollingOffsetResult | null;
  onChange: (input: RollingOffsetInput) => void;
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
      <label className={labelClass} htmlFor={`ro-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`ro-${id}`}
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

export function RollingOffsetForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<RollingOffsetInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Pipe rolling offset travel and run from roll, set, and fitting bend.
        Educational geometry only.
      </p>

      <Field
        id="rollCm"
        label="Roll or horizontal offset (h)"
        unit="cm"
        value={input.rollCm}
        error={errors.rollCm}
        onChange={(rollCm) => set({ rollCm })}
      />
      <Field
        id="setCm"
        label="Set or vertical offset (v)"
        unit="cm"
        value={input.setCm}
        error={errors.setCm}
        onChange={(setCm) => set({ setCm })}
      />

      <div>
        <label className={labelClass} htmlFor="ro-fitting">
          Fitting bend
        </label>
        <select
          id="ro-fitting"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.fitting}
          onChange={(e) =>
            set({ fitting: e.target.value as RollingOffsetInput['fitting'] })
          }
        >
          <option value="22.5">22½°</option>
          <option value="45">45°</option>
          <option value="60">60°</option>
          <option value="90">90°</option>
          <option value="custom">Custom angle</option>
        </select>
      </div>
      {input.fitting === 'custom' ? (
        <Field
          id="customAngleDeg"
          label="Bend angle of fittings"
          unit="°"
          value={input.customAngleDeg}
          error={errors.customAngleDeg}
          onChange={(customAngleDeg) => set({ customAngleDeg })}
        />
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">True offset (c)</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.trueOffsetCm} cm` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Travel (T)</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.travelCm} cm` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Run (R)</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.runCm} cm` : '—'}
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
