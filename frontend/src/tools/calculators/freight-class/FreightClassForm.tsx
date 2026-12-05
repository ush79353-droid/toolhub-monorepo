'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { convertLength, convertWeight, formatMoney, formatNum } from './calculation';
import {
  CLASS_NOTICE,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  MASS_UNITS,
  type FcFieldErrors,
  type FreightClassInput,
  type FreightClassResult,
  type LengthUnit,
  type MassUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const introClass =
  'rounded-xl border border-border bg-white px-4 py-3 text-sm text-muted-foreground';

interface Props {
  input: FreightClassInput;
  errors: FcFieldErrors;
  result: FreightClassResult | null;
  onChange: (next: FreightClassInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

function DimField({
  id,
  label,
  hint,
  value,
  unit,
  error,
  onValue,
  onUnit,
}: {
  id: string;
  label: string;
  hint: string;
  value: string;
  unit: LengthUnit;
  error?: string;
  onValue: (v: string) => void;
  onUnit: (u: LengthUnit) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="grid grid-cols-[1fr_4.5rem] gap-2">
        <input
          id={id}
          className={inputClass}
          value={value}
          onChange={(e) => onValue(e.target.value)}
          inputMode="decimal"
        />
        <select
          className={selectClass}
          value={unit}
          aria-label={`${label} unit`}
          onChange={(e) => onUnit(e.target.value as LengthUnit)}
        >
          {LENGTH_UNITS.map((u) => (
            <option key={u.value} value={u.value}>
              {u.label}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      <FieldError message={error} />
    </div>
  );
}

export function FreightClassForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<FreightClassInput>) =>
    onChange({ ...input, ...partial });

  const changeLengthUnit = (
    field: 'lengthUnit' | 'widthUnit' | 'heightUnit',
    valueField: 'length' | 'width' | 'height',
    next: LengthUnit
  ) => {
    const prev = input[field];
    if (prev === next) return;
    const n = Number(input[valueField].trim().replace(/,/g, ''));
    if (Number.isFinite(n) && n > 0) {
      const converted = convertLength(n, prev, next);
      patch({
        [field]: next,
        [valueField]: String(Number(converted.toFixed(6))),
      } as Partial<FreightClassInput>);
      return;
    }
    patch({ [field]: next } as Partial<FreightClassInput>);
  };

  const changeMassUnit = (next: MassUnit) => {
    if (input.massUnit === next) return;
    const n = Number(input.mass.trim().replace(/,/g, ''));
    if (Number.isFinite(n) && n > 0) {
      const converted = convertWeight(n, input.massUnit, next);
      patch({
        massUnit: next,
        mass: String(Number(converted.toFixed(6))),
      });
      return;
    }
    patch({ massUnit: next });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={introClass}>{GUIDANCE_NOTE}</div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Pallet specifications
        </h3>
        <div className="mt-3 space-y-3">
          <DimField
            id="fc-l"
            label="Length"
            hint="Pallet or shipment length."
            value={input.length}
            unit={input.lengthUnit}
            error={errors.length}
            onValue={(v) => patch({ length: v })}
            onUnit={(u) => changeLengthUnit('lengthUnit', 'length', u)}
          />
          <DimField
            id="fc-w"
            label="Width"
            hint="Pallet or shipment width."
            value={input.width}
            unit={input.widthUnit}
            error={errors.width}
            onValue={(v) => patch({ width: v })}
            onUnit={(u) => changeLengthUnit('widthUnit', 'width', u)}
          />
          <DimField
            id="fc-h"
            label="Height"
            hint="Pallet or shipment height (including load)."
            value={input.height}
            unit={input.heightUnit}
            error={errors.height}
            onValue={(v) => patch({ height: v })}
            onUnit={(u) => changeLengthUnit('heightUnit', 'height', u)}
          />
          <div>
            <label className={labelClass} htmlFor="fc-mass">
              Mass
            </label>
            <div className="grid grid-cols-[1fr_4.5rem] gap-2">
              <input
                id="fc-mass"
                className={inputClass}
                value={input.mass}
                onChange={(e) => patch({ mass: e.target.value })}
                inputMode="decimal"
              />
              <select
                className={selectClass}
                value={input.massUnit}
                aria-label="Mass unit"
                onChange={(e) => changeMassUnit(e.target.value as MassUnit)}
              >
                {MASS_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Total shipment weight including packaging.
            </p>
            <FieldError message={errors.mass} />
          </div>
        </div>
      </div>

      {result ? (
        <>
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">Freight class</h3>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-accent">
              {result.freightClass}
            </p>
            <p className="text-sm text-muted-foreground">
              Estimated freight class (density-based)
            </p>
            <div className="mt-3">
              <Stat
                label="Density"
                value={`${formatNum(result.densityLbFt3, 2)} lb/ft³`}
              />
              <Stat label="Density band" value={result.densityBandLabel} />
              <Stat
                label="Volume"
                value={`${formatNum(result.volumeFt3, 2)} ft³ (${formatNum(result.volumeM3, 4)} m³)`}
              />
              <Stat
                label="Weight"
                value={`${formatNum(result.weightLb, 1)} lb (${formatNum(result.massKg, 1)} kg)`}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.classExplanation}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">{CLASS_NOTICE}</p>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Total freight cost
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Optional estimate using your rate per 100 lb (CWT). Not a live
              carrier quote.
            </p>
            <div className="mt-3 space-y-3">
              <div>
                <label className={labelClass} htmlFor="fc-rate">
                  Freight rate (per 100 lb)
                </label>
                <input
                  id="fc-rate"
                  className={inputClass}
                  value={input.ratePerCwt}
                  onChange={(e) => patch({ ratePerCwt: e.target.value })}
                  inputMode="decimal"
                  placeholder="e.g. 45"
                />
                <FieldError message={errors.ratePerCwt} />
              </div>
              <div>
                <span className={labelClass}>Currency</span>
                <CurrencySelect
                  id="fc-currency"
                  value={input.currency}
                  onChange={(c: SupportedCurrency) => patch({ currency: c })}
                />
              </div>
              <Stat
                label="Shipment weight"
                value={`${formatNum(result.weightLb, 1)} lb`}
              />
              <Stat
                label="Estimated freight class"
                value={String(result.freightClass)}
              />
              {result.totalFreightCost != null ? (
                <div className="rounded-lg border border-primary/20 bg-primary/5 px-3 py-2">
                  <p className="text-xs text-muted-foreground">
                    Estimated total freight cost
                  </p>
                  <p className="text-xl font-semibold tabular-nums text-accent">
                    {formatMoney(result.totalFreightCost, result.currency)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    (lb ÷ 100) × rate — excludes minimums, fuel, accessorials,
                    insurance.
                  </p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Enter a freight rate per 100 lb to estimate total cost.
                </p>
              )}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
