'use client';

import { categoryBadgeClass } from './calculation';
import type {
  DewPointModeInput,
  HeatIndexFieldErrors,
  HeatIndexResult,
  HumidityModeInput,
  TempUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  humidity: HumidityModeInput;
  dewPoint: DewPointModeInput;
  humErrors: HeatIndexFieldErrors;
  dewErrors: HeatIndexFieldErrors;
  humResult: HeatIndexResult | null;
  dewResult: HeatIndexResult | null;
  onHumidityChange: (next: HumidityModeInput) => void;
  onDewPointChange: (next: DewPointModeInput) => void;
  onClearHumidity: () => void;
  onClearDewPoint: () => void;
}

export function HeatIndexForm({
  humidity,
  dewPoint,
  humErrors,
  dewErrors,
  humResult,
  dewResult,
  onHumidityChange,
  onDewPointChange,
  onClearHumidity,
  onClearDewPoint,
}: Props) {
  const setHum = (patch: Partial<HumidityModeInput>) =>
    onHumidityChange({ ...humidity, ...patch });
  const setDew = (patch: Partial<DewPointModeInput>) =>
    onDewPointChange({ ...dewPoint, ...patch });

  return (
    <div className="space-y-6">
      <section className="space-y-3" aria-labelledby="hi-hum-heading">
        <div>
          <h3 id="hi-hum-heading" className="text-sm font-semibold text-accent">
            Use Relative Humidity
          </h3>
          <p className={hintClass}>
            Air temperature and relative humidity → NOAA heat index.
          </p>
        </div>
        <div className={sectionClass}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="hi-hum-temp">
                Air Temperature
              </label>
              <div className={shellClass}>
                <input
                  id="hi-hum-temp"
                  className={inputClass}
                  inputMode="decimal"
                  value={humidity.airTemp}
                  onChange={(e) => setHum({ airTemp: e.target.value })}
                  autoComplete="off"
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Air temperature unit"
                  value={humidity.airUnit}
                  onChange={(e) => {
                    const next = e.target.value as TempUnit;
                    if (next === humidity.airUnit) return;
                    const n = Number(humidity.airTemp);
                    if (!Number.isFinite(n) || humidity.airTemp.trim() === '') {
                      setHum({ airUnit: next });
                      return;
                    }
                    const converted =
                      humidity.airUnit === 'C'
                        ? (n * 9) / 5 + 32
                        : ((n - 32) * 5) / 9;
                    setHum({
                      airUnit: next,
                      airTemp: String(Math.round(converted * 10) / 10),
                    });
                  }}
                >
                  <option value="C">°C</option>
                  <option value="F">°F</option>
                </select>
              </div>
              {humErrors.humAirTemp ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {humErrors.humAirTemp}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="hi-hum-rh">
                Relative Humidity
              </label>
              <div className={shellClass}>
                <input
                  id="hi-hum-rh"
                  className={inputClass}
                  inputMode="decimal"
                  value={humidity.humidity}
                  onChange={(e) => setHum({ humidity: e.target.value })}
                  autoComplete="off"
                />
                <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                  %
                </span>
              </div>
              {humErrors.humidity ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {humErrors.humidity}
                </p>
              ) : (
                <p className={hintClass}>0–100%</p>
              )}
            </div>
          </div>
          <button
            type="button"
            className="mt-3 h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/20"
            onClick={onClearHumidity}
          >
            Clear humidity inputs
          </button>
        </div>
        <ResultCard result={humResult} empty="Enter temperature and humidity." />
      </section>

      <section className="space-y-3" aria-labelledby="hi-dew-heading">
        <div>
          <h3 id="hi-dew-heading" className="text-sm font-semibold text-accent">
            Use Dew Point Temperature
          </h3>
          <p className={hintClass}>
            Dew point → estimated RH (Magnus) → same NOAA heat index.
          </p>
        </div>
        <div className={sectionClass}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="hi-dew-air">
                Air Temperature
              </label>
              <div className={shellClass}>
                <input
                  id="hi-dew-air"
                  className={inputClass}
                  inputMode="decimal"
                  value={dewPoint.airTemp}
                  onChange={(e) => setDew({ airTemp: e.target.value })}
                  autoComplete="off"
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Dew-point mode air temperature unit"
                  value={dewPoint.airUnit}
                  onChange={(e) => {
                    const next = e.target.value as TempUnit;
                    if (next === dewPoint.airUnit) return;
                    const n = Number(dewPoint.airTemp);
                    if (!Number.isFinite(n) || dewPoint.airTemp.trim() === '') {
                      setDew({ airUnit: next });
                      return;
                    }
                    const converted =
                      dewPoint.airUnit === 'C'
                        ? (n * 9) / 5 + 32
                        : ((n - 32) * 5) / 9;
                    setDew({
                      airUnit: next,
                      airTemp: String(Math.round(converted * 10) / 10),
                    });
                  }}
                >
                  <option value="C">°C</option>
                  <option value="F">°F</option>
                </select>
              </div>
              {dewErrors.dewAirTemp ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {dewErrors.dewAirTemp}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="hi-dew-td">
                Dew Point Temperature
              </label>
              <div className={shellClass}>
                <input
                  id="hi-dew-td"
                  className={inputClass}
                  inputMode="decimal"
                  value={dewPoint.dewPoint}
                  onChange={(e) => setDew({ dewPoint: e.target.value })}
                  autoComplete="off"
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Dew point unit"
                  value={dewPoint.dewUnit}
                  onChange={(e) => {
                    const next = e.target.value as TempUnit;
                    if (next === dewPoint.dewUnit) return;
                    const n = Number(dewPoint.dewPoint);
                    if (!Number.isFinite(n) || dewPoint.dewPoint.trim() === '') {
                      setDew({ dewUnit: next });
                      return;
                    }
                    const converted =
                      dewPoint.dewUnit === 'C'
                        ? (n * 9) / 5 + 32
                        : ((n - 32) * 5) / 9;
                    setDew({
                      dewUnit: next,
                      dewPoint: String(Math.round(converted * 10) / 10),
                    });
                  }}
                >
                  <option value="C">°C</option>
                  <option value="F">°F</option>
                </select>
              </div>
              {dewErrors.dewPoint ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {dewErrors.dewPoint}
                </p>
              ) : (
                <p className={hintClass}>Must not exceed air temperature.</p>
              )}
            </div>
          </div>
          <button
            type="button"
            className="mt-3 h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/20"
            onClick={onClearDewPoint}
          >
            Clear dew point inputs
          </button>
        </div>
        <ResultCard result={dewResult} empty="Enter air and dew point temperatures." />
      </section>
    </div>
  );
}

function ResultCard({
  result,
  empty,
}: {
  result: HeatIndexResult | null;
  empty: string;
}) {
  return (
    <div
      className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-4"
      aria-live="polite"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Heat index result
      </p>
      {result ? (
        <>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.heatIndexFormatted}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Feels like {result.heatIndexFormatted}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${categoryBadgeClass(result.category)}`}
            >
              {result.categoryLabel}
            </span>
          </div>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            <li>
              Air:{' '}
              {result.airTempDisplay}
              {result.displayUnit === 'C' ? '°C' : '°F'} · RH:{' '}
              {result.relativeHumidity}%
              {result.dewPointC != null
                ? ` · Dew point: ${result.dewPointC}°C`
                : ''}
            </li>
            <li>{result.categoryDescription}</li>
            <li>{result.recommendation}</li>
            <li>{result.applicabilityNote}</li>
          </ul>
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">{empty}</p>
      )}
    </div>
  );
}
