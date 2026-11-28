'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  convertDensityToKgM3,
  convertKgM3ToDensity,
  convertKgToMass,
  convertLength,
  convertMassToKg,
} from './calculation';
import {
  DENSITY_UNIT_LABELS,
  DENSITY_UNITS,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  MASS_UNIT_LABELS,
  MASS_UNITS,
  MATERIAL_DEFAULT_DENSITY_KG_M3,
  MATERIAL_LABELS,
  SHAPE_LABELS,
  type BeanBagFillingFieldErrors,
  type BeanBagFillingInput,
  type BeanBagFillingResult,
  type BeanBagShape,
  type CalcMode,
  type DensityUnit,
  type FillingMaterial,
  type LengthUnit,
  type MassUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

interface BeanBagFillingFormProps {
  input: BeanBagFillingInput;
  errors: BeanBagFillingFieldErrors;
  result: BeanBagFillingResult | null;
  onChange: (next: BeanBagFillingInput) => void;
}

export function BeanBagFillingForm({
  input,
  errors,
  result: _result,
  onChange,
}: BeanBagFillingFormProps) {
  void _result;
  const set = (patch: Partial<BeanBagFillingInput>) =>
    onChange({ ...input, ...patch });

  const switchLengthUnit = (next: LengthUnit) => {
    if (next === input.lengthUnit) return;
    const keys = ['length', 'width', 'height', 'diameter'] as const;
    const patch: Partial<BeanBagFillingInput> = { lengthUnit: next };
    for (const key of keys) {
      const raw = input[key];
      if (!raw.trim()) continue;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) continue;
      patch[key] = String(
        Number(convertLength(n, input.lengthUnit, next).toPrecision(8)),
      );
    }
    set(patch);
  };

  const switchDensityUnit = (next: DensityUnit) => {
    if (next === input.densityUnit) return;
    const n = Number(input.density.replace(/,/g, ''));
    if (!Number.isFinite(n)) {
      set({ densityUnit: next });
      return;
    }
    const kg = convertDensityToKgM3(n, input.densityUnit);
    set({
      densityUnit: next,
      density: String(Number(convertKgM3ToDensity(kg, next).toPrecision(8))),
    });
  };

  const switchMassUnit = (next: MassUnit) => {
    if (next === input.packageMassUnit) return;
    const n = Number(input.packageWeight.replace(/,/g, ''));
    if (!Number.isFinite(n)) {
      set({ packageMassUnit: next });
      return;
    }
    const kg = convertMassToKg(n, input.packageMassUnit);
    set({
      packageMassUnit: next,
      packageWeight: String(Number(convertKgToMass(kg, next).toPrecision(8))),
    });
  };

  const setMaterial = (m: FillingMaterial) => {
    const dens = MATERIAL_DEFAULT_DENSITY_KG_M3[m];
    set({
      fillingMaterial: m,
      density: String(
        Number(
          convertKgM3ToDensity(dens, input.densityUnit).toPrecision(8),
        ),
      ),
    });
  };

  const shape: BeanBagShape = input.showAdvancedShape
    ? input.shape
    : 'rectangular';

  return (
    <div className="space-y-4">
      <fieldset>
        <legend className={labelClass}>Mode</legend>
        <div className="flex flex-col gap-2">
          {(
            [
              ['new-fill', 'New fill'],
              ['refill', 'Refill existing bag'],
            ] as const
          ).map(([mode, label]) => (
            <label
              key={mode}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.mode === mode
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="bb-mode"
                checked={input.mode === mode}
                onChange={() => set({ mode: mode as CalcMode })}
                className="accent-primary"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() =>
            set({
              showAdvancedShape: !input.showAdvancedShape,
              shape: input.showAdvancedShape ? 'rectangular' : input.shape,
            })
          }
        >
          {input.showAdvancedShape ? 'Hide' : 'Show'} advanced shapes
        </button>
      </div>

      {input.showAdvancedShape ? (
        <fieldset>
          <legend className={labelClass}>Bean bag shape</legend>
          <div className="flex flex-col gap-1.5">
            {(Object.keys(SHAPE_LABELS) as BeanBagShape[]).map((s) => (
              <label
                key={s}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                  input.shape === s
                    ? 'border-primary bg-primary/5 text-accent'
                    : 'border-border text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  name="bb-shape"
                  checked={input.shape === s}
                  onChange={() => set({ shape: s })}
                  className="accent-primary"
                />
                {SHAPE_LABELS[s]}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="bb-len-unit">
          Dimension unit
        </label>
        <select
          id="bb-len-unit"
          className={selectClass}
          value={input.lengthUnit}
          onChange={(e) => switchLengthUnit(e.target.value as LengthUnit)}
        >
          {LENGTH_UNITS.map((u) => (
            <option key={u} value={u}>
              {LENGTH_UNIT_LABELS[u]}
            </option>
          ))}
        </select>
      </div>

      {shape === 'rectangular' ? (
        <div className="grid gap-3 sm:grid-cols-3">
          {(
            [
              ['length', 'Length', errors.length],
              ['width', 'Width', errors.width],
              ['height', 'Height', errors.height],
            ] as const
          ).map(([key, label, err]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`bb-${key}`}>
                {label} ({LENGTH_UNIT_LABELS[input.lengthUnit]})
              </label>
              <FieldShell error={err}>
                <input
                  id={`bb-${key}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
              </FieldShell>
              {err ? <p className="mt-1 text-xs text-rose-600">{err}</p> : null}
            </div>
          ))}
        </div>
      ) : null}

      {shape === 'cylindrical' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bb-diameter">
              Diameter ({LENGTH_UNIT_LABELS[input.lengthUnit]})
            </label>
            <FieldShell error={errors.diameter}>
              <input
                id="bb-diameter"
                className={inputClass}
                inputMode="decimal"
                value={input.diameter}
                onChange={(e) => set({ diameter: e.target.value })}
              />
            </FieldShell>
            {errors.diameter ? (
              <p className="mt-1 text-xs text-rose-600">{errors.diameter}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bb-cheight">
              Height ({LENGTH_UNIT_LABELS[input.lengthUnit]})
            </label>
            <FieldShell error={errors.height}>
              <input
                id="bb-cheight"
                className={inputClass}
                inputMode="decimal"
                value={input.height}
                onChange={(e) => set({ height: e.target.value })}
              />
            </FieldShell>
            {errors.height ? (
              <p className="mt-1 text-xs text-rose-600">{errors.height}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      {shape === 'spherical' ? (
        <div>
          <label className={labelClass} htmlFor="bb-sd">
            Diameter ({LENGTH_UNIT_LABELS[input.lengthUnit]})
          </label>
          <FieldShell error={errors.diameter}>
            <input
              id="bb-sd"
              className={inputClass}
              inputMode="decimal"
              value={input.diameter}
              onChange={(e) => set({ diameter: e.target.value })}
            />
          </FieldShell>
          {errors.diameter ? (
            <p className="mt-1 text-xs text-rose-600">{errors.diameter}</p>
          ) : null}
        </div>
      ) : null}

      {shape === 'custom' ? (
        <div>
          <label className={labelClass} htmlFor="bb-custom-v">
            Effective volume (liters)
            <InfoTooltip content="Use manufacturer capacity or a measured usable volume when the bag is not a simple box." />
          </label>
          <FieldShell error={errors.customVolumeLiters}>
            <input
              id="bb-custom-v"
              className={inputClass}
              inputMode="decimal"
              value={input.customVolumeLiters}
              onChange={(e) => set({ customVolumeLiters: e.target.value })}
            />
          </FieldShell>
          {errors.customVolumeLiters ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.customVolumeLiters}
            </p>
          ) : null}
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="bb-material">
          Filling type
        </label>
        <select
          id="bb-material"
          className={selectClass}
          value={input.fillingMaterial}
          onChange={(e) => setMaterial(e.target.value as FillingMaterial)}
        >
          {(Object.keys(MATERIAL_LABELS) as FillingMaterial[]).map((m) => (
            <option key={m} value={m}>
              {MATERIAL_LABELS[m]}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">
          Default densities are illustrative examples — enter your supplier’s
          bulk density when known.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="bb-density">
            Material density
          </label>
          <FieldShell error={errors.density}>
            <input
              id="bb-density"
              className={inputClass}
              inputMode="decimal"
              value={input.density}
              onChange={(e) => set({ density: e.target.value })}
            />
          </FieldShell>
          {errors.density ? (
            <p className="mt-1 text-xs text-rose-600">{errors.density}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="bb-dunit">
            Density unit
          </label>
          <select
            id="bb-dunit"
            className={selectClass}
            value={input.densityUnit}
            onChange={(e) => switchDensityUnit(e.target.value as DensityUnit)}
          >
            {DENSITY_UNITS.map((u) => (
              <option key={u} value={u}>
                {DENSITY_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="bb-target">
            {input.mode === 'refill' ? 'Target fill %' : 'Filling %'}
          </label>
          <FieldShell error={errors.targetFillPercent}>
            <input
              id="bb-target"
              className={inputClass}
              inputMode="decimal"
              value={input.targetFillPercent}
              onChange={(e) => set({ targetFillPercent: e.target.value })}
            />
          </FieldShell>
          {errors.targetFillPercent ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.targetFillPercent}
            </p>
          ) : null}
        </div>
        {input.mode === 'refill' ? (
          <div>
            <label className={labelClass} htmlFor="bb-current">
              Current fill % (estimate)
            </label>
            <FieldShell error={errors.currentFillPercent}>
              <input
                id="bb-current"
                className={inputClass}
                inputMode="decimal"
                value={input.currentFillPercent}
                onChange={(e) => set({ currentFillPercent: e.target.value })}
              />
            </FieldShell>
            {errors.currentFillPercent ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.currentFillPercent}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="bb-pack">
            Weight per filler bag
          </label>
          <FieldShell error={errors.packageWeight}>
            <input
              id="bb-pack"
              className={inputClass}
              inputMode="decimal"
              value={input.packageWeight}
              onChange={(e) => set({ packageWeight: e.target.value })}
            />
          </FieldShell>
          {errors.packageWeight ? (
            <p className="mt-1 text-xs text-rose-600">{errors.packageWeight}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="bb-munit">
            Package mass unit
          </label>
          <select
            id="bb-munit"
            className={selectClass}
            value={input.packageMassUnit}
            onChange={(e) => switchMassUnit(e.target.value as MassUnit)}
          >
            {MASS_UNITS.map((u) => (
              <option key={u} value={u}>
                {MASS_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <label className="inline-flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.showCost}
          onChange={(e) => set({ showCost: e.target.checked })}
          className="accent-primary"
        />
        Estimate package purchase cost
      </label>
      {input.showCost ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bb-price">
              Price per package
            </label>
            <FieldShell error={errors.packagePrice}>
              <input
                id="bb-price"
                className={inputClass}
                inputMode="decimal"
                value={input.packagePrice}
                onChange={(e) => set({ packagePrice: e.target.value })}
              />
            </FieldShell>
            {errors.packagePrice ? (
              <p className="mt-1 text-xs text-rose-600">{errors.packagePrice}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bb-currency">
              Currency
              <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
            </label>
            <CurrencySelect
              id="bb-currency"
              value={input.currency}
              onChange={(currency: SupportedCurrency) => set({ currency })}
              aria-label="Display currency"
            />
          </div>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
