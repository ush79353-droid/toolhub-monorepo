'use client';

import { TIME_UNITS, type DripFaucetFieldErrors, type DripFaucetInput, type DripFaucetResult, type TimeUnit } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: DripFaucetInput;
  errors: DripFaucetFieldErrors;
  result: DripFaucetResult | null;
  onChange: (input: DripFaucetInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DripFaucetForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DripFaucetInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="df-faucets">
            Number of leaking faucets
          </label>
          <div className={shellClass}>
            <input
              id="df-faucets"
              className={inputClass}
              inputMode="decimal"
              value={input.faucetCount}
              onChange={(e) => set({ faucetCount: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="df-rate">
            Drips from one faucet
          </label>
          <div className={shellClass}>
            <input
              id="df-rate"
              className={inputClass}
              inputMode="decimal"
              value={input.dripsPerMinute}
              onChange={(e) => set({ dripsPerMinute: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              /min
            </span>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="df-time">
              Time period
            </label>
            <div className={shellClass}>
              <input
                id="df-time"
                className={inputClass}
                inputMode="decimal"
                value={input.timeValue}
                onChange={(e) => set({ timeValue: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="df-unit">
              Unit
            </label>
            <select
              id="df-unit"
              className={selectClass}
              value={input.timeUnit}
              onChange={(e) => set({ timeUnit: e.target.value as TimeUnit })}
            >
              {TIME_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {result ? (
        <div className={sectionClass}>
          <div>
            <p className={labelClass}>Number of drips</p>
            <div className={readClass}>
              {result.dripCount.toLocaleString()}
            </div>
          </div>
          <div>
            <p className={labelClass}>Wasted water</p>
            <div className={readClass}>
              <span className="flex-1">{result.wastedWaterL}</span>
              <span className="text-xs text-muted-foreground">L</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Number of potential baths</p>
            <div className={readClass}>{result.potentialBaths}</div>
          </div>
          <p className="text-sm text-accent">{result.interpretation}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : null}

      <FieldError message={errors.form} />
    </div>
  );
}
