'use client';

import type {
  DewPointFieldErrors,
  DewPointInput,
  DewPointResult,
  TempUnit,
} from './types';
import { EMPTY_RESULT_MESSAGE, GUIDANCE_NOTE } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';
const bannerClass =
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-accent';

interface Props {
  input: DewPointInput;
  errors: DewPointFieldErrors;
  result: DewPointResult | null;
  solvingFor: string | null;
  onChange: (next: DewPointInput) => void;
  onClear: () => void;
}

export function DewPointForm({
  input,
  errors,
  result,
  solvingFor,
  onChange,
  onClear,
}: Props) {
  const set = (patch: Partial<DewPointInput>) =>
    onChange({ ...input, ...patch });

  const convertAirUnit = (next: TempUnit) => {
    if (next === input.airUnit) return;
    const raw = input.airTemp.trim();
    if (!raw) {
      set({ airUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ airUnit: next });
      return;
    }
    const converted =
      input.airUnit === 'C' ? (n * 9) / 5 + 32 : ((n - 32) * 5) / 9;
    set({ airUnit: next, airTemp: String(Math.round(converted * 10) / 10) });
  };

  const convertDewUnit = (next: TempUnit) => {
    if (next === input.dewUnit) return;
    const raw = input.dewPoint.trim();
    if (!raw) {
      set({ dewUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ dewUnit: next });
      return;
    }
    const converted =
      input.dewUnit === 'C' ? (n * 9) / 5 + 32 : ((n - 32) * 5) / 9;
    set({ dewUnit: next, dewPoint: String(Math.round(converted * 10) / 10) });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      <div className={bannerClass} role="note">
        Provide any two of the three variables below to calculate the third.
        {solvingFor ? (
          <span className="mt-1 block font-medium">
            Currently solving for: {solvingFor}
          </span>
        ) : null}
      </div>

      <div className={sectionClass}>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="dp-air">
              Air Temperature
            </label>
            <div className={shellClass}>
              <input
                id="dp-air"
                className={inputClass}
                inputMode="decimal"
                value={input.airTemp}
                onChange={(e) => set({ airTemp: e.target.value })}
                autoComplete="off"
                placeholder="Leave empty to solve"
              />
              <select
                className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                aria-label="Air temperature unit"
                value={input.airUnit}
                onChange={(e) => convertAirUnit(e.target.value as TempUnit)}
              >
                <option value="C">°C</option>
                <option value="F">°F</option>
              </select>
            </div>
            {errors.airTemp ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.airTemp}
              </p>
            ) : null}
          </div>

          <div>
            <label className={labelClass} htmlFor="dp-rh">
              Relative Humidity
            </label>
            <div className={shellClass}>
              <input
                id="dp-rh"
                className={inputClass}
                inputMode="decimal"
                value={input.humidity}
                onChange={(e) => set({ humidity: e.target.value })}
                autoComplete="off"
                placeholder="Leave empty to solve"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                %
              </span>
            </div>
            {errors.humidity ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.humidity}
              </p>
            ) : (
              <p className={hintClass}>0–100%. Leave empty to solve for RH.</p>
            )}
          </div>

          <div>
            <label className={labelClass} htmlFor="dp-dew">
              Dew Point Temperature
            </label>
            <div className={shellClass}>
              <input
                id="dp-dew"
                className={inputClass}
                inputMode="decimal"
                value={input.dewPoint}
                onChange={(e) => set({ dewPoint: e.target.value })}
                autoComplete="off"
                placeholder="Leave empty to solve"
              />
              <select
                className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                aria-label="Dew point unit"
                value={input.dewUnit}
                onChange={(e) => convertDewUnit(e.target.value as TempUnit)}
              >
                <option value="C">°C</option>
                <option value="F">°F</option>
              </select>
            </div>
            {errors.dewPoint ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.dewPoint}
              </p>
            ) : (
              <p className={hintClass}>
                Must not exceed air temperature when both are entered.
              </p>
            )}
          </div>
        </div>

        {errors.form ? (
          <p className="mt-3 text-xs text-destructive" role="alert">
            {errors.form}
          </p>
        ) : null}

        <button
          type="button"
          className="mt-3 h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/20"
          onClick={onClear}
        >
          Clear all fields
        </button>
      </div>

      <div
        className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-4"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {result
            ? result.target === 'dew-point'
              ? 'Dew Point Temperature'
              : result.target === 'humidity'
                ? 'Relative Humidity'
                : 'Air Temperature'
            : 'Result'}
        </p>
        {result ? (
          <>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
              {result.primaryFormatted}
            </p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              <li>{result.explanation}</li>
              <li>
                Air {result.airTempDisplay}
                {result.airUnit === 'C' ? '°C' : '°F'} · RH {result.humidity}% ·
                Dew {result.dewPointDisplay}
                {result.dewUnit === 'C' ? '°C' : '°F'}
              </li>
              <li>{result.formulaNote}</li>
            </ul>
          </>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            {EMPTY_RESULT_MESSAGE}
          </p>
        )}
      </div>
    </div>
  );
}
