'use client';

import type {
  AreaUnit,
  ChickenCoopSizeFieldErrors,
  ChickenCoopSizeInput,
  ChickenCoopSizeResult,
  DayLocation,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

const LOCATIONS: { id: DayLocation; label: string }[] = [
  { id: 'run', label: 'Run' },
  { id: 'coop', label: 'Coop' },
  { id: 'yard', label: 'Yard' },
];

interface Props {
  input: ChickenCoopSizeInput;
  errors: ChickenCoopSizeFieldErrors;
  result: ChickenCoopSizeResult | null;
  onChange: (input: ChickenCoopSizeInput) => void;
}

export function ChickenCoopSizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ChickenCoopSizeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate minimum coop floor area from daytime location and flock counts.
        Result is coop floor only — not run or yard area.
      </p>

      <fieldset>
        <legend className={labelClass}>
          During the day, where are your chickens mostly?
        </legend>
        <div className="grid grid-cols-3 gap-2">
          {LOCATIONS.map((loc) => (
            <label
              key={loc.id}
              className={`flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm ${
                input.dayLocation === loc.id
                  ? 'border-accent bg-accent/5 font-medium text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                className="sr-only"
                name="coop-day-location"
                checked={input.dayLocation === loc.id}
                onChange={() => set({ dayLocation: loc.id })}
              />
              {loc.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="coop-regular">
          Number of regular size chickens
        </label>
        <div className={shellClass}>
          <input
            id="coop-regular"
            className={inputClass}
            inputMode="numeric"
            value={input.regularCount}
            onChange={(e) => set({ regularCount: e.target.value })}
            aria-invalid={Boolean(errors.regularCount)}
            autoComplete="off"
          />
        </div>
        {errors.regularCount ? (
          <p className="mt-1 text-xs text-rose-600">{errors.regularCount}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="coop-bantam">
          Number of bantam size chickens
        </label>
        <div className={shellClass}>
          <input
            id="coop-bantam"
            className={inputClass}
            inputMode="numeric"
            value={input.bantamCount}
            onChange={(e) => set({ bantamCount: e.target.value })}
            aria-invalid={Boolean(errors.bantamCount)}
            autoComplete="off"
          />
        </div>
        {errors.bantamCount ? (
          <p className="mt-1 text-xs text-rose-600">{errors.bantamCount}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="coop-unit">
          Area unit
        </label>
        <select
          id="coop-unit"
          className={selectClass}
          value={input.areaUnit}
          onChange={(e) => set({ areaUnit: e.target.value as AreaUnit })}
        >
          <option value="ft2">ft²</option>
          <option value="m2">m²</option>
        </select>
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Square {input.areaUnit === 'm2' ? 'meters' : 'feet'} needed
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result
              ? `${result.displayArea.toLocaleString()} ${
                  result.areaUnit === 'm2' ? 'm²' : 'ft²'
                }`
              : '—'}
          </span>
        </div>
        {result ? (
          <p className="pb-1 text-xs text-muted-foreground">
            Rates: {result.regularRateFt2} ft² regular / {result.bantamRateFt2}{' '}
            ft² bantam
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
