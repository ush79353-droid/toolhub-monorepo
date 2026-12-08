'use client';

import * as React from 'react';
import type {
  WaterDemandFieldErrors,
  WaterDemandInput,
  WaterDemandResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: WaterDemandInput;
  errors: WaterDemandFieldErrors;
  result: WaterDemandResult | null;
  onChange: (input: WaterDemandInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function Read({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function WaterDemandForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<WaterDemandInput>) =>
    onChange({ ...input, ...patch });
  const [showMore, setShowMore] = React.useState(false);

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <Num
          id="wd-pop"
          label="Population size"
          value={input.population}
          unit="people"
          error={errors.population}
          onChange={(population) => set({ population })}
        />
        <Num
          id="wd-cap"
          label="Water requirement per capita"
          value={input.waterPerCapitaLPerDay}
          unit="L/day"
          error={errors.waterPerCapitaLPerDay}
          onChange={(waterPerCapitaLPerDay) => set({ waterPerCapitaLPerDay })}
        />
        <button
          type="button"
          className="text-xs font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => setShowMore((v) => !v)}
        >
          {showMore ? 'Hide' : 'Show'} additional parameters
        </button>
        {showMore ? (
          <>
            <Num
              id="wd-all"
              label="Allowance factor"
              value={input.allowanceFactor}
              unit="×"
              error={errors.allowanceFactor}
              onChange={(allowanceFactor) => set({ allowanceFactor })}
            />
            <Num
              id="wd-md"
              label="Max-day ratio"
              value={input.maxDayRatio}
              unit="×"
              error={errors.maxDayRatio}
              onChange={(maxDayRatio) => set({ maxDayRatio })}
            />
            <Num
              id="wd-ph"
              label="Peak-hour ratio"
              value={input.peakHourRatio}
              unit="×"
              error={errors.peakHourRatio}
              onChange={(peakHourRatio) => set({ peakHourRatio })}
            />
          </>
        ) : null}
      </div>

      <div className={sectionClass}>
        <Read
          label="Average water demand"
          value={result ? String(result.averageLPerDay) : '—'}
          unit="L/day"
        />
        <Read
          label="Maximum water demand"
          value={result ? String(result.maximumLPerDay) : '—'}
          unit="L/day"
        />
        <Read
          label="Peak water demand"
          value={result ? String(result.peakLPerSec) : '—'}
          unit="L/s"
        />
        {result ? (
          <p className="text-sm text-accent">{result.interpretation}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {result?.disclaimer ??
            'Planning estimate — local design standards may differ.'}
        </p>
      </div>
    </div>
  );
}
