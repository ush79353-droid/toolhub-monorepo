'use client';

import { CPD_OPTIONS, TIME_OPTIONS } from './calculation';
import type {
  CigarettesPerDay,
  HsiFieldErrors,
  HsiInput,
  HsiResult,
  TimeToFirst,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: HsiInput;
  errors: HsiFieldErrors;
  result: HsiResult | null;
  onChange: (input: HsiInput) => void;
}

export function HsiForm({ input, result, onChange }: FormProps) {
  const set = (patch: Partial<HsiInput>) => onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="HSI questions">
        <div>
          <label className={labelClass} htmlFor="hsi-time">
            How soon after you wake up do you have your first cigarette?
          </label>
          <select
            id="hsi-time"
            className={selectClass}
            value={input.timeToFirst}
            onChange={(e) =>
              set({ timeToFirst: e.target.value as TimeToFirst })
            }
          >
            {TIME_OPTIONS.map((o) => (
              <option key={o.value || 'select'} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="hsi-cpd">
            How many cigarettes do you typically smoke per day?
          </label>
          <select
            id="hsi-cpd"
            className={selectClass}
            value={input.cigarettesPerDay}
            onChange={(e) =>
              set({ cigarettesPerDay: e.target.value as CigarettesPerDay })
            }
          >
            {CPD_OPTIONS.map((o) => (
              <option key={o.value || 'select'} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="hsi-total">
            Heaviness of Smoking Index (HSI)
          </label>
          <div id="hsi-total" className={resultBox} aria-live="polite">
            {result ? result.totalScore : ''}
          </div>
          {result ? (
            <p className="mt-2 text-sm text-foreground/90">
              {result.interpretation}
            </p>
          ) : null}
        </div>
      </section>
    </form>
  );
}
