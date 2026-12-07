'use client';

import type {
  RectangleFencePerimeterFieldErrors,
  RectangleFencePerimeterInput,
  RectangleFencePerimeterResult,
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
  input: RectangleFencePerimeterInput;
  errors: RectangleFencePerimeterFieldErrors;
  result: RectangleFencePerimeterResult | null;
  onChange: (input: RectangleFencePerimeterInput) => void;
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
      <label className={labelClass} htmlFor={`rfp-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rfp-${id}`}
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

export function RectangleFencePerimeterForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<RectangleFencePerimeterInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Rectangular fence length from L and W. Optional gate opening is
        subtracted once from the perimeter.
      </p>

      <label className="flex items-center gap-2 text-[13px] text-accent">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-border"
          checked={input.includeGate}
          onChange={(e) => set({ includeGate: e.target.checked })}
        />
        Include gate opening on one fence
      </label>

      <Field
        id="lengthM"
        label="Length (L)"
        unit="m"
        value={input.lengthM}
        error={errors.lengthM}
        onChange={(lengthM) => set({ lengthM })}
      />
      <Field
        id="widthM"
        label="Width (W)"
        unit="m"
        value={input.widthM}
        error={errors.widthM}
        onChange={(widthM) => set({ widthM })}
      />

      {input.includeGate ? (
        <Field
          id="gateWidthM"
          label="Gate width"
          unit="m"
          value={input.gateWidthM}
          error={errors.gateWidthM}
          onChange={(gateWidthM) => set({ gateWidthM })}
        />
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Area (A)</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.areaHa} ha` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Fence perimeter (P)</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.perimeterM} m` : '—'}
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
