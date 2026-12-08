'use client';

import { CAR_ENGINES, findEngine } from './engines';
import type {
  CarVsBikeFieldErrors,
  CarVsBikeInput,
  CarVsBikeResult,
  CongestionId,
} from './types';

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
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: CarVsBikeInput;
  errors: CarVsBikeFieldErrors;
  result: CarVsBikeResult | null;
  onChange: (input: CarVsBikeInput) => void;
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
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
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
          autoComplete="off"
        />
        {unit ? (
          <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Readout({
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
        <span className="flex-1">{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function CarVsBikeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<CarVsBikeInput>) =>
    onChange({ ...input, ...patch });

  const setEngine = (engineId: string) => {
    const eng = findEngine(engineId);
    set({
      engineId,
      co2GKm: eng ? String(eng.co2GKm) : input.co2GKm,
      noxGKm: eng ? String(eng.noxGKm) : input.noxGKm,
    });
  };

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">My commute</p>
        <Num
          id="cvb-dist"
          label="Distance to workplace (one-way)"
          value={input.distanceKm}
          unit="km"
          onChange={(distanceKm) => set({ distanceKm })}
        />
        <Num
          id="cvb-days"
          label="I commute"
          value={input.daysPerWeek}
          unit="times/week"
          onChange={(daysPerWeek) => set({ daysPerWeek })}
        />
        <div>
          <label className={labelClass} htmlFor="cvb-cong">
            Congestion level
          </label>
          <select
            id="cvb-cong"
            className={selectClass}
            value={input.congestionId}
            onChange={(e) =>
              set({ congestionId: e.target.value as CongestionId })
            }
          >
            <option value="none">No congestion (40 km/h)</option>
            <option value="slight">Slight (32 km/h)</option>
            <option value="average">Average (24 km/h)</option>
            <option value="rush">Rush hour (14.4 km/h)</option>
            <option value="zombie">Zombie apocalypse (5.5 km/h)</option>
            <option value="custom">Custom average speed</option>
          </select>
        </div>
        {input.congestionId === 'custom' ? (
          <Num
            id="cvb-cspeed"
            label="Custom car speed"
            value={input.customCarSpeedKmh}
            unit="km/h"
            onChange={(customCarSpeedKmh) => set({ customCarSpeedKmh })}
          />
        ) : null}
        <Num
          id="cvb-bike"
          label="Biking speed"
          value={input.bikeSpeedKmh}
          unit="km/h"
          onChange={(bikeSpeedKmh) => set({ bikeSpeedKmh })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">My car</p>
        <div>
          <label className={labelClass} htmlFor="cvb-eng">
            Engine type / production year
          </label>
          <select
            id="cvb-eng"
            className={selectClass}
            value={input.engineId}
            onChange={(e) => setEngine(e.target.value)}
          >
            {CAR_ENGINES.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>
        </div>
        <Num
          id="cvb-co2"
          label="CO₂ emissions"
          value={input.co2GKm}
          unit="g/km"
          onChange={(co2GKm) => set({ co2GKm })}
        />
        <Num
          id="cvb-nox"
          label="NOₓ emissions"
          value={input.noxGKm}
          unit="g/km"
          onChange={(noxGKm) => set({ noxGKm })}
        />
        <Num
          id="cvb-gas"
          label="Gas price"
          value={input.gasPricePkrPerL}
          unit="PKR/L"
          onChange={(gasPricePkrPerL) => set({ gasPricePkrPerL })}
        />
        <Num
          id="cvb-fe"
          label="Fuel economy"
          value={input.fuelEconomyLPer100Km}
          unit="L/100 km"
          onChange={(fuelEconomyLPer100Km) => set({ fuelEconomyLPer100Km })}
        />
        <Num
          id="cvb-other"
          label="Other car-related expenses"
          value={input.otherExpensesPkrYear}
          unit="PKR/year"
          onChange={(otherExpensesPkrYear) => set({ otherExpensesPkrYear })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Benefits (next {input.horizonYears || '10'} years)
        </p>
        <Num
          id="cvb-years"
          label="Calculate over"
          value={input.horizonYears}
          unit="years"
          onChange={(horizonYears) => set({ horizonYears })}
        />
        <Readout
          label="Extra life expectancy"
          value={result ? String(result.lifeExpectancyDays) : '—'}
          unit="days"
        />
        <Readout
          label="CO₂ emissions reduction"
          value={result ? String(result.co2ReductionKg) : '—'}
          unit="kg"
        />
        <Readout
          label="NOₓ reduction"
          value={result ? String(result.noxReductionKg) : '—'}
          unit="kg"
        />
        <Readout
          label="Planted trees equivalent"
          value={result ? String(result.treesEquivalent) : '—'}
          unit=""
        />
        <Readout
          label="Money saved"
          value={result ? String(result.moneySavedPkr) : '—'}
          unit="PKR"
        />
      </div>

      {result ? (
        <p className="text-sm text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? <FieldError message={errors.form} /> : null}
      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </div>
  );
}
