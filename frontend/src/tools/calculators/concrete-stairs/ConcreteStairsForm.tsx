'use client';

import type {
  ConcreteStairsFieldErrors,
  ConcreteStairsInput,
  ConcreteStairsResult,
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
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: ConcreteStairsInput;
  errors: ConcreteStairsFieldErrors;
  result: ConcreteStairsResult | null;
  onChange: (input: ConcreteStairsInput) => void;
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
      <label className={labelClass} htmlFor={`st-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`st-${id}`}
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
}: {
  label: string;
  value: string;
  unit?: string;
}) {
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

export function ConcreteStairsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ConcreteStairsInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Concrete stair volume from tread, rise, throat depth, and width, with
        optional angled risers and wastage.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Stair details</h3>
        <Field
          id="n"
          label="Number of steps"
          unit="pcs"
          value={input.steps}
          error={errors.steps}
          onChange={(steps) => set({ steps })}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="t"
            label="Effective tread run (t)"
            unit="cm"
            value={input.treadCm}
            error={errors.treadCm}
            onChange={(treadCm) => set({ treadCm })}
          />
          <Field
            id="r"
            label="Riser rise (r)"
            unit="cm"
            value={input.riseCm}
            error={errors.riseCm}
            onChange={(riseCm) => set({ riseCm })}
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.angledRisers}
            onChange={(e) => set({ angledRisers: e.target.checked })}
          />
          I am using angled risers
        </label>
        {input.angledRisers ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              id="nos"
              label="Nosing depth"
              unit="cm"
              value={input.nosingCm}
              error={errors.nosingCm}
              onChange={(nosingCm) => set({ nosingCm })}
            />
            <Field
              id="ang"
              label="Riser angle"
              unit="°"
              value={input.riserAngleDeg}
              error={errors.riserAngleDeg}
              onChange={(riserAngleDeg) => set({ riserAngleDeg })}
            />
          </div>
        ) : null}
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="dt"
            label="Throat depth (dₜ)"
            unit="cm"
            value={input.throatCm}
            error={errors.throatCm}
            onChange={(throatCm) => set({ throatCm })}
          />
          <Field
            id="w"
            label="Stair width"
            unit="cm"
            value={input.widthCm}
            error={errors.widthCm}
            onChange={(widthCm) => set({ widthCm })}
          />
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Concrete needed</h3>
        <Field
          id="waste"
          label="Wastage"
          unit="%"
          value={input.wastePct}
          error={errors.wastePct}
          onChange={(wastePct) => set({ wastePct })}
        />
        {result ? (
          <>
            <ResultRow
              label="Concrete volume needed"
              value={String(result.volumeM3)}
              unit="m³"
            />
            <ResultRow
              label="Concrete volume to purchase"
              value={String(result.purchaseVolumeM3)}
              unit="m³"
            />
          </>
        ) : null}
      </div>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          More stairs measurements
        </summary>
        <div className="mt-3 space-y-2">
          {result ? (
            <>
              <ResultRow
                label="Stairway angle"
                value={String(result.stairAngleDeg)}
                unit="°"
              />
              <ResultRow
                label="Staircase length"
                value={String(result.staircaseLengthCm)}
                unit="cm"
              />
            </>
          ) : (
            <p className="text-xs text-muted-foreground">
              Enter stair details to see angle and slope length.
            </p>
          )}
        </div>
      </details>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
