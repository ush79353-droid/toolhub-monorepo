'use client';

import { formatNum } from './calculation';
import {
  DEMAND_UNITS,
  GUIDANCE_NOTE,
  TIME_UNITS,
  type DemandUnit,
  type TaktFieldErrors,
  type TaktMode,
  type TaktTimeInput,
  type TaktTimeResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: TaktTimeInput;
  errors: TaktFieldErrors;
  result: TaktTimeResult | null;
  onChange: (next: TaktTimeInput) => void;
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

const MODES: { id: TaktMode; label: string; hint: string }[] = [
  {
    id: 'simple',
    label: 'Simple takt time',
    hint: 'Production interval for a period and customer demand.',
  },
  {
    id: 'batch',
    label: 'Batch production takt time',
    hint: 'Time per unit and per batch from demand and batch size.',
  },
  {
    id: 'weekly',
    label: 'Weekly takt time',
    hint: 'Weekly pace from daily hours, breaks, and working days.',
  },
];

export function TaktTimeForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<TaktTimeInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Calculate</h3>
        <div className="mt-3 space-y-2">
          {MODES.map((m) => (
            <label
              key={m.id}
              className="flex cursor-pointer gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-1"
                checked={input.mode === m.id}
                onChange={() => patch({ mode: m.id })}
              />
              <span>
                <span className="font-medium">{m.label}</span>
                <span className="block text-xs text-muted-foreground">
                  {m.hint}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {input.mode === 'weekly' ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Weekly schedule
          </h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="takt-daily">
                Daily production hours
              </label>
              <input
                id="takt-daily"
                className={inputClass}
                value={input.dailyHours}
                onChange={(e) => patch({ dailyHours: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.dailyHours} />
            </div>
            <div>
              <label className={labelClass} htmlFor="takt-break">
                Break / non-production hours (per day)
              </label>
              <input
                id="takt-break"
                className={inputClass}
                value={input.breakHours}
                onChange={(e) => patch({ breakHours: e.target.value })}
                inputMode="decimal"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Excluded from available productive time.
              </p>
              <FieldError message={errors.breakHours} />
            </div>
            <div>
              <label className={labelClass} htmlFor="takt-days">
                Working days per week
              </label>
              <input
                id="takt-days"
                className={inputClass}
                value={input.workingDays}
                onChange={(e) => patch({ workingDays: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.workingDays} />
            </div>
            <div className="grid grid-cols-[1fr_6rem] gap-2">
              <div>
                <label className={labelClass} htmlFor="takt-wd">
                  Weekly consumer demand
                </label>
                <input
                  id="takt-wd"
                  className={inputClass}
                  value={input.weeklyDemand}
                  onChange={(e) => patch({ weeklyDemand: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.weeklyDemand} />
              </div>
              <div>
                <label className={labelClass} htmlFor="takt-du-w">
                  Unit
                </label>
                <select
                  id="takt-du-w"
                  className={selectClass}
                  value={input.demandUnit}
                  onChange={(e) =>
                    patch({ demandUnit: e.target.value as DemandUnit })
                  }
                >
                  {DEMAND_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Inputs</h3>
          <div className="mt-3 space-y-3">
            <div className="grid grid-cols-[1fr_6rem] gap-2">
              <div>
                <label className={labelClass} htmlFor="takt-time">
                  Available production time
                </label>
                <input
                  id="takt-time"
                  className={inputClass}
                  value={input.availableTime}
                  onChange={(e) => patch({ availableTime: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.availableTime} />
              </div>
              <div>
                <label className={labelClass} htmlFor="takt-tu">
                  Unit
                </label>
                <select
                  id="takt-tu"
                  className={selectClass}
                  value={input.timeUnit}
                  onChange={(e) =>
                    patch({ timeUnit: e.target.value as TimeUnit })
                  }
                >
                  {TIME_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-[1fr_6rem] gap-2">
              <div>
                <label className={labelClass} htmlFor="takt-demand">
                  Consumer demand
                </label>
                <input
                  id="takt-demand"
                  className={inputClass}
                  value={input.demand}
                  onChange={(e) => patch({ demand: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.demand} />
              </div>
              <div>
                <label className={labelClass} htmlFor="takt-du">
                  Unit
                </label>
                <select
                  id="takt-du"
                  className={selectClass}
                  value={input.demandUnit}
                  onChange={(e) =>
                    patch({ demandUnit: e.target.value as DemandUnit })
                  }
                >
                  {DEMAND_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {input.mode === 'batch' ? (
              <div>
                <label className={labelClass} htmlFor="takt-batch">
                  Batch size
                </label>
                <input
                  id="takt-batch"
                  className={inputClass}
                  value={input.batchSize}
                  onChange={(e) => patch({ batchSize: e.target.value })}
                  inputMode="decimal"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Units per batch. Fractional batch counts are rounded up.
                </p>
                <FieldError message={errors.batchSize} />
              </div>
            ) : null}
          </div>
        </div>
      )}

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Takt time</h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter valid production time and demand to see takt time.
          </p>
        ) : (
          <>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-accent">
              {formatNum(result.displayValue)}
            </p>
            <p className="text-sm text-muted-foreground">
              {result.displayUnit}/{result.demandUnit.replace(/s$/, '') || 'unit'}
            </p>
            <div className="mt-3">
              <p className="mb-1 text-xs font-medium text-accent">
                Calculation breakdown
              </p>
              <Stat label="Mode" value={result.mode} />
              <Stat
                label="Available time"
                value={`${formatNum(result.availableSeconds)} seconds`}
              />
              <Stat
                label="Demand"
                value={`${formatNum(result.demand)} ${result.demandUnit}`}
              />
              {result.mode === 'batch' && result.batchesRequiredCeil != null ? (
                <>
                  <Stat
                    label="Batches (exact)"
                    value={formatNum(result.batchesRequiredExact!)}
                  />
                  <Stat
                    label="Batches (ceil)"
                    value={String(result.batchesRequiredCeil)}
                  />
                  <Stat
                    label="Takt per batch"
                    value={`${formatNum(result.taktSecondsPerBatch!)} s/batch`}
                  />
                </>
              ) : null}
              {result.mode === 'weekly' &&
              result.weeklyAvailableHours != null ? (
                <Stat
                  label="Weekly productive hours"
                  value={formatNum(result.weeklyAvailableHours)}
                />
              ) : null}
              <Stat label="Formula" value={result.formulaText} />
              <Stat label="Takt (exact)" value={`${formatNum(result.taktSecondsPerUnit)} s/unit`} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
