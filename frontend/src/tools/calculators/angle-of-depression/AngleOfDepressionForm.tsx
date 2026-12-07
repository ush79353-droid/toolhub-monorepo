'use client';

import type {
  AngleOfDepressionFieldErrors,
  AngleOfDepressionInput,
  AngleOfDepressionResult,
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
  input: AngleOfDepressionInput;
  errors: AngleOfDepressionFieldErrors;
  result: AngleOfDepressionResult | null;
  onChange: (input: AngleOfDepressionInput) => void;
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
      <label className={labelClass} htmlFor={`aod-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`aod-${id}`}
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

function ResultRow({
  label,
  value,
  unit,
  emphasize,
}: {
  label: string;
  value: string;
  unit: string;
  emphasize?: boolean;
}) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span
        className={`text-sm tabular-nums text-accent ${emphasize ? 'font-semibold' : 'font-medium'}`}
      >
        {value}
        <span className="ml-1 text-xs font-normal text-muted-foreground">
          {unit}
        </span>
      </span>
    </div>
  );
}

export function AngleOfDepressionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AngleOfDepressionInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Downward angle from a horizontal line of sight. Enter any two values;
        the blank field is solved.
      </p>

      <Field
        id="v"
        label="Vertical distance"
        unit="m"
        value={input.verticalM}
        error={errors.verticalM}
        onChange={(verticalM) => set({ verticalM })}
      />
      <Field
        id="h"
        label="Horizontal distance"
        unit="m"
        value={input.horizontalM}
        error={errors.horizontalM}
        onChange={(horizontalM) => set({ horizontalM })}
      />
      <Field
        id="a"
        label="Angle of depression"
        unit="deg"
        value={input.angleDeg}
        error={errors.angleDeg}
        onChange={(angleDeg) => set({ angleDeg })}
      />

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-muted/15 p-3 sm:p-4">
          <ResultRow
            label="Vertical distance"
            value={String(result.verticalM)}
            unit="m"
            emphasize={result.solvedField === 'verticalM'}
          />
          <ResultRow
            label="Horizontal distance"
            value={String(result.horizontalM)}
            unit="m"
            emphasize={result.solvedField === 'horizontalM'}
          />
          <ResultRow
            label="Angle of depression"
            value={String(result.angleDeg)}
            unit="deg"
            emphasize={result.solvedField === 'angleDeg'}
          />
          <p className="pt-2 text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        </div>
      ) : null}
    </div>
  );
}
