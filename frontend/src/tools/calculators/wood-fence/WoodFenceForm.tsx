'use client';

import type {
  WoodFenceFieldErrors,
  WoodFenceInput,
  WoodFenceResult,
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
  input: WoodFenceInput;
  errors: WoodFenceFieldErrors;
  result: WoodFenceResult | null;
  onChange: (input: WoodFenceInput) => void;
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
      <label className={labelClass} htmlFor={`wf-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`wf-${id}`}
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

function ResultRow({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-accent">
        {value}
        {unit ? (
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function WoodFenceForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<WoodFenceInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Wood fence posts, rails, and pickets from length, spacing, and picket
        size. Post length defaults to 1.5 × fence height.
      </p>

      <Field
        id="len"
        label="Fence length"
        unit="m"
        value={input.lengthM}
        error={errors.lengthM}
        onChange={(lengthM) => set({ lengthM })}
      />
      <Field
        id="space"
        label="Post spacing"
        unit="m"
        value={input.postSpacingM}
        error={errors.postSpacingM}
        onChange={(postSpacingM) => set({ postSpacingM })}
      />
      <Field
        id="h"
        label="Fence height"
        unit="m"
        value={input.heightM}
        error={errors.heightM}
        onChange={(heightM) => set({ heightM })}
      />
      <Field
        id="rails"
        label="Rails per section"
        unit="—"
        value={input.railsPerSection}
        error={errors.railsPerSection}
        onChange={(railsPerSection) => set({ railsPerSection })}
      />
      <Field
        id="pw"
        label="Picket width"
        unit="cm"
        value={input.picketWidthCm}
        error={errors.picketWidthCm}
        onChange={(picketWidthCm) => set({ picketWidthCm })}
      />
      <Field
        id="ps"
        label="Picket spacing"
        unit="cm"
        value={input.picketSpacingCm}
        error={errors.picketSpacingCm}
        onChange={(picketSpacingCm) => set({ picketSpacingCm })}
      />

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <ResultRow label="Posts" value={result ? String(result.posts) : '—'} />
        <ResultRow
          label="Sections"
          value={result ? String(result.sections) : '—'}
        />
        <ResultRow
          label="Post length"
          value={result ? result.postLengthM.toFixed(2) : '—'}
          unit="m"
        />
        <ResultRow label="Rails" value={result ? String(result.rails) : '—'} />
        <ResultRow
          label="Pickets"
          value={result ? String(result.pickets) : '—'}
        />
      </div>
    </div>
  );
}
