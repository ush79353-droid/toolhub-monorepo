'use client';

import { Select } from '@/components/ui/select';
import { convertOutsideTempUnit } from './validation';
import { HotCarChart } from './HotCarChart';
import { formatTemp } from './calculation';
import type {
  CarColor,
  CloudPreset,
  EstimationMethod,
  HotCarFieldErrors,
  HotCarInput,
  HotCarResult,
  TempUnit,
  WindowState,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass = 'h-11 text-sm';

const CLOUD_PRESETS: { value: CloudPreset; label: string }[] = [
  { value: 'clear', label: 'Clear sky (0%)' },
  { value: 'few', label: 'Few clouds (20%)' },
  { value: 'scattered', label: 'Scattered (40%)' },
  { value: 'broken', label: 'Broken (60%)' },
  { value: 'overcast', label: 'Overcast (80%)' },
  { value: 'custom', label: 'Custom %' },
];

interface Props {
  input: HotCarInput;
  errors: HotCarFieldErrors;
  result: HotCarResult | null;
  onChange: (input: HotCarInput) => void;
}

export function HotCarForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<HotCarInput>) => onChange({ ...input, ...patch });

  const switchTempUnit = (unit: TempUnit) => {
    onChange(convertOutsideTempUnit(input, unit));
  };

  const displayCabin =
    result &&
    formatTemp(
      input.tempUnit === 'C' ? result.cabinTempC : result.cabinTempF,
      input.tempUnit,
    );
  const displayChild =
    result &&
    formatTemp(
      input.tempUnit === 'C' ? result.childCoreTempC : result.childCoreTempF,
      input.tempUnit,
    );

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-rose-200 bg-rose-50/80 px-3 py-2.5 text-xs leading-relaxed text-rose-950">
        <strong>No temperature is safe</strong> for leaving a child or pet unattended
        in a parked vehicle. Partly open windows do not make it safe. This tool
        illustrates published heat-rise observations — not a guarantee for your car
        or situation.
      </p>

      <div>
        <label className={labelClass} htmlFor="hot-car-outside-temp">
          Outside temperature
        </label>
        <div className="flex gap-2">
          <div className={`${shellClass} max-w-[9rem]`}>
            <input
              id="hot-car-outside-temp"
              className={inputClass}
              inputMode="decimal"
              value={input.outsideTemp}
              onChange={(e) => set({ outsideTemp: e.target.value })}
              aria-invalid={Boolean(errors.outsideTemp)}
              autoComplete="off"
            />
          </div>
          <select
            className={`${selectClass} rounded-lg border border-border bg-white px-2`}
            value={input.tempUnit}
            onChange={(e) => switchTempUnit(e.target.value as TempUnit)}
            aria-label="Temperature unit"
          >
            <option value="F">°F</option>
            <option value="C">°C</option>
          </select>
        </div>
        {errors.outsideTemp ? (
          <p className="mt-1 text-xs text-rose-600">{errors.outsideTemp}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="hot-car-method">
          Calculations based on
        </label>
        <Select
          id="hot-car-method"
          className={selectClass}
          value={input.method}
          onChange={(e) =>
            set({ method: e.target.value as EstimationMethod })
          }
        >
          <option value="cloud-cover">Cloud cover</option>
          <option value="solar-radiation">Solar radiation</option>
        </Select>
      </div>

      {input.method === 'cloud-cover' ? (
        <div>
          <label className={labelClass} htmlFor="hot-car-cloud">
            Cloud cover
          </label>
          <Select
            id="hot-car-cloud"
            className={selectClass}
            value={input.cloudPreset}
            onChange={(e) =>
              set({ cloudPreset: e.target.value as CloudPreset })
            }
          >
            {CLOUD_PRESETS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
          {input.cloudPreset === 'custom' ? (
            <div className={`${shellClass} mt-2 max-w-[9rem]`}>
              <input
                className={inputClass}
                inputMode="numeric"
                value={input.cloudCoverPercent}
                onChange={(e) => set({ cloudCoverPercent: e.target.value })}
                aria-invalid={Boolean(errors.cloudCoverPercent)}
                placeholder="%"
              />
            </div>
          ) : null}
          {errors.cloudCoverPercent ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.cloudCoverPercent}
            </p>
          ) : null}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="hot-car-month">
              Month
            </label>
            <div className={shellClass}>
              <input
                id="hot-car-month"
                className={inputClass}
                inputMode="numeric"
                value={input.solarMonth}
                onChange={(e) => set({ solarMonth: e.target.value })}
                aria-invalid={Boolean(errors.solarMonth)}
                autoComplete="off"
              />
            </div>
            {errors.solarMonth ? (
              <p className="mt-1 text-xs text-rose-600">{errors.solarMonth}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="hot-car-day">
              Day
            </label>
            <div className={shellClass}>
              <input
                id="hot-car-day"
                className={inputClass}
                inputMode="numeric"
                value={input.solarDay}
                onChange={(e) => set({ solarDay: e.target.value })}
                aria-invalid={Boolean(errors.solarDay)}
                autoComplete="off"
              />
            </div>
            {errors.solarDay ? (
              <p className="mt-1 text-xs text-rose-600">{errors.solarDay}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="hot-car-latitude">
              Latitude (°)
            </label>
            <div className={shellClass}>
              <input
                id="hot-car-latitude"
                className={inputClass}
                inputMode="decimal"
                value={input.latitude}
                onChange={(e) => set({ latitude: e.target.value })}
                aria-invalid={Boolean(errors.latitude)}
                autoComplete="off"
                placeholder="e.g. 33.95"
              />
            </div>
            {errors.latitude ? (
              <p className="mt-1 text-xs text-rose-600">{errors.latitude}</p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                Solar noon elevation (Spencer declination) scales clear-sky heating.
              </p>
            )}
          </div>
        </div>
      )}

      <fieldset>
        <legend className={labelClass}>Car color</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          {(
            [
              ['light', 'Light'],
              ['dark', 'Dark'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="hot-car-color"
                className="accent-[var(--accent)]"
                checked={input.carColor === value}
                onChange={() => set({ carColor: value as CarColor })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={labelClass}>Windows</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          {(
            [
              ['closed', 'Closed'],
              ['partly-open', 'Partly open (~2 in / 4.5 cm)'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="hot-car-windows"
                className="accent-[var(--accent)]"
                checked={input.windowState === value}
                onChange={() => set({ windowState: value as WindowState })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="hot-car-minutes">
          Time in parked vehicle (minutes)
        </label>
        <div className={`${shellClass} max-w-[9rem]`}>
          <input
            id="hot-car-minutes"
            className={inputClass}
            inputMode="numeric"
            value={input.elapsedMinutes}
            onChange={(e) => set({ elapsedMinutes: e.target.value })}
            aria-invalid={Boolean(errors.elapsedMinutes)}
            autoComplete="off"
          />
        </div>
        {errors.elapsedMinutes ? (
          <p className="mt-1 text-xs text-rose-600">{errors.elapsedMinutes}</p>
        ) : null}
      </div>

      {result ? (
        <div className="space-y-4 border-t border-border pt-4">
          {result.outsideRangeWarning ? (
            <p className="text-xs text-amber-800">{result.outsideRangeWarning}</p>
          ) : null}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-muted/25 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Cabin air (illustration)
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
                {displayCabin}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {result.riskLabel}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/25 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Toddler core (13.4 kg ref.)
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
                {displayChild}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {result.childRiskLabel}
              </p>
            </div>
          </div>
          <HotCarChart result={result} tempUnit={input.tempUnit} />
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.modelNote} {result.disclaimer}
          </p>
        </div>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
    </div>
  );
}