'use client';

import type {
  HydroelectricPowerFieldErrors,
  HydroelectricPowerInput,
  HydroelectricPowerResult,
  TurbineType,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: HydroelectricPowerInput;
  errors: HydroelectricPowerFieldErrors;
  result: HydroelectricPowerResult | null;
  onChange: (input: HydroelectricPowerInput) => void;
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
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
    </div>
  );
}

export function HydroelectricPowerForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<HydroelectricPowerInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Turbine type</legend>
          <div className="flex flex-col gap-2 text-sm text-accent">
            {(
              [
                ['dam', 'Hydroelectric dam'],
                ['run_of_river', 'Run-of-river installation'],
                ['tidal', 'Tidal power turbine'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="hyd-type"
                  checked={input.turbineType === id}
                  onChange={() => set({ turbineType: id as TurbineType })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <Num
          id="hyd-area"
          label="Cross-sectional area"
          value={input.areaM2}
          unit="m²"
          onChange={(v) => set({ areaM2: v })}
        />
        <Num
          id="hyd-vel"
          label="Flow velocity"
          value={input.velocityMs}
          unit="m/s"
          onChange={(v) => set({ velocityMs: v })}
        />
        <Num
          id="hyd-q"
          label="Flow discharge"
          value={input.dischargeM3s}
          unit="m³/s"
          onChange={(v) => set({ dischargeM3s: v })}
        />
        {input.turbineType === 'dam' ? (
          <Num
            id="hyd-head"
            label="Head"
            value={input.headM}
            unit="m"
            onChange={(v) => set({ headM: v })}
          />
        ) : null}
        <Num
          id="hyd-eff"
          label="Efficiency"
          value={input.efficiencyPercent}
          unit="%"
          onChange={(v) => set({ efficiencyPercent: v })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Revenue</p>
        <Num
          id="hyd-days"
          label="Operating days"
          value={input.operatingDays}
          unit="/year"
          onChange={(v) => set({ operatingDays: v })}
        />
        <Num
          id="hyd-tariff"
          label="Tariff"
          value={input.tariffPkrPerKwh}
          unit="PKR/kWh"
          onChange={(v) => set({ tariffPkrPerKwh: v })}
        />
      </div>

      {result ? (
        <div className={sectionClass}>
          <div>
            <p className={labelClass}>Discharge used</p>
            <div className={readClass}>
              <span className="flex-1">{result.dischargeM3s}</span>
              <span className="text-xs text-muted-foreground">m³/s</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Power output</p>
            <div className={readClass}>
              <span className="flex-1">{result.powerKw}</span>
              <span className="text-xs text-muted-foreground">kW</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Revenue</p>
            <div className={readClass}>
              <span className="flex-1">
                {result.revenuePkrPerYear.toLocaleString()}
              </span>
              <span className="text-xs text-muted-foreground">PKR/year</span>
            </div>
          </div>
          <p className="text-sm text-accent">{result.interpretation}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : null}

      <FieldError message={errors.form} />
    </div>
  );
}
