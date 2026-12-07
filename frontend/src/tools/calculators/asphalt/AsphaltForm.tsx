'use client';

import type {
  AsphaltFieldErrors,
  AsphaltInput,
  AsphaltResult,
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
  input: AsphaltInput;
  errors: AsphaltFieldErrors;
  result: AsphaltResult | null;
  onChange: (input: AsphaltInput) => void;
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
      <label className={labelClass} htmlFor={`asp-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`asp-${id}`}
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

export function AsphaltForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AsphaltInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Asphalt volume, tonnage, and PKR cost from pavement size and density
        (default 2,400 kg/m³).
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Asphalt pavement dimensions
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="l"
            label="Length"
            unit="m"
            value={input.lengthM}
            error={errors.lengthM}
            onChange={(lengthM) => set({ lengthM })}
          />
          <Field
            id="w"
            label="Width"
            unit="m"
            value={input.widthM}
            error={errors.widthM}
            onChange={(widthM) => set({ widthM })}
          />
          <Field
            id="a"
            label="Area"
            unit="m²"
            value={input.areaM2}
            error={errors.areaM2}
            onChange={(areaM2) => set({ areaM2 })}
          />
          <Field
            id="t"
            label="Thickness"
            unit="cm"
            value={input.thicknessCm}
            error={errors.thicknessCm}
            onChange={(thicknessCm) => set({ thicknessCm })}
          />
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Asphalt requirement</h3>
        <Field
          id="d"
          label="Asphalt density"
          unit="kg/m³"
          value={input.densityKgM3}
          error={errors.densityKgM3}
          onChange={(densityKgM3) => set({ densityKgM3 })}
        />
        {result ? (
          <>
            <ResultRow label="Area" value={String(result.areaM2)} unit="m²" />
            <ResultRow
              label="Volume"
              value={String(result.volumeM3)}
              unit="m³"
            />
            <ResultRow
              label="Weight"
              value={String(result.weightT)}
              unit="t"
            />
          </>
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Cost of asphalt</h3>
        <Field
          id="c"
          label="Cost per weight"
          unit="PKR/t"
          value={input.costPerTonnePkr}
          error={errors.costPerTonnePkr}
          onChange={(costPerTonnePkr) => set({ costPerTonnePkr })}
        />
        {result?.totalCostPkr != null ? (
          <ResultRow
            label="Total asphalt cost"
            value={String(result.totalCostPkr)}
            unit="PKR"
          />
        ) : null}
        {result ? (
          <p className="pt-1 text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
