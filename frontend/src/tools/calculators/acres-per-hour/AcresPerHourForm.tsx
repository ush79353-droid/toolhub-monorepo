'use client';

import type {
  AcresPerHourFieldErrors,
  AcresPerHourInput,
  AcresPerHourResult,
  AreaRateUnit,
  PlotAreaUnit,
  SpeedUnit,
  TimeUnit,
  WidthUnit,
} from './types';
import {
  AREA_RATE_UNITS,
  PLOT_AREA_UNITS,
  SPEED_UNITS,
  TIME_UNITS,
  WIDTH_UNITS,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: AcresPerHourInput;
  errors: AcresPerHourFieldErrors;
  result: AcresPerHourResult | null;
  onChange: (input: AcresPerHourInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function AcresPerHourForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AcresPerHourInput>) =>
    onChange({ ...input, ...patch });

  const rateLabel =
    AREA_RATE_UNITS.find((u) => u.id === input.areaRateUnit)?.label ??
    input.areaRateUnit;
  const timeLabel =
    TIME_UNITS.find((u) => u.id === input.timeUnit)?.label ?? input.timeUnit;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Effective coverage = tool width × speed × (1 − overlap). Default
        overlap is 10%. Open Mowing time for finish duration.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Coverage rate</p>

        <div>
          <label className={labelClass} htmlFor="aph-width">
            Tool&apos;s width
          </label>
          <div className={shellClass}>
            <input
              id="aph-width"
              className={inputClass}
              inputMode="decimal"
              value={input.width}
              onChange={(e) => set({ width: e.target.value })}
              aria-invalid={Boolean(errors.width)}
              autoComplete="off"
            />
            <select
              className={selectClass}
              aria-label="Width unit"
              value={input.widthUnit}
              onChange={(e) =>
                set({ widthUnit: e.target.value as WidthUnit })
              }
            >
              {WIDTH_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.width} />
        </div>

        <div>
          <label className={labelClass} htmlFor="aph-speed">
            Speed
          </label>
          <div className={shellClass}>
            <input
              id="aph-speed"
              className={inputClass}
              inputMode="decimal"
              value={input.speed}
              onChange={(e) => set({ speed: e.target.value })}
              aria-invalid={Boolean(errors.speed)}
              autoComplete="off"
            />
            <select
              className={selectClass}
              aria-label="Speed unit"
              value={input.speedUnit}
              onChange={(e) =>
                set({ speedUnit: e.target.value as SpeedUnit })
              }
            >
              {SPEED_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.speed} />
        </div>

        <div>
          <p className={labelClass}>Area per hour</p>
          <div className={shellClass}>
            <div className={`${readClass} flex-1 border-0 bg-transparent px-3`}>
              <span>
                {result ? result.areaRateDisplay.toFixed(4) : '—'}
              </span>
            </div>
            <select
              className={selectClass}
              aria-label="Area per hour unit"
              value={input.areaRateUnit}
              onChange={(e) =>
                set({ areaRateUnit: e.target.value as AreaRateUnit })
              }
            >
              {AREA_RATE_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Display unit: {rateLabel}
          </p>
        </div>
      </div>

      <details
        className={sectionClass}
        open={input.mowingOpen}
        onToggle={(e) =>
          set({ mowingOpen: (e.target as HTMLDetailsElement).open })
        }
      >
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Mowing time
        </summary>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="aph-plot">
              Plot area
            </label>
            <div className={shellClass}>
              <input
                id="aph-plot"
                className={inputClass}
                inputMode="decimal"
                value={input.plotArea}
                onChange={(e) => set({ plotArea: e.target.value })}
                aria-invalid={Boolean(errors.plotArea)}
                autoComplete="off"
              />
              <select
                className={selectClass}
                aria-label="Plot area unit"
                value={input.plotAreaUnit}
                onChange={(e) =>
                  set({ plotAreaUnit: e.target.value as PlotAreaUnit })
                }
              >
                {PLOT_AREA_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.plotArea} />
          </div>

          <div>
            <p className={labelClass}>Time to complete</p>
            <div className={shellClass}>
              <div
                className={`${readClass} flex-1 border-0 bg-transparent px-3`}
              >
                <span>
                  {result?.timeDisplay != null
                    ? result.timeDisplay.toFixed(4)
                    : '—'}
                </span>
              </div>
              <select
                className={selectClass}
                aria-label="Time unit"
                value={input.timeUnit}
                onChange={(e) =>
                  set({ timeUnit: e.target.value as TimeUnit })
                }
              >
                {TIME_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{timeLabel}</p>
          </div>
        </div>
      </details>

      <details
        className={sectionClass}
        open={input.overlapOpen}
        onToggle={(e) =>
          set({ overlapOpen: (e.target as HTMLDetailsElement).open })
        }
      >
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Overlapping area
        </summary>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="aph-overlap">
              Overlap
            </label>
            <div className={shellClass}>
              <input
                id="aph-overlap"
                className={inputClass}
                inputMode="decimal"
                value={input.overlapPercent}
                onChange={(e) => set({ overlapPercent: e.target.value })}
                aria-invalid={Boolean(errors.overlapPercent)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                %
              </span>
            </div>
            <FieldError message={errors.overlapPercent} />
            <p className="mt-1 text-xs text-muted-foreground">
              Default 10%. Set 0 if passes do not overlap.
            </p>
          </div>
        </div>
      </details>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
