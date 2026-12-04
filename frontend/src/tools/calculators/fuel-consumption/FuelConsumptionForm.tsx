'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { formatCurrencyValue } from '@/tools/shared/currency';
import {
  convertDistance,
  convertEconomy,
  convertFuelVolume,
  fmt,
} from './calculation';
import type {
  ConsumptionUnit,
  DistanceUnit,
  EconomyUnit,
  FuelConsumptionFieldErrors,
  FuelConsumptionInput,
  FuelConsumptionResult,
  FuelPriceUnit,
  FuelVolumeUnit,
  LastEdited,
} from './types';
import {
  CONSUMPTION_LABELS,
  DISCLAIMER,
  DISTANCE_LABELS,
  ECONOMY_LABELS,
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
  input: FuelConsumptionInput;
  errors: FuelConsumptionFieldErrors;
  result: FuelConsumptionResult | null;
  onChange: (next: FuelConsumptionInput) => void;
}

export function FuelConsumptionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<FuelConsumptionInput>) =>
    onChange({ ...input, ...patch });

  const editValue = (field: LastEdited, value: string) => {
    set({ [field]: value, lastEdited: field } as Partial<FuelConsumptionInput>);
  };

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

  const changeEconomyUnit = (unit: EconomyUnit) => {
    const n = Number(input.fuelEconomy);
    if (Number.isFinite(n) && n > 0 && input.fuelEconomy.trim() !== '') {
      const next = convertEconomy(n, input.fuelEconomyUnit, unit);
      set({
        fuelEconomy: next != null ? fmt(next, 4) : input.fuelEconomy,
        fuelEconomyUnit: unit,
      });
    } else {
      set({ fuelEconomyUnit: unit });
    }
  };

  const changeConsumptionUnit = (unit: ConsumptionUnit) => {
    const n = Number(input.fuelConsumption);
    if (Number.isFinite(n) && n > 0 && input.fuelConsumption.trim() !== '') {
      const next = convertEconomy(n, input.fuelConsumptionUnit, unit);
      set({
        fuelConsumption: next != null ? fmt(next, 4) : input.fuelConsumption,
        fuelConsumptionUnit: unit,
      });
    } else {
      set({ fuelConsumptionUnit: unit });
    }
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter distance and fuel used to get L/100 km and km/L, or enter economy /
        consumption directly. US and Imperial gallons are not the same. Currency
        changes the symbol only — no live FX.
      </p>

      <div>
        <label className={labelClass} htmlFor="fc-distance">
          Distance traveled
        </label>
        <FieldShell error={errors.distance}>
          <input
            id="fc-distance"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.distance}
            onChange={(e) => editValue('distance', e.target.value)}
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
        <label className={labelClass} htmlFor="fc-fuel">
          Fuel used
        </label>
        <FieldShell error={errors.fuelUsed}>
          <input
            id="fc-fuel"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.fuelUsed}
            onChange={(e) => editValue('fuelUsed', e.target.value)}
            aria-invalid={Boolean(errors.fuelUsed)}
          />
          <select
            className={selectClass}
            aria-label="Fuel unit"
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
        <label className={labelClass} htmlFor="fc-economy">
          Fuel economy
        </label>
        <FieldShell error={errors.fuelEconomy}>
          <input
            id="fc-economy"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.fuelEconomy}
            onChange={(e) => editValue('fuelEconomy', e.target.value)}
            aria-invalid={Boolean(errors.fuelEconomy)}
          />
          <select
            className={selectClass}
            aria-label="Fuel economy unit"
            value={input.fuelEconomyUnit}
            onChange={(e) =>
              changeEconomyUnit(e.target.value as EconomyUnit)
            }
          >
            {(Object.keys(ECONOMY_LABELS) as EconomyUnit[]).map((u) => (
              <option key={u} value={u}>
                {ECONOMY_LABELS[u]}
              </option>
            ))}
          </select>
        </FieldShell>
        <FieldError message={errors.fuelEconomy} />
      </div>

      <div>
        <label className={labelClass} htmlFor="fc-consumption">
          Fuel consumption
        </label>
        <FieldShell error={errors.fuelConsumption}>
          <input
            id="fc-consumption"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.fuelConsumption}
            onChange={(e) => editValue('fuelConsumption', e.target.value)}
            aria-invalid={Boolean(errors.fuelConsumption)}
          />
          <select
            className={selectClass}
            aria-label="Fuel consumption unit"
            value={input.fuelConsumptionUnit}
            onChange={(e) =>
              changeConsumptionUnit(e.target.value as ConsumptionUnit)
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
        <FieldError message={errors.fuelConsumption} />
      </div>

      {result ? (
        <div
          className="rounded-xl border border-border bg-muted/10 px-3 py-3 text-sm text-muted-foreground"
          aria-live="polite"
        >
          <p className="font-medium text-accent">
            {fmt(result.litersPer100Km, 3)} L/100 km · {fmt(result.kmPerLiter, 3)}{' '}
            km/L · {fmt(result.usMpg, 2)} US mpg · {fmt(result.impMpg, 2)} Imp
            mpg
          </p>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white shadow-sm">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-semibold text-accent"
          aria-expanded={input.tripOpen}
          onClick={() => set({ tripOpen: !input.tripOpen })}
        >
          <span>Trip cost</span>
          <span className="text-muted-foreground" aria-hidden>
            {input.tripOpen ? '−' : '+'}
          </span>
        </button>
        {input.tripOpen ? (
          <div className="space-y-3 border-t border-border px-4 py-3">
            <div>
              <label className={labelClass} htmlFor="fc-price">
                Fuel price
              </label>
              <FieldShell error={errors.fuelPrice}>
                <input
                  id="fc-price"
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
              <label className={labelClass} htmlFor="fc-currency">
                Currency
              </label>
              <CurrencySelect
                id="fc-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) =>
                  set({ currency })
                }
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Denomination only — no live exchange rates.
              </p>
            </div>
            {result?.tripCost != null && result.tripFuelLiters != null ? (
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>
                  Distance:{' '}
                  <strong className="text-accent">
                    {fmt(result.distanceKm, 2)} km
                  </strong>
                </li>
                <li>
                  Consumption:{' '}
                  <strong className="text-accent">
                    {fmt(result.litersPer100Km, 3)} L/100 km
                  </strong>
                </li>
                <li>
                  Fuel required:{' '}
                  <strong className="text-accent">
                    {fmt(result.tripFuelLiters, 3)} L
                  </strong>
                </li>
                <li>
                  Estimated trip cost:{' '}
                  <strong className="text-accent">
                    {formatCurrencyValue(result.tripCost, input.currency)}
                  </strong>
                </li>
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                Enter distance (or fuel + rate) and a fuel price to estimate
                trip cost.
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
