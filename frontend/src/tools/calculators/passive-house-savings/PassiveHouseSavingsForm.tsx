'use client';

import * as React from 'react';
import type {
  PassiveHouseSavingsFieldErrors,
  PassiveHouseSavingsInput,
  PassiveHouseSavingsResult,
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
  input: PassiveHouseSavingsInput;
  errors: PassiveHouseSavingsFieldErrors;
  result: PassiveHouseSavingsResult | null;
  onChange: (input: PassiveHouseSavingsInput) => void;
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
  return n.toLocaleString('en-PK', {
    maximumFractionDigits: 2,
  });
}

export function PassiveHouseSavingsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PassiveHouseSavingsInput>) =>
    onChange({ ...input, ...patch });
  const [showGas, setShowGas] = React.useState(false);
  const [showReg, setShowReg] = React.useState(false);
  const [showEff, setShowEff] = React.useState(false);
  const [showPas, setShowPas] = React.useState(false);

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <Num
          id="phs-size"
          label="Size"
          value={input.sizeM2}
          unit="m²"
          error={errors.sizeM2}
          onChange={(sizeM2) => set({ sizeM2 })}
        />
        <Num
          id="phs-gas"
          label="Gas price"
          value={input.gasPricePkrPerM3}
          unit="PKR/m³"
          error={errors.gasPricePkrPerM3}
          onChange={(gasPricePkrPerM3) => set({ gasPricePkrPerM3 })}
        />
        <button
          type="button"
          className="text-xs font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => setShowGas((v) => !v)}
        >
          {showGas ? 'Hide' : 'Show'} gas to energy conversion
        </button>
        {showGas ? (
          <Num
            id="phs-gtk"
            label="Gas to energy"
            value={input.gasToKwh}
            unit="kWh/m³"
            error={errors.gasToKwh}
            onChange={(gasToKwh) => set({ gasToKwh })}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Regular house</p>
        <Num
          id="phs-reg-c"
          label="Construction cost"
          value={input.regularConstrPerM2}
          unit="PKR/m²"
          error={errors.regularConstrPerM2}
          onChange={(regularConstrPerM2) => set({ regularConstrPerM2 })}
        />
        <Read
          label="Construction cost (total)"
          value={money(result?.regular.buildingCostPkr)}
          unit="PKR"
        />
        <Read
          label="Heating cost"
          value={money(result?.regular.heatingCostPkrPerYear)}
          unit="PKR/year"
        />
        <button
          type="button"
          className="text-xs font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => setShowReg((v) => !v)}
        >
          {showReg ? 'Hide' : 'Show'} further attributes of a regular house
        </button>
        {showReg ? (
          <Num
            id="phs-reg-e"
            label="Energy demand"
            value={input.regularEnergyPerM2}
            unit="kWh/m²·year"
            error={errors.regularEnergyPerM2}
            onChange={(regularEnergyPerM2) => set({ regularEnergyPerM2 })}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Highly energy-efficient house
        </p>
        <Num
          id="phs-eff-x"
          label="Additional investment"
          value={input.efficientExtraPct}
          unit="%"
          error={errors.efficientExtraPct}
          onChange={(efficientExtraPct) => set({ efficientExtraPct })}
        />
        <Read
          label="Construction cost"
          value={money(result?.efficient.buildingCostPkr)}
          unit="PKR"
        />
        <Read
          label="Heating cost"
          value={money(result?.efficient.heatingCostPkrPerYear)}
          unit="PKR/year"
        />
        <Read
          label="Investment returns after"
          value={
            result?.efficient.breakEvenYears != null
              ? String(result.efficient.breakEvenYears)
              : '—'
          }
          unit="years"
        />
        <button
          type="button"
          className="text-xs font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => setShowEff((v) => !v)}
        >
          {showEff ? 'Hide' : 'Show'} further attributes of highly
          energy-efficient house
        </button>
        {showEff ? (
          <Num
            id="phs-eff-e"
            label="Energy demand"
            value={input.efficientEnergyPerM2}
            unit="kWh/m²·year"
            error={errors.efficientEnergyPerM2}
            onChange={(efficientEnergyPerM2) => set({ efficientEnergyPerM2 })}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Passive house</p>
        <Num
          id="phs-pas-x"
          label="Additional investment"
          value={input.passiveExtraPct}
          unit="%"
          error={errors.passiveExtraPct}
          onChange={(passiveExtraPct) => set({ passiveExtraPct })}
        />
        <Read
          label="Construction cost"
          value={money(result?.passive.buildingCostPkr)}
          unit="PKR"
        />
        <Read
          label="Heating cost"
          value={money(result?.passive.heatingCostPkrPerYear)}
          unit="PKR/year"
        />
        <Read
          label="Investment returns after"
          value={
            result?.passive.breakEvenYears != null
              ? String(result.passive.breakEvenYears)
              : '—'
          }
          unit="years"
        />
        <button
          type="button"
          className="text-xs font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => setShowPas((v) => !v)}
        >
          {showPas ? 'Hide' : 'Show'} further attributes of a passive house
        </button>
        {showPas ? (
          <Num
            id="phs-pas-e"
            label="Energy demand"
            value={input.passiveEnergyPerM2}
            unit="kWh/m²·year"
            error={errors.passiveEnergyPerM2}
            onChange={(passiveEnergyPerM2) => set({ passiveEnergyPerM2 })}
          />
        ) : null}
      </div>

      {result ? (
        <p className="text-sm text-accent">{result.interpretation}</p>
      ) : null}
      <p className="text-xs text-muted-foreground">
        {result?.disclaimer ??
          'Modeled estimates only — local tariffs, climate, and build costs vary.'}
      </p>
    </div>
  );
}
