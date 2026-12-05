'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import {
  convertEfficiency,
  convertFuelVolume,
  fmt,
} from './calculation';
import type {
  DistanceUnit,
  EfficiencyUnit,
  FuelDistanceFieldErrors,
  FuelDistanceInput,
  FuelDistanceResult,
  FuelPriceUnit,
  FuelVolumeUnit,
} from './types';
import {
  DISCLAIMER,
  DISTANCE_LABELS,
  EFFICIENCY_LABELS,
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
  input: FuelDistanceInput;
  errors: FuelDistanceFieldErrors;
  result: FuelDistanceResult | null;
  onChange: (next: FuelDistanceInput) => void;
}

export function FuelDistanceForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<FuelDistanceInput>) =>
    onChange({ ...input, ...patch });

  const changeEfficiencyUnit = (unit: EfficiencyUnit) => {
    const n = Number(input.efficiency);
    if (Number.isFinite(n) && n > 0 && input.efficiency.trim() !== '') {
      const next = convertEfficiency(n, input.efficiencyUnit, unit);
      set({
        efficiency: next != null ? fmt(next, 4) : input.efficiency,
        efficiencyUnit: unit,
      });
    } else {
      set({ efficiencyUnit: unit });
    }
  };

  const changeQuantityUnit = (unit: FuelVolumeUnit) => {
    const n = Number(input.quantity);
    if (Number.isFinite(n) && input.quantity.trim() !== '') {
      set({
        quantity: fmt(convertFuelVolume(n, input.quantityUnit, unit), 4),
        quantityUnit: unit,
      });
    } else {
      set({ quantityUnit: unit });
    }
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Distance = fuel quantity × fuel efficiency (after unit normalization).
        US and Imperial gallons are not the same. Currency changes the symbol
        only — no live FX.
      </p>

      <div>
        <label className={labelClass} htmlFor="fd-eff">
          Fuel efficiency
        </label>
        <FieldShell error={errors.efficiency}>
          <input
            id="fd-eff"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.efficiency}
            onChange={(e) => set({ efficiency: e.target.value })}
            aria-invalid={Boolean(errors.efficiency)}
          />
          <select
            className={selectClass}
            aria-label="Fuel efficiency unit"
            value={input.efficiencyUnit}
            onChange={(e) =>
              changeEfficiencyUnit(e.target.value as EfficiencyUnit)
            }
          >
            {(Object.keys(EFFICIENCY_LABELS) as EfficiencyUnit[]).map((u) => (
              <option key={u} value={u}>
                {EFFICIENCY_LABELS[u]}
              </option>
            ))}
          </select>
        </FieldShell>
        <FieldError message={errors.efficiency} />
      </div>

      <div>
        <label className={labelClass} htmlFor="fd-qty">
          Fuel quantity
        </label>
        <FieldShell error={errors.quantity}>
          <input
            id="fd-qty"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
            aria-invalid={Boolean(errors.quantity)}
          />
          <select
            className={selectClass}
            aria-label="Fuel quantity unit"
            value={input.quantityUnit}
            onChange={(e) =>
              changeQuantityUnit(e.target.value as FuelVolumeUnit)
            }
          >
            {(Object.keys(VOLUME_LABELS) as FuelVolumeUnit[]).map((u) => (
              <option key={u} value={u}>
                {VOLUME_LABELS[u]}
              </option>
            ))}
          </select>
        </FieldShell>
        <FieldError message={errors.quantity} />
      </div>

      <div>
        <label className={labelClass} htmlFor="fd-dist">
          Distance
        </label>
        <FieldShell>
          <input
            id="fd-dist"
            type="text"
            className={outputClass}
            value={result ? fmt(result.displayDistance, 3) : ''}
            placeholder="—"
            readOnly
            tabIndex={0}
            aria-live="polite"
          />
          <select
            className={selectClass}
            aria-label="Distance unit"
            value={input.distanceUnit}
            onChange={(e) =>
              set({ distanceUnit: e.target.value as DistanceUnit })
            }
          >
            {(Object.keys(DISTANCE_LABELS) as DistanceUnit[]).map((u) => (
              <option key={u} value={u}>
                {DISTANCE_LABELS[u]}
              </option>
            ))}
          </select>
        </FieldShell>
        {result ? (
          <p className="mt-1.5 text-xs text-muted-foreground">
            {fmt(result.distanceKm, 3)} km · {fmt(result.distanceMi, 3)} mi
          </p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-white shadow-sm">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-semibold text-accent"
          aria-expanded={input.tripOpen}
          onClick={() => set({ tripOpen: !input.tripOpen })}
        >
          <span>Trip cost calculation</span>
          <span className="text-muted-foreground" aria-hidden>
            {input.tripOpen ? '−' : '+'}
          </span>
        </button>
        {input.tripOpen ? (
          <div className="space-y-3 border-t border-border px-4 py-3">
            <div>
              <label className={labelClass} htmlFor="fd-price">
                Fuel price
              </label>
              <FieldShell error={errors.fuelPrice}>
                <input
                  id="fd-price"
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
              <label className={labelClass} htmlFor="fd-currency">
                Currency
              </label>
              <CurrencySelect
                id="fd-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) =>
                  set({ currency })
                }
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Denomination only — no live exchange rates.
              </p>
            </div>
            {result?.tripCost != null ? (
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>
                  Efficiency:{' '}
                  <strong className="text-accent">
                    {fmt(result.kmPerLiter, 3)} km/L
                  </strong>
                </li>
                <li>
                  Fuel:{' '}
                  <strong className="text-accent">
                    {fmt(result.liters, 3)} L
                  </strong>
                </li>
                <li>
                  Distance:{' '}
                  <strong className="text-accent">
                    {fmt(result.displayDistance, 3)}{' '}
                    {DISTANCE_LABELS[input.distanceUnit]}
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
                Enter efficiency, quantity, and a fuel price to estimate trip
                cost.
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
