'use client';

import * as React from 'react';
import type {
  TurbineType,
  WindTurbineFieldErrors,
  WindTurbineInput,
  WindTurbineResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: WindTurbineInput;
  errors: WindTurbineFieldErrors;
  result: WindTurbineResult | null;
  onChange: (input: WindTurbineInput) => void;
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

export function WindTurbineForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<WindTurbineInput>) =>
    onChange({ ...input, ...patch });
  const [showAdv, setShowAdv] = React.useState(false);

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Power output before losses
        </p>
        <fieldset>
          <legend className={labelClass}>Turbine type</legend>
          <div className="flex flex-col gap-2 text-sm text-accent">
            {(
              [
                ['hawt', 'Horizontal Axis Wind Turbine (HAWT)'],
                ['vawt', 'Vertical Axis Wind Turbine (VAWT)'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="wt-type"
                  checked={input.turbineType === id}
                  onChange={() => set({ turbineType: id as TurbineType })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        {input.turbineType === 'hawt' ? (
          <Num
            id="wt-blade"
            label="Blade length"
            value={input.bladeLengthM}
            unit="m"
            error={errors.bladeLengthM}
            onChange={(bladeLengthM) => set({ bladeLengthM })}
          />
        ) : (
          <>
            <Num
              id="wt-d"
              label="Rotor diameter"
              value={input.vawtDiameterM}
              unit="m"
              error={errors.vawtDiameterM}
              onChange={(vawtDiameterM) => set({ vawtDiameterM })}
            />
            <Num
              id="wt-h"
              label="Rotor height"
              value={input.vawtHeightM}
              unit="m"
              error={errors.vawtHeightM}
              onChange={(vawtHeightM) => set({ vawtHeightM })}
            />
          </>
        )}
        <Read
          label="Sweep area"
          value={result ? String(result.sweepAreaM2) : '—'}
          unit="m²"
        />
        <Num
          id="wt-ws"
          label="Wind speed"
          value={input.windSpeedMs}
          unit="m/s"
          error={errors.windSpeedMs}
          onChange={(windSpeedMs) => set({ windSpeedMs })}
        />
        <Read
          label="Available wind power"
          value={result ? String(result.availableWindPowerKw) : '—'}
          unit="kW"
        />
        <Num
          id="wt-eff"
          label="Turbine efficiency"
          value={input.turbineEfficiencyPct}
          unit="%"
          error={errors.turbineEfficiencyPct}
          onChange={(turbineEfficiencyPct) => set({ turbineEfficiencyPct })}
        />
        <Num
          id="wt-wake"
          label="Wake losses"
          value={input.wakeLossesPct}
          unit="%"
          error={errors.wakeLossesPct}
          onChange={(wakeLossesPct) => set({ wakeLossesPct })}
        />
        <Read
          label="Output power before losses"
          value={result ? String(result.powerBeforeLossesKw) : '—'}
          unit="kW"
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Losses</p>
        <Num
          id="wt-mech"
          label="Mechanical losses"
          value={input.mechanicalLossesPct}
          unit="%"
          error={errors.mechanicalLossesPct}
          onChange={(mechanicalLossesPct) => set({ mechanicalLossesPct })}
        />
        <Num
          id="wt-elet"
          label="Electrical losses on turbine"
          value={input.electricalTurbineLossesPct}
          unit="%"
          error={errors.electricalTurbineLossesPct}
          onChange={(electricalTurbineLossesPct) =>
            set({ electricalTurbineLossesPct })
          }
        />
        <Num
          id="wt-elex"
          label="Electrical losses (transmission)"
          value={input.electricalTransmissionLossesPct}
          unit="%"
          error={errors.electricalTransmissionLossesPct}
          onChange={(electricalTransmissionLossesPct) =>
            set({ electricalTransmissionLossesPct })
          }
        />
        <Num
          id="wt-out"
          label="Time out of order"
          value={input.timeOutOfOrderPct}
          unit="%"
          error={errors.timeOutOfOrderPct}
          onChange={(timeOutOfOrderPct) => set({ timeOutOfOrderPct })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Expected output power
        </p>
        <Read
          label="Real efficiency"
          value={result ? String(result.realEfficiencyPct) : '—'}
          unit="%"
        />
        <Read
          label="Output power with losses"
          value={result ? String(result.powerWithLossesKw) : '—'}
          unit="kW"
        />
        <Num
          id="wt-price"
          label="Electricity tariff"
          value={input.pricePerKwhPkr}
          unit="PKR/kWh"
          error={errors.pricePerKwhPkr}
          onChange={(pricePerKwhPkr) => set({ pricePerKwhPkr })}
        />
        <Read
          label="Revenue"
          value={
            result?.revenuePkrPerHour != null
              ? String(result.revenuePkrPerHour)
              : '—'
          }
          unit="PKR/hr"
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Torque</p>
        <Num
          id="wt-tsr"
          label="TSR"
          value={input.tipSpeedRatio}
          unit=""
          error={errors.tipSpeedRatio}
          onChange={(tipSpeedRatio) => set({ tipSpeedRatio })}
        />
        <Read
          label="Revolutions per minute"
          value={result ? String(result.rpm) : '—'}
          unit="rpm"
        />
        <Read
          label="Torque"
          value={result ? String(result.torqueNm) : '—'}
          unit="N·m"
        />
        <button
          type="button"
          className="text-xs font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => setShowAdv((v) => !v)}
        >
          {showAdv ? 'Hide' : 'Show'} advanced settings
        </button>
        {showAdv ? (
          <Num
            id="wt-rho"
            label="Air density"
            value={input.airDensity}
            unit="kg/m³"
            error={errors.airDensity}
            onChange={(airDensity) => set({ airDensity })}
          />
        ) : null}
      </div>

      {result ? (
        <p className="text-sm text-accent">{result.interpretation}</p>
      ) : null}
      <p className="text-xs text-muted-foreground">
        {result?.disclaimer ??
          'Idealized wind-power model — site conditions vary.'}
      </p>
    </div>
  );
}
