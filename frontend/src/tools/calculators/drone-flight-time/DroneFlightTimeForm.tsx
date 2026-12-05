'use client';

import type { ReactNode } from 'react';
import {
  GUIDANCE_NOTE,
  type DftFieldErrors,
  type DroneFlightInput,
  type DroneFlightResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: DroneFlightInput;
  errors: DftFieldErrors;
  result: DroneFlightResult | null;
  onChange: (next: DroneFlightInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent sm:px-4"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-xs transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open ? (
        <div className="space-y-3.5 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function UnitField({
  id,
  label,
  unit,
  value,
  onChange,
  error,
  hint,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
}) {
  return (
    <div className={sectionClass}>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="grid grid-cols-[1fr_auto] items-center gap-2">
        <input
          id={id}
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          inputMode="decimal"
        />
        <span className="text-sm text-muted-foreground">{unit}</span>
      </div>
      {hint ? (
        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      ) : null}
      <FieldError message={error} />
    </div>
  );
}

export function DroneFlightTimeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<DroneFlightInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <UnitField
        id="dft-cap"
        label="Battery capacity"
        unit="Ah"
        value={input.capacityAh}
        onChange={(capacityAh) => patch({ capacityAh })}
        error={errors.capacityAh}
      />
      <UnitField
        id="dft-dis"
        label="Battery discharge"
        unit="%"
        value={input.dischargePercent}
        onChange={(dischargePercent) => patch({ dischargePercent })}
        error={errors.dischargePercent}
        hint="Usable fraction of pack capacity (LiPo often ~80%)."
      />
      <UnitField
        id="dft-v"
        label="Battery voltage"
        unit="V"
        value={input.voltageV}
        onChange={(voltageV) => patch({ voltageV })}
        error={errors.voltageV}
      />
      <UnitField
        id="dft-auw"
        label="All up weight (AUW)"
        unit="kg"
        value={input.auwKg}
        onChange={(auwKg) => patch({ auwKg })}
        error={errors.auwKg}
        hint="Airframe + battery + payload. Used for weight-based amp estimate."
      />
      <UnitField
        id="dft-wkg"
        label="Estimated power consumption"
        unit="W/kg"
        value={input.powerWPerKg}
        onChange={(powerWPerKg) => patch({ powerWPerKg })}
        error={errors.powerWPerKg}
        hint="Optional weight-based estimate. Not universal—adjust for your setup."
      />
      <UnitField
        id="dft-t"
        label="Drone flight time"
        unit="min"
        value={input.measuredFlightMin}
        onChange={(measuredFlightMin) => patch({ measuredFlightMin })}
        error={errors.measuredFlightMin}
        hint="Optional measured reference. If set, amp draw uses this instead of W/kg."
      />

      <Accordion
        title="Additional results"
        open={input.resultsOpen}
        onToggle={() => patch({ resultsOpen: !input.resultsOpen })}
      >
        <div className={outClass}>
          <label className={labelClass} htmlFor="dft-amp">
            Average amp draw
          </label>
          <input
            id="dft-amp"
            className={resultInputClass}
            value={result?.displayAmpDraw ?? ''}
            readOnly
            disabled
          />
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="dft-uah">
            Usable battery capacity
          </label>
          <input
            id="dft-uah"
            className={resultInputClass}
            value={result?.displayUsableAh ?? ''}
            readOnly
            disabled
          />
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="dft-eft">
            Estimated flight time
          </label>
          <input
            id="dft-eft"
            className={resultInputClass}
            value={result?.displayFlightMin ?? ''}
            readOnly
            disabled
          />
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="dft-wh">
            Battery energy
          </label>
          <input
            id="dft-wh"
            className={resultInputClass}
            value={result?.displayEnergyWh ?? ''}
            readOnly
            disabled
          />
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="dft-use">
            Estimated energy consumption
          </label>
          <input
            id="dft-use"
            className={resultInputClass}
            value={result?.displayEnergyUseWh ?? ''}
            readOnly
            disabled
          />
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">{result.explanation}</p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter capacity, discharge, and voltage. Add measured flight time or
            AUW + W/kg for amp draw and endurance.
          </p>
        )}
      </Accordion>
    </div>
  );
}
