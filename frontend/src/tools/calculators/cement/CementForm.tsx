'use client';

import { CONCRETE_MIXES, MORTAR_MIXES } from './calculation';
import type {
  CementFieldErrors,
  CementInput,
  CementResult,
  ConcreteMixId,
  MixKind,
  MortarMixId,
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
  input: CementInput;
  errors: CementFieldErrors;
  result: CementResult | null;
  onChange: (input: CementInput) => void;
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
      <label className={labelClass} htmlFor={`cem-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`cem-${id}`}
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

export function CementForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<CementInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Cement, sand, gravel, bags, water, and PKR cost from wet volume, dry
        factor (default 1.54), waste, and mix ratio. Water uses editable W/C
        (default 0.5).
      </p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="cem-kind">
          What do you want to mix?
        </label>
        <select
          id="cem-kind"
          className={selectClass}
          value={input.mixKind}
          onChange={(e) => set({ mixKind: e.target.value as MixKind })}
        >
          <option value="concrete">Concrete</option>
          <option value="mortar">Mortar</option>
          <option value="cement_water">Cement + water</option>
        </select>

        <Field
          id="wet"
          label="Wet volume"
          unit="m³"
          value={input.wetVolumeM3}
          error={errors.wetVolumeM3}
          onChange={(wetVolumeM3) => set({ wetVolumeM3 })}
        />

        <fieldset>
          <legend className={labelClass}>Dry volume to wet volume ratio</legend>
          <div className="mb-2 flex flex-wrap gap-3 text-sm">
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                checked={input.dryRatioMode === 'default'}
                onChange={() => set({ dryRatioMode: 'default' })}
              />
              1.54 : 1
            </label>
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                checked={input.dryRatioMode === 'custom'}
                onChange={() => set({ dryRatioMode: 'custom' })}
              />
              Custom : 1
            </label>
          </div>
          {input.dryRatioMode === 'custom' ? (
            <Field
              id="dryr"
              label="Custom dry/wet factor"
              unit="—"
              value={input.customDryRatio}
              error={errors.customDryRatio}
              onChange={(customDryRatio) => set({ customDryRatio })}
            />
          ) : null}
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
          <>
            <ResultRow
              label="Dry volume"
              value={String(result.dryVolumeM3)}
              unit="m³"
            />
            <ResultRow
              label="Total volume"
              value={String(result.totalVolumeM3)}
              unit="m³"
            />
          </>
        ) : null}

        {input.mixKind === 'concrete' ? (
          <div>
            <label className={labelClass} htmlFor="cem-cmix">
              Concrete mix ratio
            </label>
            <select
              id="cem-cmix"
              className={selectClass}
              value={input.concreteMixId}
              onChange={(e) =>
                set({ concreteMixId: e.target.value as ConcreteMixId })
              }
            >
              {(Object.keys(CONCRETE_MIXES) as ConcreteMixId[]).map((id) => (
                <option key={id} value={id}>
                  {CONCRETE_MIXES[id].label}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        {input.mixKind === 'mortar' ? (
          <div>
            <label className={labelClass} htmlFor="cem-mmix">
              Mortar mix ratio
            </label>
            <select
              id="cem-mmix"
              className={selectClass}
              value={input.mortarMixId}
              onChange={(e) =>
                set({ mortarMixId: e.target.value as MortarMixId })
              }
            >
              {(Object.keys(MORTAR_MIXES) as MortarMixId[]).map((id) => (
                <option key={id} value={id}>
                  {MORTAR_MIXES[id].label}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Cement</h3>
        <Field
          id="dens"
          label="Cement density"
          unit="kg/m³"
          value={input.cementDensityKgM3}
          error={errors.cementDensityKgM3}
          onChange={(cementDensityKgM3) => set({ cementDensityKgM3 })}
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
          id="wc"
          label="Water-cement ratio (by weight)"
          unit="—"
          value={input.waterCementRatio}
          error={errors.waterCementRatio}
          onChange={(waterCementRatio) => set({ waterCementRatio })}
        />
        {result ? (
          <>
            <ResultRow
              label="Cement volume"
              value={String(result.cementVolumeM3)}
              unit="m³"
            />
            <ResultRow
              label="Weight of cement"
              value={String(result.cementWeightKg)}
              unit="kg"
            />
            <ResultRow
              label="Bags of cement needed"
              value={String(result.bagsNeeded)}
            />
          </>
        ) : null}
      </div>

      {result ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Other materials needed for the mix
          </h3>
          {result.sandVolumeM3 != null ? (
            <ResultRow
              label="Volume of sand"
              value={String(result.sandVolumeM3)}
              unit="m³"
            />
          ) : null}
          {result.gravelVolumeM3 != null ? (
            <ResultRow
              label="Volume of gravel"
              value={String(result.gravelVolumeM3)}
              unit="m³"
            />
          ) : null}
          <ResultRow
            label="Weight of water"
            value={String(result.waterWeightKg)}
            unit="kg"
          />
          <ResultRow
            label="Volume of water"
            value={String(result.waterVolumeL)}
            unit="L"
          />
        </div>
      ) : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Material cost</h3>
        <Field
          id="pc"
          label="Price of cement per bag"
          unit="PKR/bag"
          value={input.pricePerBagPkr}
          error={errors.pricePerBagPkr}
          onChange={(pricePerBagPkr) => set({ pricePerBagPkr })}
        />
        {input.mixKind !== 'cement_water' ? (
          <Field
            id="ps"
            label="Price of sand per volume"
            unit="PKR/m³"
            value={input.priceSandPkrM3}
            error={errors.priceSandPkrM3}
            onChange={(priceSandPkrM3) => set({ priceSandPkrM3 })}
          />
        ) : null}
        {input.mixKind === 'concrete' ? (
          <Field
            id="pg"
            label="Price of gravel per volume"
            unit="PKR/m³"
            value={input.priceGravelPkrM3}
            error={errors.priceGravelPkrM3}
            onChange={(priceGravelPkrM3) => set({ priceGravelPkrM3 })}
          />
        ) : null}
        {result?.cementCostPkr != null ? (
          <ResultRow
            label="Cost of cement"
            value={String(result.cementCostPkr)}
            unit="PKR"
          />
        ) : null}
        {result?.totalCostPkr != null ? (
          <>
            <ResultRow
              label="Total cost of mix"
              value={String(result.totalCostPkr)}
              unit="PKR"
            />
            <ResultRow
              label="Cost per unit volume"
              value={String(result.costPerM3Pkr ?? '')}
              unit="PKR/m³"
            />
          </>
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
