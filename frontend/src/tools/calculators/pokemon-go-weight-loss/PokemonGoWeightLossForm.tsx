'use client';

import {
  convertSpeedDisplay,
  convertWeightDisplay,
} from './validation';
import type {
  EggTypeKm,
  PokemonGoFieldErrors,
  PokemonGoWeightLossInput,
  PokemonGoWeightLossResult,
  SpeedUnit,
  WeightUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const optionClass =
  'flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';
const resultShell =
  'rounded-xl border border-border bg-[#e8f4fa] px-4 py-3';

interface Props {
  input: PokemonGoWeightLossInput;
  errors: PokemonGoFieldErrors;
  result: PokemonGoWeightLossResult | null;
  onChange: (input: PokemonGoWeightLossInput) => void;
}

function formatHm(hours: number): string {
  const totalMin = Math.round(hours * 60);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h} h ${m} min`;
}

export function PokemonGoWeightLossForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimates walking distance to hatch eggs, ShapeSense flat-terrain
        calories, and a rough 7,700 kcal/kg fat heuristic. Entertainment only.
      </p>

      <div>
        <label className={labelClass} htmlFor="pogo-weight">
          Your weight
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="pogo-weight"
              className={inputClass}
              inputMode="decimal"
              value={input.weight}
              onChange={(e) => onChange({ ...input, weight: e.target.value })}
              aria-invalid={Boolean(errors.weight)}
            />
          </div>
          <select
            aria-label="Weight unit"
            className={selectClass}
            value={input.weightUnit}
            onChange={(e) => {
              const next = e.target.value as WeightUnit;
              onChange({
                ...input,
                weightUnit: next,
                weight: convertWeightDisplay(
                  input.weight,
                  input.weightUnit,
                  next,
                ),
              });
            }}
          >
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </div>
        {errors.weight ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.weight}
          </p>
        ) : null}
      </div>

      <fieldset>
        <legend className={labelClass}>Type of egg</legend>
        <div className="grid grid-cols-3 gap-2">
          {([2, 5, 10] as EggTypeKm[]).map((km) => (
            <label key={km} className={optionClass}>
              <input
                type="radio"
                name="pogo-egg"
                checked={input.eggTypeKm === km}
                onChange={() => onChange({ ...input, eggTypeKm: km })}
              />
              <span>{km} km</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="pogo-eggs">
          Eggs to hatch
        </label>
        <div className={shellClass}>
          <input
            id="pogo-eggs"
            className={inputClass}
            inputMode="numeric"
            value={input.eggCount}
            onChange={(e) => onChange({ ...input, eggCount: e.target.value })}
            aria-invalid={Boolean(errors.eggCount)}
          />
        </div>
        {errors.eggCount ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.eggCount}
          </p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="pogo-speed">
          Speed
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="pogo-speed"
              className={inputClass}
              inputMode="decimal"
              value={input.speed}
              onChange={(e) => onChange({ ...input, speed: e.target.value })}
              aria-invalid={Boolean(errors.speed)}
            />
          </div>
          <select
            aria-label="Speed unit"
            className={selectClass}
            value={input.speedUnit}
            onChange={(e) => {
              const next = e.target.value as SpeedUnit;
              onChange({
                ...input,
                speedUnit: next,
                speed: convertSpeedDisplay(
                  input.speed,
                  input.speedUnit,
                  next,
                ),
              });
            }}
          >
            <option value="km/h">km/h</option>
            <option value="mph">mph</option>
          </select>
        </div>
        {errors.speed ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.speed}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      {result ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className={resultShell}>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Time needed
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-accent">
              {formatHm(result.timeHours)}
            </p>
          </div>
          <div className={resultShell}>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Distance
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-accent">
              {result.distanceKm.toFixed(2)} km
            </p>
          </div>
          <div className={resultShell}>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Energy burnt
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-accent">
              {Math.round(result.calories).toLocaleString()} kcal
            </p>
          </div>
          <div className={resultShell}>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Weight lost (rough)
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-accent">
              {result.weightLostKg.toFixed(3)} kg
            </p>
          </div>
          <p className="sm:col-span-2 text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter weight and egg count to estimate time, distance, calories, and
          rough weight loss.
        </p>
      )}
    </div>
  );
}
