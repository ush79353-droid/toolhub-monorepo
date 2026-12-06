'use client';

import { PRESET_OPTIONS } from './calculation';
import { PaceResults } from './PaceResults';
import {
  applyPreset,
  convertDistanceDisplay,
} from './validation';
import type {
  DistanceUnit,
  PaceFieldErrors,
  PaceInput,
  PaceResult,
  RacePreset,
  Sex,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const optionClass =
  'flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: PaceInput;
  errors: PaceFieldErrors;
  result: PaceResult | null;
  onChange: (input: PaceInput) => void;
}

export function PaceForm({ input, errors, result, onChange }: Props) {
  const setUnit = (unit: DistanceUnit) => {
    if (unit === input.distanceUnit) return;
    onChange({
      ...input,
      distanceUnit: unit,
      prevDistance: convertDistanceDisplay(
        input.prevDistance,
        input.distanceUnit,
        unit,
      ),
      nextDistance: convertDistanceDisplay(
        input.nextDistance,
        input.distanceUnit,
        unit,
      ),
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Pace = time ÷ distance; speed = distance ÷ time. Next-race finish uses
        Riegel&apos;s formula T₂ = T₁ × (D₂/D₁)^1.06 (verified against the 5 km
        → 10 km default fixture).
      </p>

      <fieldset>
        <legend className={labelClass}>Units</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              { value: 'km' as const, label: 'Metric (km)' },
              { value: 'mi' as const, label: 'Imperial (mi)' },
            ] as const
          ).map((opt) => (
            <label key={opt.value} className={optionClass}>
              <input
                type="radio"
                name="pace-unit"
                checked={input.distanceUnit === opt.value}
                onChange={() => setUnit(opt.value)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <p className="mb-2 text-sm font-semibold text-accent">
          Previous race performance
        </p>
        <label className={labelClass} htmlFor="pace-prev-distance">
          Distance
        </label>
        <div className={shellClass}>
          <input
            id="pace-prev-distance"
            className={inputClass}
            inputMode="decimal"
            value={input.prevDistance}
            onChange={(e) =>
              onChange({ ...input, prevDistance: e.target.value })
            }
            aria-invalid={Boolean(errors.prevDistance)}
          />
          <span className="pr-3 text-xs text-muted-foreground">
            {input.distanceUnit}
          </span>
        </div>
        {errors.prevDistance ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.prevDistance}
          </p>
        ) : null}

        <div className="mt-3">
          <div className={labelClass}>Time</div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ['prevHours', 'h', input.prevHours],
                ['prevMinutes', 'min', input.prevMinutes],
                ['prevSeconds', 'sec', input.prevSeconds],
              ] as const
            ).map(([key, unit, value]) => (
              <div key={key} className={shellClass}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  aria-label={`Time ${unit}`}
                  value={value}
                  onChange={(e) =>
                    onChange({ ...input, [key]: e.target.value })
                  }
                />
                <span className="pr-2 text-xs text-muted-foreground">
                  {unit}
                </span>
              </div>
            ))}
          </div>
          {errors.prevTime ? (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {errors.prevTime}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-accent">
          Estimate finishing time
        </p>
        <label className={labelClass} htmlFor="pace-next-preset">
          Race
        </label>
        <select
          id="pace-next-preset"
          className={selectClass}
          value={input.nextPreset}
          onChange={(e) =>
            onChange(applyPreset(input, e.target.value as RacePreset))
          }
        >
          {PRESET_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <label className={`${labelClass} mt-3`} htmlFor="pace-next-distance">
          Distance
        </label>
        <div className={shellClass}>
          <input
            id="pace-next-distance"
            className={inputClass}
            inputMode="decimal"
            value={input.nextDistance}
            onChange={(e) =>
              onChange({
                ...input,
                nextPreset: 'custom',
                nextDistance: e.target.value,
              })
            }
            aria-invalid={Boolean(errors.nextDistance)}
          />
          <span className="pr-3 text-xs text-muted-foreground">
            {input.distanceUnit}
          </span>
        </div>
        {errors.nextDistance ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.nextDistance}
          </p>
        ) : null}
      </div>

      <fieldset>
        <legend className={labelClass}>Sex (comparison)</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              { value: 'male' as Sex, label: 'Male' },
              { value: 'female' as Sex, label: 'Female' },
            ] as const
          ).map((opt) => (
            <label key={opt.value} className={optionClass}>
              <input
                type="radio"
                name="pace-sex"
                checked={input.sex === opt.value}
                onChange={() => onChange({ ...input, sex: opt.value })}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      <PaceResults result={result} unitLabel={input.distanceUnit} />
    </div>
  );
}
