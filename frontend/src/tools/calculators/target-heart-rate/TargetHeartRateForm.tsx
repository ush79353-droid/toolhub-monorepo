'use client';

import { ZONE_META } from './calculation';
import { TargetHeartRateResults } from './TargetHeartRateResults';
import type {
  IntensityZone,
  TargetHeartRateFieldErrors,
  TargetHeartRateInput,
  TargetHeartRateResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: TargetHeartRateInput;
  errors: TargetHeartRateFieldErrors;
  result: TargetHeartRateResult | null;
  onChange: (input: TargetHeartRateInput) => void;
}

const ZONE_ORDER: IntensityZone[] = [
  'moderate',
  'fatBurning',
  'aerobic',
  'anaerobic',
  'redline',
];

export function TargetHeartRateForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<TargetHeartRateInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => e.preventDefault()}
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Karvonen target = resting + intensity × (maxHR − resting), with maxHR ≈
        220 − age. Educational estimate only — not exercise clearance.
      </p>

      <div>
        <label className={labelClass} htmlFor="thr-age">
          Age
        </label>
        <div className={shellClass}>
          <input
            id="thr-age"
            className={inputClass}
            inputMode="numeric"
            value={input.ageYears}
            onChange={(e) => set({ ageYears: e.target.value })}
            aria-invalid={Boolean(errors.ageYears)}
          />
          <span className="pr-3 text-xs text-muted-foreground">years</span>
        </div>
        {errors.ageYears ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.ageYears}
          </p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="thr-rest">
          Resting heart rate
        </label>
        <div className={shellClass}>
          <input
            id="thr-rest"
            className={inputClass}
            inputMode="numeric"
            value={input.restingBpm}
            onChange={(e) => set({ restingBpm: e.target.value })}
            aria-invalid={Boolean(errors.restingBpm)}
          />
          <span className="pr-3 text-xs text-muted-foreground">bpm</span>
        </div>
        {errors.restingBpm ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.restingBpm}
          </p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="thr-zone">
          Intensity of your exercise
        </label>
        <select
          id="thr-zone"
          className={selectClass}
          value={input.zone}
          onChange={(e) => {
            const zone = e.target.value as IntensityZone;
            set({
              zone,
              intensityPercent: String(ZONE_META[zone].defaultPct),
            });
          }}
        >
          {ZONE_ORDER.map((z) => (
            <option key={z} value={z}>
              {ZONE_META[z].label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="thr-pct">
          Intensity percentage
        </label>
        <div className={shellClass}>
          <input
            id="thr-pct"
            className={inputClass}
            inputMode="decimal"
            value={input.intensityPercent}
            onChange={(e) => set({ intensityPercent: e.target.value })}
            aria-invalid={Boolean(errors.intensityPercent)}
          />
          <span className="pr-3 text-xs text-muted-foreground">%</span>
        </div>
        {errors.intensityPercent ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.intensityPercent}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      <TargetHeartRateResults result={result} />
    </form>
  );
}
