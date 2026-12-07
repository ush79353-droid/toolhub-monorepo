'use client';

import { CYLINDER_MIXES } from './calculation';
import type {
  ConcreteCylinderFieldErrors,
  ConcreteCylinderInput,
  ConcreteCylinderResult,
  CylinderMixId,
  SupplyMode,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: ConcreteCylinderInput;
  errors: ConcreteCylinderFieldErrors;
  result: ConcreteCylinderResult | null;
  onChange: (input: ConcreteCylinderInput) => void;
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
      <label className={labelClass} htmlFor={`cyl-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`cyl-${id}`}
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

export function ConcreteCylinderForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ConcreteCylinderInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Concrete cylinder volume from diameter and height, then premix bags or
        site-mix cement/sand/gravel.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Dimensions and quantity
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="d"
            label="Diameter"
            unit="cm"
            value={input.diameterCm}
            error={errors.diameterCm}
            onChange={(diameterCm) => set({ diameterCm })}
          />
          <Field
            id="h"
            label="Height"
            unit="cm"
            value={input.heightCm}
            error={errors.heightCm}
            onChange={(heightCm) => set({ heightCm })}
          />
        </div>
        <Field
          id="q"
          label="Quantity"
          unit="pcs"
          value={input.quantity}
          error={errors.quantity}
          onChange={(quantity) => set({ quantity })}
        />
        {result ? (
          <ResultRow
            label="Volume"
            value={String(result.volumeCm3)}
            unit="cm³"
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Concrete materials needed
        </h3>
        <fieldset className="space-y-1.5 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={input.supplyMode === 'premix'}
              onChange={() => set({ supplyMode: 'premix' as SupplyMode })}
            />
            I&apos;ll get pre-mixed concrete bags
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={input.supplyMode === 'site_mix'}
              onChange={() => set({ supplyMode: 'site_mix' as SupplyMode })}
            />
            I&apos;ll mix my own concrete
          </label>
        </fieldset>
        <Field
          id="waste"
          label="Waste"
          unit="%"
          value={input.wastePct}
          error={errors.wastePct}
          onChange={(wastePct) => set({ wastePct })}
        />
        {result ? (
          <ResultRow
            label="Total volume"
            value={String(result.volumeWithWasteCm3)}
            unit="cm³"
          />
        ) : null}
        {input.supplyMode === 'premix' ? (
          <>
            <Field
              id="dens"
              label="Concrete density"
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
              id="price"
              label="Price per bag"
              unit="PKR"
              value={input.pricePerBagPkr}
              error={errors.pricePerBagPkr}
              onChange={(pricePerBagPkr) => set({ pricePerBagPkr })}
            />
            {result?.weightKg != null ? (
              <>
                <ResultRow
                  label="Weight"
                  value={String(result.weightKg)}
                  unit="kg"
                />
                <ResultRow
                  label="Bags needed"
                  value={String(result.bagsNeeded)}
                />
              </>
            ) : null}
          </>
        ) : (
          <>
            <label className={labelClass} htmlFor="cyl-mix">
              Concrete mix
            </label>
            <select
              id="cyl-mix"
              className={selectClass}
              value={input.mixId}
              onChange={(e) => set({ mixId: e.target.value as CylinderMixId })}
            >
              {(Object.keys(CYLINDER_MIXES) as CylinderMixId[]).map((id) => (
                <option key={id} value={id}>
                  {CYLINDER_MIXES[id].label}
                </option>
              ))}
            </select>
            {result?.cementVolumeCm3 != null ? (
              <>
                <ResultRow
                  label="Cement volume"
                  value={String(result.cementVolumeCm3)}
                  unit="cm³"
                />
                <ResultRow
                  label="Sand volume"
                  value={String(result.sandVolumeCm3)}
                  unit="cm³"
                />
                <ResultRow
                  label="Gravel volume"
                  value={String(result.gravelVolumeCm3)}
                  unit="cm³"
                />
              </>
            ) : null}
          </>
        )}
        {result?.totalCostPkr != null ? (
          <ResultRow
            label="Material cost"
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
