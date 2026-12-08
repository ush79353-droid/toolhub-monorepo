'use client';

import { SOLAR_LOCATIONS } from '@/tools/calculators/solar-panel/presets';
import type { SolarLocationId } from '@/tools/calculators/solar-panel/presets';
import type {
  SolarPanelWattageFieldErrors,
  SolarPanelWattageInput,
  SolarPanelWattageResult,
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
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: SolarPanelWattageInput;
  errors: SolarPanelWattageFieldErrors;
  result: SolarPanelWattageResult | null;
  onChange: (input: SolarPanelWattageInput) => void;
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

export function SolarPanelWattageForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<SolarPanelWattageInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <Num
          id="spw-kwh"
          label="Electricity consumption"
          value={input.kwhPerYear}
          unit="kWh/year"
          error={errors.kwhPerYear}
          onChange={(kwhPerYear) => set({ kwhPerYear })}
        />
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.useLocationHours}
            onChange={(e) => set({ useLocationHours: e.target.checked })}
          />
          Use location-based solar hours
        </label>
        {input.useLocationHours ? (
          <div>
            <label className={labelClass} htmlFor="spw-loc">
              Location
            </label>
            <select
              id="spw-loc"
              className={selectClass}
              value={input.locationId}
              onChange={(e) =>
                set({ locationId: e.target.value as SolarLocationId | '' })
              }
            >
              <option value="">Select</option>
              {SOLAR_LOCATIONS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name} ({l.hours} h/day)
                </option>
              ))}
            </select>
            <FieldError message={errors.locationId} />
          </div>
        ) : (
          <Num
            id="spw-hours"
            label="Solar hours per day"
            value={input.solarHoursPerDay}
            unit="h/day"
            error={errors.solarHoursPerDay}
            onChange={(solarHoursPerDay) => set({ solarHoursPerDay })}
          />
        )}
        <Num
          id="spw-off"
          label="Bill offset percentage"
          value={input.billOffsetPct}
          unit="%"
          error={errors.billOffsetPct}
          onChange={(billOffsetPct) => set({ billOffsetPct })}
        />
        <Num
          id="spw-eff"
          label="Environmental factor"
          value={input.efficiencyPct}
          unit="%"
          error={errors.efficiencyPct}
          onChange={(efficiencyPct) => set({ efficiencyPct })}
        />
        <div>
          <p className={labelClass}>Solar panel wattage requirement</p>
          <div className={readClass}>
            <span>{result ? String(result.arraySizeKw) : '—'}</span>
            <span className="text-xs text-muted-foreground">kW</span>
          </div>
        </div>
      </div>
      {result ? (
        <p className="text-sm text-accent">{result.interpretation}</p>
      ) : null}
      <p className="text-xs text-muted-foreground">
        {result?.disclaimer ??
          'Wattage estimate only — local conditions can change real output.'}
      </p>
    </div>
  );
}
