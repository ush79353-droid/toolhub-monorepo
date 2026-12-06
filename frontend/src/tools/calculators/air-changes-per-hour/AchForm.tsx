'use client';

import type {
  AchFieldErrors,
  AchInput,
  AchResult,
  AreaUnit,
  LengthUnit,
  TimeUnit,
  VolumeUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: AchInput;
  errors: AchFieldErrors;
  result: AchResult | null;
  onChange: (input: AchInput) => void;
}

export function AchForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AchInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        ACH = hourly airflow ÷ room volume (area × height). Convert CFM or
        m³/min to an hourly rate before dividing. Educational only — not an
        air-quality certification.
      </p>

      <div>
        <label className={labelClass} htmlFor="ach-area">
          Area
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="ach-area"
              className={inputClass}
              inputMode="decimal"
              value={input.area}
              onChange={(e) => set({ area: e.target.value })}
              aria-invalid={Boolean(errors.area)}
              autoComplete="off"
            />
          </div>
          <select
            className={`${unitClass} w-[5.5rem]`}
            value={input.areaUnit}
            aria-label="Area unit"
            onChange={(e) => set({ areaUnit: e.target.value as AreaUnit })}
          >
            <option value="sqm">m²</option>
            <option value="sqft">ft²</option>
          </select>
        </div>
        {errors.area ? (
          <p className="mt-1 text-xs text-rose-600">{errors.area}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ach-height">
          Height
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="ach-height"
              className={inputClass}
              inputMode="decimal"
              value={input.height}
              onChange={(e) => set({ height: e.target.value })}
              aria-invalid={Boolean(errors.height)}
              autoComplete="off"
            />
          </div>
          <select
            className={`${unitClass} w-[5.5rem]`}
            value={input.heightUnit}
            aria-label="Height unit"
            onChange={(e) => set({ heightUnit: e.target.value as LengthUnit })}
          >
            <option value="m">m</option>
            <option value="ft">ft</option>
          </select>
        </div>
        {errors.height ? (
          <p className="mt-1 text-xs text-rose-600">{errors.height}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ach-airflow">
          Airflow
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="ach-airflow"
              className={inputClass}
              inputMode="decimal"
              value={input.airflow}
              onChange={(e) => set({ airflow: e.target.value })}
              aria-invalid={Boolean(errors.airflow)}
              autoComplete="off"
            />
          </div>
          <select
            className={`${unitClass} w-[4.75rem]`}
            value={input.volumeUnit}
            aria-label="Airflow volume unit"
            onChange={(e) => set({ volumeUnit: e.target.value as VolumeUnit })}
          >
            <option value="m3">m³</option>
            <option value="ft3">ft³</option>
          </select>
          <select
            className={`${unitClass} w-[4.75rem]`}
            value={input.timeUnit}
            aria-label="Airflow time unit"
            onChange={(e) => set({ timeUnit: e.target.value as TimeUnit })}
          >
            <option value="min">/min</option>
            <option value="h">/h</option>
            <option value="s">/s</option>
          </select>
        </div>
        {errors.airflow ? (
          <p className="mt-1 text-xs text-rose-600">{errors.airflow}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Air changes per hour (ACH)
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result.formattedAch}
          </p>
          <p className="mt-2 text-center text-sm text-accent">
            {result.interpretation}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter area, height, and airflow to compute ACH.
        </p>
      )}
    </div>
  );
}
