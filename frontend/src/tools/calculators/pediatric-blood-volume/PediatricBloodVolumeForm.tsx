'use client';

import { AGE_GROUP_FACTORS } from './calculation';
import type {
  AgeGroup,
  PediatricBloodVolumeFieldErrors,
  PediatricBloodVolumeInput,
  PediatricBloodVolumeResult,
  WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: PediatricBloodVolumeInput;
  errors: PediatricBloodVolumeFieldErrors;
  result: PediatricBloodVolumeResult | null;
  onChange: (input: PediatricBloodVolumeInput) => void;
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

const AGE_OPTIONS: { value: AgeGroup; label: string }[] = [
  { value: 'premature', label: 'premature infant' },
  { value: 'infant_lt_3mo', label: 'baby younger than 3 months' },
  { value: 'child_gt_3mo', label: 'child (older than 3 months)' },
  { value: 'adolescent_male', label: 'male adolescent' },
  { value: 'adolescent_female', label: 'female adolescent' },
];

export function PediatricBloodVolumeForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<PediatricBloodVolumeInput>) =>
    onChange({ ...input, ...patch });
  const factor = AGE_GROUP_FACTORS[input.ageGroup].mlPerKg;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational weight × age-factor blood volume. Not a measured volume or
        transfusion prescription.
      </p>

      <section className={sectionClass} aria-label="Inputs">
        <div>
          <label className={labelClass} htmlFor="pbv-weight">
            Weight
          </label>
          <div className="flex gap-2">
            <input
              id="pbv-weight"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.weightRaw}
              onChange={(e) => set({ weightRaw: e.target.value })}
            />
            <select
              aria-label="Weight unit"
              className={`${selectClass} w-auto`}
              value={input.weightUnit}
              onChange={(e) =>
                set({ weightUnit: e.target.value as WeightUnit })
              }
            >
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
          {errors.weightRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.weightRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="pbv-age">
            Age group
          </label>
          <select
            id="pbv-age"
            className={selectClass}
            value={input.ageGroup}
            onChange={(e) => set({ ageGroup: e.target.value as AgeGroup })}
          >
            {AGE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">
            Factor for this group: {factor} mL/kg.
          </p>
        </div>

        <div>
          <p className={labelClass}>Blood volume</p>
          <div className={resultBox} aria-live="polite">
            {result ? `${fmt(result.volumeMl)} mL` : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {result.formulaNote} {result.rangeNote}
            </p>
          ) : null}
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        ) : null}
      </section>
    </form>
  );
}
