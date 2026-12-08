'use client';

import Link from 'next/link';
import { applyTabChange, formatMileage } from './calculation';
import {
  DISTANCE_UNIT_LABEL,
  DISTANCE_UNIT_SHORT,
  FUEL_UNIT_LABEL,
  FUEL_UNIT_SHORT,
  PRICE_UNIT_LABEL,
  TAB_LABEL,
  type DistanceUnit,
  type FuelUnit,
  type GasMileageFieldErrors,
  type GasMileageInput,
  type GasMileageResult,
  type UnitTab,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const bannerClass =
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-accent';
const btnPrimary =
  'inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:opacity-95';
const btnSecondary =
  'inline-flex h-11 items-center justify-center rounded-lg border border-border bg-white px-4 text-sm font-medium text-accent hover:bg-muted/40';
const unitBadge =
  'flex h-11 shrink-0 items-center border-l border-border px-3 text-xs text-muted-foreground';

interface Props {
  input: GasMileageInput;
  errors: GasMileageFieldErrors;
  result: GasMileageResult | null;
  onChange: (next: GasMileageInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

export function GasMileageForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<GasMileageInput>) =>
    onChange({ ...input, ...patch });

  const lockedUnits = input.tab === 'us' || input.tab === 'metric';

  return (
    <div className="space-y-4">
      <div className={bannerClass} role="note">
        Modify the values and click the Calculate button to use.
      </div>

      <div
        className="flex flex-wrap gap-1 rounded-xl border border-border bg-muted/20 p-1"
        role="tablist"
        aria-label="Unit system"
      >
        {(Object.keys(TAB_LABEL) as UnitTab[]).map((tab) => {
          const active = input.tab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              className={`min-h-10 flex-1 rounded-lg px-3 text-xs font-medium sm:text-sm ${
                active
                  ? 'bg-accent text-white shadow-sm'
                  : 'text-accent hover:bg-white'
              }`}
              onClick={() => onChange(applyTabChange(input, tab))}
            >
              {TAB_LABEL[tab]}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="gm-current">
                Current Odometer Reading
              </label>
              <div className={shellClass}>
                <input
                  id="gm-current"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.currentOdometer}
                  onChange={(e) => set({ currentOdometer: e.target.value })}
                  autoComplete="off"
                />
                {lockedUnits ? (
                  <span className={unitBadge}>
                    {DISTANCE_UNIT_LABEL[input.distanceUnit]}
                  </span>
                ) : (
                  <select
                    className="h-11 max-w-[9rem] shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                    aria-label="Distance unit"
                    value={input.distanceUnit}
                    onChange={(e) =>
                      set({ distanceUnit: e.target.value as DistanceUnit })
                    }
                  >
                    {(Object.keys(DISTANCE_UNIT_LABEL) as DistanceUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {DISTANCE_UNIT_LABEL[u]}
                        </option>
                      ),
                    )}
                  </select>
                )}
              </div>
              {errors.currentOdometer ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.currentOdometer}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="gm-previous">
                Previous Odometer Reading
              </label>
              <div className={shellClass}>
                <input
                  id="gm-previous"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.previousOdometer}
                  onChange={(e) => set({ previousOdometer: e.target.value })}
                  autoComplete="off"
                />
                <span className={unitBadge}>
                  {DISTANCE_UNIT_SHORT[input.distanceUnit]}
                </span>
              </div>
              {errors.previousOdometer ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.previousOdometer}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="gm-fuel">
                Gas Added to the Tank
              </label>
              <div className={shellClass}>
                <input
                  id="gm-fuel"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.fuelAdded}
                  onChange={(e) => set({ fuelAdded: e.target.value })}
                  autoComplete="off"
                />
                {lockedUnits ? (
                  <span className={unitBadge}>
                    {FUEL_UNIT_LABEL[input.fuelUnit]}
                  </span>
                ) : (
                  <select
                    className="h-11 max-w-[10rem] shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                    aria-label="Fuel unit"
                    value={input.fuelUnit}
                    onChange={(e) =>
                      set({ fuelUnit: e.target.value as FuelUnit })
                    }
                  >
                    {(Object.keys(FUEL_UNIT_LABEL) as FuelUnit[]).map((u) => (
                      <option key={u} value={u}>
                        {FUEL_UNIT_LABEL[u]}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              {errors.fuelAdded ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.fuelAdded}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="gm-price">
                Gas Price (Optional)
              </label>
              <div className={shellClass}>
                <span className="pl-3 text-sm text-muted-foreground">$</span>
                <input
                  id="gm-price"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.fuelPrice}
                  onChange={(e) => set({ fuelPrice: e.target.value })}
                  autoComplete="off"
                  placeholder="optional"
                />
                <span className={unitBadge}>
                  {PRICE_UNIT_LABEL[input.fuelUnit]}
                </span>
              </div>
              {errors.fuelPrice ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.fuelPrice}
                </p>
              ) : null}
            </div>

            {errors.form ? (
              <p className="text-xs text-destructive" role="alert">
                {errors.form}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2 pt-1">
              <button type="button" className={btnPrimary} onClick={onCalculate}>
                Calculate
              </button>
              <button type="button" className={btnSecondary} onClick={onClear}>
                Clear
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className={sectionClass}>
            <p className="text-[13px] font-medium text-accent">Related</p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <Link
                  href="/tools/mileage-calculator"
                  className="font-medium text-accent underline-offset-2 hover:underline"
                >
                  Mileage Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/fuel-cost-calculator"
                  className="font-medium text-accent underline-offset-2 hover:underline"
                >
                  Fuel Cost Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/mpg-calculator"
                  className="font-medium text-accent underline-offset-2 hover:underline"
                >
                  MPG Calculator
                </Link>
              </li>
            </ul>
          </div>

          {result ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-3 sm:px-4">
              <p className="text-[13px] font-semibold text-accent">
                {result.primaryLabel}
              </p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
                {formatMileage(result.primaryValue)} {result.primaryUnit}
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">Distance</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    {formatMileage(result.distance)}{' '}
                    {DISTANCE_UNIT_SHORT[result.distanceUnit]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Fuel added</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    {formatMileage(result.fuelAdded)}{' '}
                    {FUEL_UNIT_SHORT[result.fuelUnit]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">US MPG</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    {formatMileage(result.usMpg)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">L/100km</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    {formatMileage(result.litersPer100Km)}
                  </dd>
                </div>
                {result.fuelCost != null ? (
                  <>
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        Fuel cost
                      </dt>
                      <dd className="font-semibold tabular-nums text-accent">
                        ${formatMileage(result.fuelCost)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        Cost / {result.costDistanceUnit}
                      </dt>
                      <dd className="font-semibold tabular-nums text-accent">
                        $
                        {formatMileage(result.costPerDistance ?? 0)}
                      </dd>
                    </div>
                  </>
                ) : null}
              </dl>
              <p className="mt-2 text-xs text-muted-foreground">
                Formula: {result.formulaUsed}
              </p>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-white px-3 py-2 font-mono text-[11px] text-accent">
                {result.breakdown}
              </pre>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              Enter odometer readings and fuel added, then Calculate.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
