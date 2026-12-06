'use client';

import {
  APPLICATION_OPTIONS,
  type RampApplication,
  type RampSlopeFieldErrors,
  type RampSlopeInput,
  type RampSlopeResult,
  type RampType,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: RampSlopeInput;
  errors: RampSlopeFieldErrors;
  result: RampSlopeResult | null;
  onChange: (input: RampSlopeInput) => void;
}

export function RampSlopeForm({ input, errors, result, onChange }: Props) {
  const setApplication = (application: RampApplication) => {
    const preset = APPLICATION_OPTIONS.find((o) => o.key === application);
    onChange({
      ...input,
      application,
      ratioN:
        preset?.ratioN != null ? String(preset.ratioN) : input.ratioN || '12',
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Ramp slope geometry with ADA-style ratio presets. Educational reference
        only — not a compliance certificate.
      </p>

      <div>
        <label className={labelClass} htmlFor="rs-app">
          Application
        </label>
        <div className={shellClass}>
          <select
            id="rs-app"
            className={`${inputClass} appearance-none`}
            value={input.application}
            onChange={(e) =>
              setApplication(e.target.value as RampApplication)
            }
          >
            {APPLICATION_OPTIONS.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>Ramp type</legend>
        <div className="space-y-2">
          {(
            [
              ['straight', 'Straight'],
              ['dogleg', '90° turn (dog-leg)'],
              ['switchback', '180° turn (switchback)'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="rs-type"
                checked={input.rampType === value}
                onChange={() =>
                  onChange({ ...input, rampType: value as RampType })
                }
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="rs-rise">
          Rise
        </label>
        <div className={shellClass}>
          <input
            id="rs-rise"
            className={inputClass}
            inputMode="decimal"
            value={input.riseCm}
            onChange={(e) => onChange({ ...input, riseCm: e.target.value })}
            aria-invalid={Boolean(errors.riseCm)}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.riseCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.riseCm}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="rs-ratio">
          Rise-to-run ratio (1:n)
        </label>
        <div className={shellClass}>
          <span className="px-3 text-sm text-muted-foreground">1 :</span>
          <input
            id="rs-ratio"
            className={inputClass}
            inputMode="decimal"
            value={input.ratioN}
            onChange={(e) =>
              onChange({
                ...input,
                application: 'custom',
                ratioN: e.target.value,
              })
            }
            aria-invalid={Boolean(errors.ratioN)}
            autoComplete="off"
          />
        </div>
        {errors.ratioN ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ratioN}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Slope angle</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.angleDeg}°` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Elevation grade</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.gradePercent}%` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Run</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.runM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Ramp length</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.rampLengthM} m` : '—'}
          </span>
        </div>
      </div>

      {result && result.runs.length > 1 ? (
        <div className="rounded-xl border border-border px-3 py-2 text-sm">
          <p className="mb-2 font-medium text-accent">Per-run details</p>
          {result.runs.map((run, i) => (
            <p key={i} className="text-muted-foreground">
              Run {i + 1}: rise {run.riseM} m, run {run.runM} m, length{' '}
              {run.lengthM} m
            </p>
          ))}
        </div>
      ) : null}

      {result?.landingNote ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {result.landingNote}
        </p>
      ) : null}
    </div>
  );
}
