'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import {
  convertDistance,
  convertFuelVolume,
  fmt,
} from './calculation';
import type {
  ConsumptionUnit,
  DistanceUnit,
  FuelMileageFieldErrors,
  FuelMileageInput,
  FuelMileageResult,
  FuelPriceUnit,
  FuelVolumeUnit,
  MileageUnit,
} from './types';
import {
  CONSUMPTION_LABELS,
  DISCLAIMER,
  DISTANCE_LABELS,
  MILEAGE_LABELS,
  MODEL_NOTE,
  PRICE_LABELS,
  VOLUME_LABELS,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-r-lg border-l border-border bg-muted/20 px-2 text-xs text-accent outline-none';
const outputClass =
  'h-11 w-full min-w-0 bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent outline-none';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : 'border-border'
      }`}
    >
      {children}
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: FuelMileageInput;
  errors: FuelMileageFieldErrors;
  result: FuelMileageResult | null;
  onChange: (next: FuelMileageInput) => void;
}

export function FuelMileageForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<FuelMileageInput>) =>
    onChange({ ...input, ...patch });

  const changeDistanceUnit = (unit: DistanceUnit) => {
    const n = Number(input.distance);
    if (Number.isFinite(n) && input.distance.trim() !== '') {
      set({
        distance: fmt(convertDistance(n, input.distanceUnit, unit), 4),
        distanceUnit: unit,
      });
    } else {
      set({ distanceUnit: unit });
    }
  };

  const changeFuelUnit = (unit: FuelVolumeUnit) => {
    const n = Number(input.fuelUsed);
    if (Number.isFinite(n) && input.fuelUsed.trim() !== '') {
      set({
        fuelUsed: fmt(convertFuelVolume(n, input.fuelUsedUnit, unit), 4),
        fuelUsedUnit: unit,
      });
    } else {
      set({ fuelUsedUnit: unit });
    }
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Fuel mileage = distance traveled ÷ fuel used (after unit
        normalization). US and Imperial gallons are not the same. Currency
        changes the symbol only — no live FX.
      </p>

      <div>
        <label className={labelClass} htmlFor="fm-dist">
          Distance traveled
        </label>
        <FieldShell error={errors.distance}>
          <input
            id="fm-dist"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.distance}
            onChange={(e) => set({ distance: e.target.value })}
            aria-invalid={Boolean(errors.distance)}
          />
          <select
            className={selectClass}
            aria-label="Distance unit"
            value={input.distanceUnit}
            onChange={(e) =>
              changeDistanceUnit(e.target.value as DistanceUnit)
            }
          >
            {(Object.keys(DISTANCE_LABELS) as DistanceUnit[]).map((u) => (
              <option key={u} value={u}>
                {DISTANCE_LABELS[u]}
              </option>
            ))}
          </select>
        </FieldShell>
        <FieldError message={errors.distance} />
      </div>

      <div>
        <label className={labelClass} htmlFor="fm-fuel">
          Fuel used
        </label>
        <FieldShell error={errors.fuelUsed}>
          <input
            id="fm-fuel"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.fuelUsed}
            onChange={(e) => set({ fuelUsed: e.target.value })}
            aria-invalid={Boolean(errors.fuelUsed)}
          />
          <select
            className={selectClass}
            aria-label="Fuel used unit"
            value={input.fuelUsedUnit}
            onChange={(e) =>
              changeFuelUnit(e.target.value as FuelVolumeUnit)
            }
          >
            {(Object.keys(VOLUME_LABELS) as FuelVolumeUnit[]).map((u) => (
              <option key={u} value={u}>
                {VOLUME_LABELS[u]}
              </option>
            ))}
          </select>
        </FieldShell>
        <FieldError message={errors.fuelUsed} />
      </div>

      <div>
        <label className={labelClass} htmlFor="fm-mileage">
          Fuel mileage
        </label>
        <FieldShell>
          <input
            id="fm-mileage"
            type="text"
            className={outputClass}
            value={result ? fmt(result.displayMileage, 3) : ''}
            placeholder="—"
            readOnly
            tabIndex={0}
            aria-live="polite"
          />
          <select
            className={selectClass}
            aria-label="Fuel mileage unit"
            value={input.mileageUnit}
            onChange={(e) =>
              set({ mileageUnit: e.target.value as MileageUnit })
            }
          >
            {(Object.keys(MILEAGE_LABELS) as MileageUnit[]).map((u) => (
              <option key={u} value={u}>
                {MILEAGE_LABELS[u]}
              </option>
            ))}
          </select>
        </FieldShell>
        {result ? (
          <p className="mt-1.5 text-xs text-muted-foreground">
            {fmt(result.kmPerLiter, 3)} km/L · {fmt(result.litersPer100Km, 3)}{' '}
            L/100 km
          </p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-white shadow-sm">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-semibold text-accent"
          aria-expanded={input.accordionOpen}
          onClick={() => set({ accordionOpen: !input.accordionOpen })}
        >
          <span>Fuel cost and consumption</span>
          <span className="text-muted-foreground" aria-hidden>
            {input.accordionOpen ? '−' : '+'}
          </span>
        </button>
        {input.accordionOpen ? (
          <div className="space-y-3 border-t border-border px-4 py-3">
            <div>
              <label className={labelClass} htmlFor="fm-price">
                Fuel price
              </label>
              <FieldShell error={errors.fuelPrice}>
                <input
                  id="fm-price"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.fuelPrice}
                  onChange={(e) => set({ fuelPrice: e.target.value })}
                />
                <select
                  className={selectClass}
                  aria-label="Fuel price unit"
                  value={input.fuelPriceUnit}
                  onChange={(e) =>
                    set({
                      fuelPriceUnit: e.target.value as FuelPriceUnit,
                    })
                  }
                >
                  {(Object.keys(PRICE_LABELS) as FuelPriceUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {PRICE_LABELS[u]}
                    </option>
                  ))}
                </select>
              </FieldShell>
              <FieldError message={errors.fuelPrice} />
            </div>
            <div>
              <label className={labelClass} htmlFor="fm-currency">
                Currency
              </label>
              <CurrencySelect
                id="fm-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) =>
                  set({ currency })
                }
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Denomination only — no live exchange rates.
              </p>
            </div>
            <div>
              <label className={labelClass} htmlFor="fm-cons">
                Fuel consumption
              </label>
              <FieldShell>
                <input
                  id="fm-cons"
                  type="text"
                  className={outputClass}
                  value={
                    result ? fmt(result.displayConsumption, 3) : ''
                  }
                  placeholder="—"
                  readOnly
                  tabIndex={0}
                  aria-live="polite"
                />
                <select
                  className={selectClass}
                  aria-label="Fuel consumption unit"
                  value={input.consumptionUnit}
                  onChange={(e) =>
                    set({
                      consumptionUnit: e.target.value as ConsumptionUnit,
                    })
                  }
                >
                  {(Object.keys(CONSUMPTION_LABELS) as ConsumptionUnit[]).map(
                    (u) => (
                      <option key={u} value={u}>
                        {CONSUMPTION_LABELS[u]}
                      </option>
                    )
                  )}
                </select>
              </FieldShell>
            </div>
            {result ? (
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>
                  Distance:{' '}
                  <strong className="text-accent">
                    {fmt(result.distanceKm, 3)} km ·{' '}
                    {fmt(result.distanceMi, 3)} mi
                  </strong>
                </li>
                <li>
                  Fuel used:{' '}
                  <strong className="text-accent">
                    {fmt(result.liters, 3)} L
                  </strong>
                </li>
                <li>
                  Fuel mileage:{' '}
                  <strong className="text-accent">
                    {fmt(result.displayMileage, 3)}{' '}
                    {MILEAGE_LABELS[input.mileageUnit]}
                  </strong>
                </li>
                <li>
                  Fuel consumption:{' '}
                  <strong className="text-accent">
                    {fmt(result.displayConsumption, 3)}{' '}
                    {CONSUMPTION_LABELS[input.consumptionUnit]}
                  </strong>
                </li>
                {result.tripCost != null ? (
                  <li>
                    Total fuel cost:{' '}
                    <strong className="text-accent">
                      {formatCurrencyValue(result.tripCost, input.currency)}
                    </strong>
                  </li>
                ) : (
                  <li>Enter a fuel price to estimate total fuel cost.</li>
                )}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                Enter distance and fuel used to see consumption and cost.
              </p>
            )}
          </div>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
