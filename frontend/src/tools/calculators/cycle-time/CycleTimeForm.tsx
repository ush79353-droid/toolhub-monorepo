'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  CALC_MODE_LABELS,
  SOLVE_TARGET_LABELS,
  TIME_UNIT_LABELS,
  type CalcMode,
  type CycleTimeFieldErrors,
  type CycleTimeInput,
  type CycleTimeResult,
  type SolveTarget,
  type TimeUnit,
} from './types';
import { fromMinutes, roundN } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

interface Props {
  input: CycleTimeInput;
  errors: CycleTimeFieldErrors;
  result: CycleTimeResult | null;
  onChange: (next: CycleTimeInput) => void;
}

export function CycleTimeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CycleTimeInput>) =>
    onChange({ ...input, ...patch });

  const solved = (t: SolveTarget) =>
    input.calcMode === 'simple' && input.solveTarget === t;

  const displayTime = (): string => {
    if (solved('time') && result)
      return String(
        Number(
          fromMinutes(
            result.breakdown.netTimeMinutes,
            input.timeUnit
          ).toPrecision(8)
        )
      );
    return input.productionTime;
  };
  const displayUnits = (): string => {
    if (solved('quantity') && result) return String(result.breakdown.units);
    return input.unitsProduced;
  };
  const displayCycle = (): string => {
    if (solved('cycle') && result)
      return String(
        Number(
          fromMinutes(
            result.breakdown.cycleMinutes,
            input.cycleUnit
          ).toPrecision(8)
        )
      );
    if (input.calcMode === 'weekly' && result)
      return String(
        Number(
          fromMinutes(
            result.breakdown.cycleMinutes,
            input.cycleUnit
          ).toPrecision(8)
        )
      );
    return input.cycleTime;
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Average cycle time from production totals — not individual process
        timings or OEE.
      </p>

      <fieldset>
        <legend className={labelClass}>Calculation type</legend>
        <div className="flex flex-wrap gap-3">
          {(Object.keys(CALC_MODE_LABELS) as CalcMode[]).map((m) => (
            <label
              key={m}
              className="inline-flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="ct-mode"
                className="h-4 w-4"
                checked={input.calcMode === m}
                onChange={() => set({ calcMode: m })}
              />
              {CALC_MODE_LABELS[m]}
            </label>
          ))}
        </div>
      </fieldset>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      {input.calcMode === 'simple' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="ct-solve">
              Calculate
            </label>
            <select
              id="ct-solve"
              className={`${selectClass} w-full`}
              value={input.solveTarget}
              onChange={(e) =>
                set({ solveTarget: e.target.value as SolveTarget })
              }
            >
              {(Object.keys(SOLVE_TARGET_LABELS) as SolveTarget[]).map(
                (k) => (
                  <option key={k} value={k}>
                    {SOLVE_TARGET_LABELS[k]}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="ct-time">
              Available production time
              {solved('time') ? (
                <span className="text-xs font-normal text-muted-foreground">
                  (calculated)
                </span>
              ) : null}
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.productionTime}>
                <input
                  id="ct-time"
                  className={inputClass}
                  inputMode="decimal"
                  readOnly={solved('time')}
                  value={displayTime()}
                  onChange={(e) => {
                    if (!solved('time'))
                      set({ productionTime: e.target.value });
                  }}
                />
              </FieldShell>
              <select
                aria-label="Time unit"
                className={`${selectClass} w-32 shrink-0`}
                value={input.timeUnit}
                onChange={(e) =>
                  set({ timeUnit: e.target.value as TimeUnit })
                }
              >
                {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {TIME_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
            {errors.productionTime ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.productionTime}
              </p>
            ) : null}
          </div>

          <div>
            <label className={labelClass} htmlFor="ct-units">
              Units produced
              {solved('quantity') ? (
                <span className="text-xs font-normal text-muted-foreground">
                  (complete units)
                </span>
              ) : null}
            </label>
            <FieldShell error={errors.unitsProduced}>
              <input
                id="ct-units"
                className={inputClass}
                inputMode="numeric"
                readOnly={solved('quantity')}
                value={displayUnits()}
                onChange={(e) => {
                  if (!solved('quantity'))
                    set({ unitsProduced: e.target.value });
                }}
              />
            </FieldShell>
            {errors.unitsProduced ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.unitsProduced}
              </p>
            ) : null}
          </div>

          <div>
            <label className={labelClass} htmlFor="ct-cycle">
              Cycle time
              {solved('cycle') ? (
                <span className="text-xs font-normal text-muted-foreground">
                  (calculated)
                </span>
              ) : null}
              <InfoTooltip content="Average time per completed unit." />
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.cycleTime}>
                <input
                  id="ct-cycle"
                  className={inputClass}
                  inputMode="decimal"
                  readOnly={solved('cycle')}
                  value={displayCycle()}
                  onChange={(e) => {
                    if (!solved('cycle')) set({ cycleTime: e.target.value });
                  }}
                />
              </FieldShell>
              <select
                aria-label="Cycle time unit"
                className={`${selectClass} w-32 shrink-0`}
                value={input.cycleUnit}
                onChange={(e) =>
                  set({ cycleUnit: e.target.value as TimeUnit })
                }
              >
                {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {TIME_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </>
      ) : (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Weekly schedule
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Breaks and downtime are deducted from scheduled working time
            (excluded from net production time).
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {(
              [
                ['workingDays', 'Working days / week', errors.workingDays],
                ['hoursPerDay', 'Hours / day', errors.hoursPerDay],
                ['breakMinutes', 'Break minutes / day', errors.breakMinutes],
                [
                  'downtimeMinutes',
                  'Downtime minutes / day',
                  errors.downtimeMinutes,
                ],
                ['weeklyUnits', 'Weekly units produced', errors.weeklyUnits],
              ] as const
            ).map(([key, label, err]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`ct-${key}`}>
                  {label}
                </label>
                <FieldShell error={err}>
                  <input
                    id={`ct-${key}`}
                    className={inputClass}
                    inputMode="decimal"
                    value={input[key]}
                    onChange={(e) => set({ [key]: e.target.value })}
                  />
                </FieldShell>
                {err ? (
                  <p className="mt-1 text-xs text-rose-600">{err}</p>
                ) : null}
              </div>
            ))}
          </div>
          {result?.breakdown.weekly ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Net ≈ {roundN(result.breakdown.weekly.netMinutes, 2)} min · CT ≈{' '}
              {displayCycle()} {TIME_UNIT_LABELS[input.cycleUnit]}/unit
            </p>
          ) : null}
        </section>
      )}

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showTakt}
            onChange={(e) => set({ showTakt: e.target.checked })}
          />
          Takt time vs cycle time
        </label>
        {input.showTakt ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="ct-takt-t">
                Available production time
              </label>
              <div className="flex gap-2">
                <FieldShell error={errors.taktAvailableTime}>
                  <input
                    id="ct-takt-t"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.taktAvailableTime}
                    onChange={(e) =>
                      set({ taktAvailableTime: e.target.value })
                    }
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-28 shrink-0`}
                  value={input.taktTimeUnit}
                  onChange={(e) =>
                    set({ taktTimeUnit: e.target.value as TimeUnit })
                  }
                  aria-label="Takt time unit"
                >
                  {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {TIME_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="ct-demand">
                Customer demand (units)
              </label>
              <FieldShell error={errors.customerDemand}>
                <input
                  id="ct-demand"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.customerDemand}
                  onChange={(e) => set({ customerDemand: e.target.value })}
                />
              </FieldShell>
            </div>
          </div>
        ) : null}
      </section>

      <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-border"
          checked={input.showCapacity}
          onChange={(e) => set({ showCapacity: e.target.checked })}
        />
        Production capacity estimator (time ÷ cycle)
      </label>

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showImprove}
            onChange={(e) => set({ showImprove: e.target.checked })}
          />
          Cycle time improvement
        </label>
        {input.showImprove ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass}>Previous CT</label>
              <FieldShell error={errors.oldCycle}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.oldCycle}
                  onChange={(e) => set({ oldCycle: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass}>New CT</label>
              <FieldShell error={errors.newCycle}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.newCycle}
                  onChange={(e) => set({ newCycle: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass}>Unit</label>
              <select
                className={`${selectClass} w-full`}
                value={input.improveUnit}
                onChange={(e) =>
                  set({ improveUnit: e.target.value as TimeUnit })
                }
              >
                {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {TIME_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}
      </section>

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showPeriods}
            onChange={(e) => set({ showPeriods: e.target.checked })}
          />
          Compare production periods
        </label>
        {input.showPeriods ? (
          <div className="mt-3 space-y-2">
            {errors.periods ? (
              <p className="text-xs text-rose-600">{errors.periods}</p>
            ) : null}
            {input.periods.map((p, idx) => (
              <div key={p.id} className="grid gap-2 sm:grid-cols-4">
                <FieldShell>
                  <input
                    className={inputClass}
                    value={p.name}
                    onChange={(e) => {
                      const periods = [...input.periods];
                      periods[idx] = { ...p, name: e.target.value };
                      set({ periods });
                    }}
                    aria-label={`Period ${idx + 1} name`}
                  />
                </FieldShell>
                <FieldShell>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={p.time}
                    onChange={(e) => {
                      const periods = [...input.periods];
                      periods[idx] = { ...p, time: e.target.value };
                      set({ periods });
                    }}
                    aria-label={`Period ${idx + 1} time`}
                  />
                </FieldShell>
                <select
                  className={selectClass}
                  value={p.timeUnit}
                  onChange={(e) => {
                    const periods = [...input.periods];
                    periods[idx] = {
                      ...p,
                      timeUnit: e.target.value as TimeUnit,
                    };
                    set({ periods });
                  }}
                  aria-label={`Period ${idx + 1} unit`}
                >
                  {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {TIME_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
                <FieldShell>
                  <input
                    className={inputClass}
                    inputMode="numeric"
                    value={p.units}
                    onChange={(e) => {
                      const periods = [...input.periods];
                      periods[idx] = { ...p, units: e.target.value };
                      set({ periods });
                    }}
                    aria-label={`Period ${idx + 1} units`}
                  />
                </FieldShell>
              </div>
            ))}
            <p className="text-xs text-muted-foreground">
              Combined CT uses Σ time / Σ units (weighted), not an average of
              period CTs.
            </p>
          </div>
        ) : null}
      </section>
    </div>
  );
}
