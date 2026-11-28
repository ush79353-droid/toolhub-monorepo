'use client';

import type {
  AgeUnit,
  HeightUnit,
  PediatricBloodPressureFieldErrors,
  PediatricBloodPressureInput,
  PediatricBloodPressureResult,
  Sex,
} from './types';
import { categoryLabel } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: PediatricBloodPressureInput;
  errors: PediatricBloodPressureFieldErrors;
  result: PediatricBloodPressureResult | null;
  onChange: (input: PediatricBloodPressureInput) => void;
}

function fmtPct(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

export function PediatricBloodPressureForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<PediatricBloodPressureInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational AAP 2017 pediatric BP percentiles by age, sex, and height.
        Not a clinical diagnosis.
      </p>

      <section className={sectionClass} aria-label="Child measurements">
        <div>
          <label className={labelClass} htmlFor="pbp-age">
            Age
          </label>
          <div className="flex gap-2">
            <input
              id="pbp-age"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.ageRaw}
              onChange={(e) => set({ ageRaw: e.target.value })}
            />
            <select
              aria-label="Age unit"
              className={selectClass}
              value={input.ageUnit}
              onChange={(e) =>
                set({ ageUnit: e.target.value as AgeUnit })
              }
            >
              <option value="mos">mos</option>
              <option value="years">years</option>
            </select>
          </div>
          {errors.ageRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.ageRaw}</p>
          ) : null}
        </div>

        <fieldset>
          <legend className={labelClass}>Sex</legend>
          <div className="flex flex-wrap gap-4 pt-1">
            {(['female', 'male'] as const).map((s) => (
              <label
                key={s}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="pbp-sex"
                  checked={input.sex === s}
                  onChange={() => set({ sex: s as Sex })}
                />
                {s === 'female' ? 'Female' : 'Male'}
              </label>
            ))}
          </div>
          {errors.sex ? (
            <p className="mt-1 text-xs text-destructive">{errors.sex}</p>
          ) : null}
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="pbp-height">
            Height
          </label>
          <div className="flex gap-2">
            <input
              id="pbp-height"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.heightRaw}
              onChange={(e) => set({ heightRaw: e.target.value })}
            />
            <select
              aria-label="Height unit"
              className={selectClass}
              value={input.heightUnit}
              onChange={(e) =>
                set({ heightUnit: e.target.value as HeightUnit })
              }
            >
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>
          {errors.heightRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.heightRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="pbp-sbp">
            Systolic BP
          </label>
          <div className="relative">
            <input
              id="pbp-sbp"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.systolicRaw}
              onChange={(e) => set({ systolicRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              mmHg
            </span>
          </div>
          {errors.systolicRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.systolicRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="pbp-dbp">
            Diastolic BP
          </label>
          <div className="relative">
            <input
              id="pbp-dbp"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.diastolicRaw}
              onChange={(e) => set({ diastolicRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              mmHg
            </span>
          </div>
          {errors.diastolicRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.diastolicRaw}</p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Results">
        <div>
          <p className={labelClass}>Systolic percentile</p>
          <div className={resultBox} aria-live="polite">
            {result ? `${fmtPct(result.systolic.percentile)}th` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Diastolic percentile</p>
          <div className={resultBox} aria-live="polite">
            {result ? `${fmtPct(result.diastolic.percentile)}th` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Overall category</p>
          <div className={resultBox} aria-live="polite">
            {result ? categoryLabel(result.overallCategory) : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Height ≈ {fmtPct(result.heightPercentile)}th (AAP column{' '}
              {result.heightBin}
              th). Method: {result.classificationMethod}. SBP P90/P95:{' '}
              {result.systolic.p90}/{result.systolic.p95}; DBP P90/P95:{' '}
              {result.diastolic.p90}/{result.diastolic.p95}.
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
