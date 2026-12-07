'use client';

import type {
  WallShape,
  WallSquareFootageFieldErrors,
  WallSquareFootageInput,
  WallSquareFootageResult,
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
  input: WallSquareFootageInput;
  errors: WallSquareFootageFieldErrors;
  result: WallSquareFootageResult | null;
  onChange: (input: WallSquareFootageInput) => void;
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
      <label className={labelClass} htmlFor={`wsf-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`wsf-${id}`}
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

export function WallSquareFootageForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<WallSquareFootageInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Room wall area from perimeter × ceiling height, minus doors and
        windows. Defaults: door 1.95 m², window 1.11 m².
      </p>

      <div>
        <label className={labelClass} htmlFor="wsf-shape">
          Room shape
        </label>
        <select
          id="wsf-shape"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.shape}
          onChange={(e) => set({ shape: e.target.value as WallShape })}
        >
          <option value="rectangle">Rectangle</option>
          <option value="square">Square</option>
          <option value="other">Other</option>
        </select>
      </div>

      {input.shape === 'rectangle' ? (
        <>
          <Field
            id="w1"
            label="#1 Wall length"
            unit="m"
            value={input.wall1M}
            error={errors.wall1M}
            onChange={(wall1M) => set({ wall1M })}
          />
          <Field
            id="w2"
            label="#2 Wall length"
            unit="m"
            value={input.wall2M}
            error={errors.wall2M}
            onChange={(wall2M) => set({ wall2M })}
          />
        </>
      ) : null}

      {input.shape === 'square' ? (
        <Field
          id="w1"
          label="Wall length"
          unit="m"
          value={input.wall1M}
          error={errors.wall1M}
          onChange={(wall1M) => set({ wall1M })}
        />
      ) : null}

      {input.shape === 'other' ? (
        <Field
          id="total"
          label="Total wall length"
          unit="m"
          value={input.totalLengthM}
          error={errors.totalLengthM}
          onChange={(totalLengthM) => set({ totalLengthM })}
        />
      ) : null}

      <Field
        id="h"
        label="Ceiling height"
        unit="m"
        value={input.ceilingHeightM}
        error={errors.ceilingHeightM}
        onChange={(ceilingHeightM) => set({ ceilingHeightM })}
      />
      <Field
        id="doors"
        label="Number of doors"
        unit="—"
        value={input.doorCount}
        error={errors.doorCount}
        onChange={(doorCount) => set({ doorCount })}
      />
      <Field
        id="windows"
        label="Number of windows"
        unit="—"
        value={input.windowCount}
        error={errors.windowCount}
        onChange={(windowCount) => set({ windowCount })}
      />

      <label className="flex items-center gap-2 text-[13px] text-accent">
        <input
          type="checkbox"
          checked={input.setOpeningDims}
          onChange={(e) => set({ setOpeningDims: e.target.checked })}
        />
        Set door and window areas
      </label>

      {input.setOpeningDims ? (
        <>
          <Field
            id="da"
            label="Door area"
            unit="m²"
            value={input.doorAreaM2}
            error={errors.doorAreaM2}
            onChange={(doorAreaM2) => set({ doorAreaM2 })}
          />
          <Field
            id="wa"
            label="Window area"
            unit="m²"
            value={input.windowAreaM2}
            error={errors.windowAreaM2}
            onChange={(windowAreaM2) => set({ windowAreaM2 })}
          />
        </>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Wall footage</span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result ? result.wallFootageM2.toFixed(2) : '—'}
            <span className="ml-1 text-xs font-normal text-muted-foreground">
              m²
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
