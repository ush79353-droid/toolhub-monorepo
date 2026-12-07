'use client';

import * as React from 'react';
import type {
  ConcreteDrivewayCostFieldErrors,
  ConcreteDrivewayCostInput,
  ConcreteDrivewayCostResult,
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
  input: ConcreteDrivewayCostInput;
  errors: ConcreteDrivewayCostFieldErrors;
  result: ConcreteDrivewayCostResult | null;
  onChange: (input: ConcreteDrivewayCostInput) => void;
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
      <label className={labelClass} htmlFor={`dw-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`dw-${id}`}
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

function Disclosure({
  title,
  defaultOpen,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details
      className={sectionClass}
      open={defaultOpen}
    >
      <summary className="cursor-pointer text-sm font-semibold text-accent">
        {title}
      </summary>
      <div className="mt-3 space-y-3">{children}</div>
    </details>
  );
}

export function ConcreteDrivewayCostForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ConcreteDrivewayCostInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate driveway concrete, gravel base, rebar grid, forms, and optional
        PKR material costs.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Concrete driveway dimensions
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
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
            id="d"
            label="Depth"
            unit="cm"
            value={input.depthCm}
            error={errors.depthCm}
            onChange={(depthCm) => set({ depthCm })}
          />
        </div>
      </div>

      <Disclosure title="Detail planning" defaultOpen={false}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="gd"
            label="Gravel depth"
            unit="cm"
            value={input.gravelDepthCm}
            error={errors.gravelDepthCm}
            onChange={(gravelDepthCm) => set({ gravelDepthCm })}
          />
          <Field
            id="ee"
            label="Edge–rebar spacing"
            unit="cm"
            value={input.edgeRebarSpacingCm}
            error={errors.edgeRebarSpacingCm}
            onChange={(edgeRebarSpacingCm) => set({ edgeRebarSpacingCm })}
          />
          <Field
            id="rs"
            label="Rebar–rebar spacing"
            unit="cm"
            value={input.rebarSpacingCm}
            error={errors.rebarSpacingCm}
            onChange={(rebarSpacingCm) => set({ rebarSpacingCm })}
          />
          <Field
            id="sl"
            label="Single rebar length"
            unit="m"
            value={input.singleRebarLengthM}
            error={errors.singleRebarLengthM}
            onChange={(singleRebarLengthM) => set({ singleRebarLengthM })}
          />
        </div>
      </Disclosure>

      <Disclosure title="Materials prices" defaultOpen={false}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="pc"
            label="Concrete"
            unit="PKR/m³"
            value={input.priceConcretePkrM3}
            error={errors.priceConcretePkrM3}
            onChange={(priceConcretePkrM3) => set({ priceConcretePkrM3 })}
          />
          <Field
            id="pg"
            label="Gravel"
            unit="PKR/m³"
            value={input.priceGravelPkrM3}
            error={errors.priceGravelPkrM3}
            onChange={(priceGravelPkrM3) => set({ priceGravelPkrM3 })}
          />
          <Field
            id="pr"
            label="Rebar"
            unit="PKR/m"
            value={input.priceRebarPkrM}
            error={errors.priceRebarPkrM}
            onChange={(priceRebarPkrM) => set({ priceRebarPkrM })}
          />
          <Field
            id="pf"
            label="Forms"
            unit="PKR/m"
            value={input.priceFormsPkrM}
            error={errors.priceFormsPkrM}
            onChange={(priceFormsPkrM) => set({ priceFormsPkrM })}
          />
        </div>
      </Disclosure>

      {result ? (
        <>
          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Material estimations
            </h3>
            <ResultRow
              label="Total concrete volume"
              value={String(result.concreteM3)}
              unit="m³"
            />
            <ResultRow
              label="Total gravel volume"
              value={String(result.gravelM3)}
              unit="m³"
            />
            <ResultRow
              label="Total rebars length"
              value={String(result.rebarLengthM)}
              unit="m"
            />
            <ResultRow
              label="# of rebar pieces"
              value={String(result.rebarPieces)}
            />
            <ResultRow
              label="Total forms length"
              value={String(result.formsLengthM)}
              unit="m"
            />
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Materials costs
            </h3>
            <ResultRow
              label="Concrete"
              value={
                result.costConcretePkr == null
                  ? '—'
                  : String(result.costConcretePkr)
              }
              unit={result.costConcretePkr == null ? undefined : 'PKR'}
            />
            <ResultRow
              label="Gravel"
              value={
                result.costGravelPkr == null
                  ? '—'
                  : String(result.costGravelPkr)
              }
              unit={result.costGravelPkr == null ? undefined : 'PKR'}
            />
            <ResultRow
              label="Rebar"
              value={
                result.costRebarPkr == null
                  ? '—'
                  : String(result.costRebarPkr)
              }
              unit={result.costRebarPkr == null ? undefined : 'PKR'}
            />
            <ResultRow
              label="Forms"
              value={
                result.costFormsPkr == null
                  ? '—'
                  : String(result.costFormsPkr)
              }
              unit={result.costFormsPkr == null ? undefined : 'PKR'}
            />
            <ResultRow
              label="Total cost"
              value={
                result.totalCostPkr == null
                  ? '—'
                  : String(result.totalCostPkr)
              }
              unit={result.totalCostPkr == null ? undefined : 'PKR'}
            />
            <p className="pt-1 text-xs text-muted-foreground">
              {result.interpretation}
            </p>
          </div>
        </>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
