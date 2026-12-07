'use client';

import type {
  ConcreteTubeFieldErrors,
  ConcreteTubeInput,
  ConcreteTubeResult,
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
  input: ConcreteTubeInput;
  errors: ConcreteTubeFieldErrors;
  result: ConcreteTubeResult | null;
  onChange: (input: ConcreteTubeInput) => void;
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
      <label className={labelClass} htmlFor={`ct-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`ct-${id}`}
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

export function ConcreteTubeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ConcreteTubeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Hollow concrete tube volume from outer/inner diameters and height, then
        premix bags and optional PKR costs.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Concrete tube details
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="do"
            label="Outer diameter"
            unit="m"
            value={input.outerDiameterM}
            error={errors.outerDiameterM}
            onChange={(outerDiameterM) => set({ outerDiameterM })}
          />
          <Field
            id="di"
            label="Inner diameter"
            unit="m"
            value={input.innerDiameterM}
            error={errors.innerDiameterM}
            onChange={(innerDiameterM) => set({ innerDiameterM })}
          />
          <Field
            id="h"
            label="Height"
            unit="m"
            value={input.heightM}
            error={errors.heightM}
            onChange={(heightM) => set({ heightM })}
          />
          <Field
            id="q"
            label="Quantity"
            unit="pcs"
            value={input.quantity}
            error={errors.quantity}
            onChange={(quantity) => set({ quantity })}
          />
        </div>
        {result ? (
          <ResultRow label="Volume" value={String(result.volumeM3)} unit="m³" />
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Pre-mixed concrete</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="dens"
            label="Density"
            unit="kg/m³"
            value={input.densityKgM3}
            error={errors.densityKgM3}
            onChange={(densityKgM3) => set({ densityKgM3 })}
          />
          <Field
            id="bag"
            label="Bag size"
            unit="kg"
            value={input.bagSizeKg}
            error={errors.bagSizeKg}
            onChange={(bagSizeKg) => set({ bagSizeKg })}
          />
          <Field
            id="waste"
            label="Waste"
            unit="%"
            value={input.wastePct}
            error={errors.wastePct}
            onChange={(wastePct) => set({ wastePct })}
          />
        </div>
        {result ? (
          <>
            <ResultRow
              label="Weight"
              value={String(result.weightKg)}
              unit="kg"
            />
            <ResultRow label="Bags needed" value={String(result.bagsNeeded)} />
          </>
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Costs</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="pb"
            label="Price per bag"
            unit="PKR/bag"
            value={input.pricePerBagPkr}
            error={errors.pricePerBagPkr}
            onChange={(pricePerBagPkr) => set({ pricePerBagPkr })}
          />
          <Field
            id="pv"
            label="Price per volume"
            unit="PKR/m³"
            value={input.pricePerM3Pkr}
            error={errors.pricePerM3Pkr}
            onChange={(pricePerM3Pkr) => set({ pricePerM3Pkr })}
          />
          <Field
            id="pt"
            label="Price per tube"
            unit="PKR/tube"
            value={input.pricePerTubePkr}
            error={errors.pricePerTubePkr}
            onChange={(pricePerTubePkr) => set({ pricePerTubePkr })}
          />
        </div>
        {result?.totalCostPkr != null ? (
          <ResultRow
            label="Total cost"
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
