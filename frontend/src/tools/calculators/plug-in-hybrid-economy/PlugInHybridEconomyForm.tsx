'use client';

import { PHEV_CARS } from './presets';
import {
  fieldsFromCar,
  type PlugInHybridEconomyFieldErrors,
  type PlugInHybridEconomyInput,
  type PlugInHybridEconomyResult,
} from './types';
import type { PhevCarId } from './presets';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: PlugInHybridEconomyInput;
  errors: PlugInHybridEconomyFieldErrors;
  result: PlugInHybridEconomyResult | null;
  onChange: (input: PlugInHybridEconomyInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function Read({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

function money(n: number | undefined): string {
  if (n == null) return '—';
  return n.toLocaleString('en-PK', { maximumFractionDigits: 2 });
}

export function PlugInHybridEconomyForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PlugInHybridEconomyInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Car model</p>
        <div>
          <label className={labelClass} htmlFor="phev-car">
            Model
          </label>
          <select
            id="phev-car"
            className={selectClass}
            value={input.carId}
            onChange={(e) => {
              const carId = e.target.value as PhevCarId;
              onChange({
                ...input,
                carId,
                ...fieldsFromCar(carId),
              });
            }}
          >
            {PHEV_CARS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <Num
          id="phev-range"
          label="Range (on battery)"
          value={input.rangeKm}
          unit="km"
          error={errors.rangeKm}
          onChange={(rangeKm) => set({ rangeKm })}
        />
        <Num
          id="phev-kwh"
          label="Consumption rate"
          value={input.kwhPer100Mi}
          unit="kWh/100 mi"
          error={errors.kwhPer100Mi}
          onChange={(kwhPer100Mi) => set({ kwhPer100Mi })}
        />
        <Num
          id="phev-l100"
          label="MPG (gas only)"
          value={input.l100GasOnly}
          unit="L/100 km"
          error={errors.l100GasOnly}
          onChange={(l100GasOnly) => set({ l100GasOnly })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Trips shorter than battery range
        </p>
        <Num
          id="phev-short-d"
          label="Average distance traveled"
          value={input.shortTripKm}
          unit="km"
          error={errors.shortTripKm}
          onChange={(shortTripKm) => set({ shortTripKm })}
        />
        <Num
          id="phev-short-n"
          label="Trips per month"
          value={input.shortTripsPerMonth}
          unit="trips"
          error={errors.shortTripsPerMonth}
          onChange={(shortTripsPerMonth) => set({ shortTripsPerMonth })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Trips longer than battery range
        </p>
        <Num
          id="phev-long-d"
          label="Average distance traveled"
          value={input.longTripKm}
          unit="km"
          error={errors.longTripKm}
          onChange={(longTripKm) => set({ longTripKm })}
        />
        <Num
          id="phev-long-n"
          label="Trips per month"
          value={input.longTripsPerMonth}
          unit="trips"
          error={errors.longTripsPerMonth}
          onChange={(longTripsPerMonth) => set({ longTripsPerMonth })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Real-life MPG</p>
        <Read
          label="Distance on battery"
          value={result ? String(result.batteryKmPerMonth) : '—'}
          unit="km/month"
        />
        <Read
          label="Distance on gas"
          value={result ? String(result.gasKmPerMonth) : '—'}
          unit="km/month"
        />
        <Read
          label="Your MPG"
          value={result ? String(result.yourL100) : '—'}
          unit="L/100 km"
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Monthly expenses</p>
        <Num
          id="phev-gas-p"
          label="Gas price"
          value={input.gasPricePkrPerL}
          unit="PKR/L"
          error={errors.gasPricePkrPerL}
          onChange={(gasPricePkrPerL) => set({ gasPricePkrPerL })}
        />
        <Num
          id="phev-elec-p"
          label="Electricity price"
          value={input.electricityPkrPerKwh}
          unit="PKR/kWh"
          error={errors.electricityPkrPerKwh}
          onChange={(electricityPkrPerKwh) => set({ electricityPkrPerKwh })}
        />
        <Read
          label="Total energy costs"
          value={money(result?.phevMonthlyCostPkr)}
          unit="PKR/month"
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Comparison with a regular car
        </p>
        <Num
          id="phev-reg"
          label="MPG of a regular car"
          value={input.regularL100}
          unit="L/100 km"
          error={errors.regularL100}
          onChange={(regularL100) => set({ regularL100 })}
        />
        <Read
          label="Expenses (gas)"
          value={money(result?.regularMonthlyCostPkr)}
          unit="PKR/month"
        />
        <Read
          label="PHEV savings"
          value={money(result?.monthlySavingsPkr)}
          unit="PKR/month"
        />
      </div>

      <div className={sectionClass}>
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showPayback}
            onChange={(e) => set({ showPayback: e.target.checked })}
          />
          Investment pays off after…
        </label>
        {input.showPayback ? (
          <>
            <Num
              id="phev-cost"
              label="PHEV car cost"
              value={input.phevCostPkr}
              unit="PKR"
              error={errors.phevCostPkr}
              onChange={(phevCostPkr) => set({ phevCostPkr })}
            />
            <Num
              id="phev-reg-cost"
              label="Regular car cost"
              value={input.regularCostPkr}
              unit="PKR"
              error={errors.regularCostPkr}
              onChange={(regularCostPkr) => set({ regularCostPkr })}
            />
            <Num
              id="phev-charge"
              label="Charging station"
              value={input.chargingStationPkr}
              unit="PKR"
              error={errors.chargingStationPkr}
              onChange={(chargingStationPkr) => set({ chargingStationPkr })}
            />
            <Num
              id="phev-inc"
              label="Government incentives"
              value={input.incentivesPkr}
              unit="PKR"
              error={errors.incentivesPkr}
              onChange={(incentivesPkr) => set({ incentivesPkr })}
            />
            <Read
              label="Investment pays off after"
              value={
                result?.paybackMonths != null
                  ? String(result.paybackMonths)
                  : '—'
              }
              unit="months"
            />
          </>
        ) : null}
      </div>

      <FieldError message={errors.form} />
      {result ? (
        <p className="text-sm text-accent">{result.interpretation}</p>
      ) : null}
      <p className="text-xs text-muted-foreground">
        {result?.disclaimer ??
          'Estimates use Omni’s PHEV trip-split model. Local efficiency and tariffs vary.'}
      </p>
    </div>
  );
}
