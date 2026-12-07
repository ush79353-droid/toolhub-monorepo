'use client';

import type {
  VinylFenceFieldErrors,
  VinylFenceInput,
  VinylFenceResult,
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
  input: VinylFenceInput;
  errors: VinylFenceFieldErrors;
  result: VinylFenceResult | null;
  onChange: (input: VinylFenceInput) => void;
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
      <label className={labelClass} htmlFor={`vf-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`vf-${id}`}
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

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-accent">
        {value}
      </span>
    </div>
  );
}

export function VinylFenceForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<VinylFenceInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Prefab vinyl fence columns, panels, and tie beams from length, height,
        and panel sizes. Educational estimate only.
      </p>

      <Field
        id="length"
        label="Fence length"
        unit="m"
        value={input.fenceLengthM}
        error={errors.fenceLengthM}
        onChange={(fenceLengthM) => set({ fenceLengthM })}
      />
      <Field
        id="height"
        label="Fence height"
        unit="m"
        value={input.fenceHeightM}
        error={errors.fenceHeightM}
        onChange={(fenceHeightM) => set({ fenceHeightM })}
      />
      <Field
        id="panelLen"
        label="Panel length"
        unit="m"
        value={input.panelLengthM}
        error={errors.panelLengthM}
        onChange={(panelLengthM) => set({ panelLengthM })}
      />
      <Field
        id="panelH"
        label="Panel height"
        unit="cm"
        value={input.panelHeightCm}
        error={errors.panelHeightCm}
        onChange={(panelHeightCm) => set({ panelHeightCm })}
      />
      <Field
        id="col"
        label="Column width"
        unit="cm"
        value={input.columnWidthCm}
        error={errors.columnWidthCm}
        onChange={(columnWidthCm) => set({ columnWidthCm })}
      />

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <ResultRow
          label="Spans"
          value={result ? String(result.spans) : '—'}
        />
        <ResultRow
          label="Layers of panels"
          value={result ? String(result.layers) : '—'}
        />
        <ResultRow
          label="Columns needed"
          value={result ? String(result.columns) : '—'}
        />
        <ResultRow
          label="Panels needed"
          value={result ? String(result.panels) : '—'}
        />
        <ResultRow
          label="Tie beams needed"
          value={result ? String(result.tieBeams) : '—'}
        />
      </div>
    </div>
  );
}
