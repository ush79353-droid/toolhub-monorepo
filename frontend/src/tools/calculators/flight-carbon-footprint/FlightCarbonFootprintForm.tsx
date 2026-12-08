'use client';

import type {
  FlightCarbonFootprintFieldErrors,
  FlightCarbonFootprintInput,
  FlightCarbonFootprintResult,
  FlightTrip,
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
  input: FlightCarbonFootprintInput;
  errors: FlightCarbonFootprintFieldErrors;
  result: FlightCarbonFootprintResult | null;
  onChange: (input: FlightCarbonFootprintInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function FlightCarbonFootprintForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<FlightCarbonFootprintInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="fcf-hours">
            Duration of a flight
          </label>
          <div className={shellClass}>
            <input
              id="fcf-hours"
              className={inputClass}
              inputMode="decimal"
              value={input.durationHours}
              onChange={(e) => set({ durationHours: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              hrs
            </span>
          </div>
        </div>
        <fieldset>
          <legend className={labelClass}>Flight</legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            {(
              [
                ['one_way', 'One-way'],
                ['return', 'Return'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="fcf-trip"
                  checked={input.trip === id}
                  onChange={() => set({ trip: id as FlightTrip })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label className={labelClass} htmlFor="fcf-occ">
            Seat occupancy
          </label>
          <div className={shellClass}>
            <input
              id="fcf-occ"
              className={inputClass}
              inputMode="decimal"
              value={input.seatOccupancyPercent}
              onChange={(e) => set({ seatOccupancyPercent: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              %
            </span>
          </div>
        </div>
      </div>

      {result ? (
        <div className={sectionClass}>
          <div>
            <p className={labelClass}>CO₂ emissions</p>
            <div className={readClass}>
              <span className="flex-1">{result.co2Kg}</span>
              <span className="text-xs text-muted-foreground">kg</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Yearly allowance</p>
            <div className={readClass}>
              <span className="flex-1">{result.yearlyAllowancePercent}</span>
              <span className="text-xs text-muted-foreground">%</span>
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
