'use client';

import { CATALOG_STATIONS } from './catalog';
import {
  DEPTH_UNITS,
  GUIDANCE_NOTE,
  type CalcMode,
  type Coverage,
  type DepthUnit,
  type TempUnit,
  type WcFieldErrors,
  type WhiteChristmasInput,
  type WhiteChristmasResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-sky-200/80 bg-sky-50/60 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: WhiteChristmasInput;
  errors: WcFieldErrors;
  result: WhiteChristmasResult | null;
  onChange: (next: WhiteChristmasInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

const COVERAGE_OPTIONS: { value: Coverage; label: string }[] = [
  { value: 'full', label: 'Full coverage' },
  { value: 'partial', label: 'Partial coverage' },
  { value: 'none', label: 'No snow cover' },
  { value: 'unknown', label: 'Unknown' },
];

export function WhiteChristmasForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<WhiteChristmasInput>) =>
    onChange({ ...input, ...partial });

  const useManual =
    input.useCustomCounts || input.stationId === 'custom';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Choose your calculator mode
        </h3>
        <div className="mt-2 space-y-2 text-sm text-accent">
          <label className="flex items-start gap-2">
            <input
              type="radio"
              className="mt-1"
              checked={input.mode === 'historical'}
              onChange={() => patch({ mode: 'historical' as CalcMode })}
            />
            <span>
              <span className="font-medium">
                Historical White Christmas probability
              </span>
              <span className="block text-xs text-muted-foreground">
                Estimate likelihood from published Dec 25 snow-on-ground
                observations (or your own counts).
              </span>
            </span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="radio"
              className="mt-1"
              checked={input.mode === 'custom'}
              onChange={() => patch({ mode: 'custom' as CalcMode })}
            />
            <span>
              <span className="font-medium">Custom snow conditions</span>
              <span className="block text-xs text-muted-foreground">
                Enter depth, coverage, and temperature to test a definition —
                not a forecast.
              </span>
            </span>
          </label>
        </div>
      </div>

      {input.mode === 'historical' ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Where do you want to check?
          </h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="wc-station">
                Catalog station
              </label>
              <select
                id="wc-station"
                className={selectClass}
                value={input.stationId}
                onChange={(e) => {
                  const id = e.target.value;
                  patch({
                    stationId: id,
                    useCustomCounts: id === 'custom',
                  });
                }}
              >
                {CATALOG_STATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <FieldError message={errors.stationId} />
            </div>

            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={useManual}
                onChange={(e) =>
                  patch({
                    useCustomCounts: e.target.checked,
                    stationId: e.target.checked
                      ? 'custom'
                      : input.stationId === 'custom'
                        ? 'minneapolis-st-paul'
                        : input.stationId,
                  })
                }
              />
              Enter my own qualifying / valid year counts
            </label>

            {useManual ? (
              <div className="space-y-3">
                <div>
                  <label className={labelClass} htmlFor="wc-loc">
                    Location label
                  </label>
                  <input
                    id="wc-loc"
                    className={inputClass}
                    value={input.customLocationLabel}
                    onChange={(e) =>
                      patch({ customLocationLabel: e.target.value })
                    }
                    placeholder="City, region, country"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass} htmlFor="wc-qual">
                      Qualifying Christmases
                    </label>
                    <input
                      id="wc-qual"
                      className={inputClass}
                      value={input.customQualifying}
                      onChange={(e) =>
                        patch({ customQualifying: e.target.value })
                      }
                      inputMode="numeric"
                    />
                    <FieldError message={errors.customQualifying} />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="wc-valid">
                      Valid observed years
                    </label>
                    <input
                      id="wc-valid"
                      className={inputClass}
                      value={input.customValid}
                      onChange={(e) =>
                        patch({ customValid: e.target.value })
                      }
                      inputMode="numeric"
                    />
                    <FieldError message={errors.customValid} />
                  </div>
                </div>
                <div>
                  <label className={labelClass} htmlFor="wc-period">
                    Historical period label
                  </label>
                  <input
                    id="wc-period"
                    className={inputClass}
                    value={input.customPeriodLabel}
                    onChange={(e) =>
                      patch({ customPeriodLabel: e.target.value })
                    }
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Do not count missing observations as snow-free days. Only
                  years with usable Dec 25 snow-depth records belong in
                  &quot;valid.&quot;
                </p>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Snow coverage definition
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Definitions vary by country and meteorological office. Catalog
          Minnesota stations use ≥1 inch of snow on the ground (not
          necessarily fresh snowfall that day).
        </p>
        <div className="mt-3 grid grid-cols-[1fr_5.5rem] gap-2">
          <div>
            <label className={labelClass} htmlFor="wc-thr">
              Depth threshold
            </label>
            <input
              id="wc-thr"
              className={inputClass}
              value={input.thresholdValue}
              onChange={(e) => patch({ thresholdValue: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.thresholdValue} />
          </div>
          <div>
            <label className={labelClass} htmlFor="wc-thr-u">
              Unit
            </label>
            <select
              id="wc-thr-u"
              className={selectClass}
              value={input.thresholdUnit}
              onChange={(e) =>
                patch({ thresholdUnit: e.target.value as DepthUnit })
              }
            >
              {DEPTH_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/40"
            onClick={() =>
              patch({ thresholdValue: '1', thresholdUnit: 'in' })
            }
          >
            ≥1 inch
          </button>
          <button
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/40"
            onClick={() =>
              patch({ thresholdValue: '2.5', thresholdUnit: 'cm' })
            }
          >
            ≥2.5 cm
          </button>
        </div>
      </div>

      {input.mode === 'custom' ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Enter your snow conditions
          </h3>
          <div className="mt-3 space-y-3">
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <div>
                <label className={labelClass} htmlFor="wc-depth">
                  Snow depth on ground
                </label>
                <input
                  id="wc-depth"
                  className={inputClass}
                  value={input.snowDepth}
                  onChange={(e) => patch({ snowDepth: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.snowDepth} />
              </div>
              <div>
                <label className={labelClass} htmlFor="wc-depth-u">
                  Unit
                </label>
                <select
                  id="wc-depth-u"
                  className={selectClass}
                  value={input.snowDepthUnit}
                  onChange={(e) =>
                    patch({ snowDepthUnit: e.target.value as DepthUnit })
                  }
                >
                  {DEPTH_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <div>
                <label className={labelClass} htmlFor="wc-fresh">
                  Fresh snowfall (optional)
                </label>
                <input
                  id="wc-fresh"
                  className={inputClass}
                  value={input.freshSnowfall}
                  onChange={(e) => patch({ freshSnowfall: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.freshSnowfall} />
                <p className="mt-1 text-xs text-muted-foreground">
                  Shown separately — not the same as existing snow depth.
                </p>
              </div>
              <div>
                <label className={labelClass} htmlFor="wc-fresh-u">
                  Unit
                </label>
                <select
                  id="wc-fresh-u"
                  className={selectClass}
                  value={input.freshUnit}
                  onChange={(e) =>
                    patch({ freshUnit: e.target.value as DepthUnit })
                  }
                >
                  {DEPTH_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>Snow coverage</label>
              <div className="space-y-1.5 text-sm">
                {COVERAGE_OPTIONS.map((o) => (
                  <label key={o.value} className="flex items-center gap-2">
                    <input
                      type="radio"
                      checked={input.coverage === o.value}
                      onChange={() => patch({ coverage: o.value })}
                    />
                    {o.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <div>
                <label className={labelClass} htmlFor="wc-temp">
                  Temperature (optional)
                </label>
                <input
                  id="wc-temp"
                  className={inputClass}
                  value={input.temperature}
                  onChange={(e) => patch({ temperature: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.temperature} />
              </div>
              <div>
                <label className={labelClass} htmlFor="wc-temp-u">
                  Unit
                </label>
                <select
                  id="wc-temp-u"
                  className={selectClass}
                  value={input.tempUnit}
                  onChange={(e) =>
                    patch({ tempUnit: e.target.value as TempUnit })
                  }
                >
                  <option value="C">°C</option>
                  <option value="F">°F</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass} htmlFor="wc-obs">
                Observation date (optional)
              </label>
              <input
                id="wc-obs"
                type="date"
                className={inputClass}
                value={input.observationDate}
                onChange={(e) =>
                  patch({ observationDate: e.target.value })
                }
              />
            </div>
          </div>
        </div>
      ) : null}

      {result?.mode === 'historical' && result.historical ? (
        <div className={outClass}>
          <h3 className="text-sm font-semibold text-accent">
            White Christmas probability
          </h3>
          {result.historical.dataAvailable ? (
            <>
              <p className="mt-2 text-3xl font-semibold tabular-nums text-sky-800">
                {result.historical.probabilityPercent.toFixed(1)}%
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Historical frequency — not a guaranteed forecast
              </p>
              <div className="mt-3">
                <Stat
                  label="Location"
                  value={result.historical.locationLabel}
                />
                <Stat label="Period" value={result.historical.periodLabel} />
                <Stat
                  label="Threshold"
                  value={result.historical.thresholdLabel}
                />
                <Stat
                  label="Qualifying / valid"
                  value={`${result.historical.qualifyingYears} / ${result.historical.validYears}`}
                />
                <Stat label="Source" value={result.historical.source} />
              </div>
              {result.historical.sourceUrl ? (
                <p className="mt-2 text-xs">
                  <a
                    href={result.historical.sourceUrl}
                    className="text-primary underline-offset-2 hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View source
                  </a>
                </p>
              ) : null}
              {result.historical.reconstructionNote ? (
                <p className="mt-2 text-xs text-amber-900">
                  {result.historical.reconstructionNote}
                </p>
              ) : null}
            </>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground" role="status">
              {result.historical.unavailableReason ??
                'Historical data unavailable for these inputs.'}
            </p>
          )}
        </div>
      ) : null}

      {result?.mode === 'custom' && result.custom ? (
        <div className={outClass}>
          <h3 className="text-sm font-semibold text-accent">
            Snow conditions result
          </h3>
          <p className="mt-2 text-lg font-semibold text-sky-800">
            {result.custom.status === 'qualifies'
              ? 'Qualifies as a White Christmas'
              : result.custom.status === 'does-not-qualify'
                ? 'Does not qualify'
                : 'Insufficient information'}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {result.custom.statusText}
          </p>
          <div className="mt-3">
            <Stat
              label="Threshold"
              value={result.custom.thresholdLabel}
            />
            <Stat
              label="Snow depth"
              value={
                result.custom.snowDepthCm != null
                  ? `${result.custom.snowDepthCm.toFixed(2)} cm`
                  : '—'
              }
            />
            <Stat
              label="Fresh snowfall"
              value={
                result.custom.freshSnowfallCm != null
                  ? `${result.custom.freshSnowfallCm.toFixed(2)} cm`
                  : '—'
              }
            />
            <Stat label="Coverage" value={result.custom.coverage} />
            <Stat
              label="Temperature"
              value={
                result.custom.temperatureC != null
                  ? `${result.custom.temperatureC.toFixed(1)} °C`
                  : '—'
              }
            />
            {result.custom.observationDate ? (
              <Stat
                label="Observation date"
                value={result.custom.observationDate}
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
