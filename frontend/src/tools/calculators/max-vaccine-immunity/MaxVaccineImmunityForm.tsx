'use client';

import { BRAND_META } from './calculation';
import type {
  MaxVaccineImmunityFieldErrors,
  MaxVaccineImmunityInput,
  MaxVaccineImmunityResult,
  VaccineBrand,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: MaxVaccineImmunityInput;
  errors: MaxVaccineImmunityFieldErrors;
  result: MaxVaccineImmunityResult | null;
  onChange: (input: MaxVaccineImmunityInput) => void;
}

export function MaxVaccineImmunityForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<MaxVaccineImmunityInput>) =>
    onChange({ ...input, ...patch });
  const meta = BRAND_META[input.brand];
  const showSecondSchedule = !meta.singleDose && !meta.requiresSecondDateAlways;
  const showSecondDate =
    !meta.singleDose &&
    (meta.requiresSecondDateAlways || input.secondOnSchedule === 'no');

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Historical primary-series educational estimator. Shows an estimated
        maximum-immunity date — not a guarantee of protection.
      </p>

      <section className={sectionClass} aria-label="Vaccine">
        <div>
          <label className={labelClass} htmlFor="mvi-brand">
            My vaccine jab
          </label>
          <select
            id="mvi-brand"
            className={selectClass}
            value={input.brand}
            onChange={(e) =>
              set({ brand: e.target.value as VaccineBrand, secondDoseRaw: '' })
            }
          >
            <option value="pfizer">Pfizer-BioNTech</option>
            <option value="moderna">Moderna</option>
            <option value="astrazeneca">AstraZeneca</option>
            <option value="jj">Johnson &amp; Johnson&apos;s Janssen</option>
            <option value="sputnik">Sputnik V</option>
            <option value="sinopharm">Sinopharm</option>
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="mvi-first">
            First dose date
          </label>
          <input
            id="mvi-first"
            type="date"
            className={inputClass}
            value={input.firstDoseRaw}
            onChange={(e) => set({ firstDoseRaw: e.target.value })}
          />
          {errors.firstDoseRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.firstDoseRaw}</p>
          ) : null}
        </div>

        {showSecondSchedule ? (
          <fieldset>
            <legend className={labelClass}>Second dose on schedule?</legend>
            <div className="flex flex-wrap gap-4 text-sm">
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="mvi-sched"
                  className="h-4 w-4 accent-primary"
                  checked={input.secondOnSchedule === 'yes'}
                  onChange={() =>
                    set({ secondOnSchedule: 'yes', secondDoseRaw: '' })
                  }
                />
                Yes
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="mvi-sched"
                  className="h-4 w-4 accent-primary"
                  checked={input.secondOnSchedule === 'no'}
                  onChange={() => set({ secondOnSchedule: 'no' })}
                />
                No
              </label>
            </div>
            {meta.scheduledIntervalDays != null ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Scheduled interval: {meta.scheduledIntervalDays} days after dose
                1.
              </p>
            ) : null}
          </fieldset>
        ) : null}

        {showSecondDate ? (
          <div>
            <label className={labelClass} htmlFor="mvi-second">
              Second dose date
            </label>
            <input
              id="mvi-second"
              type="date"
              className={inputClass}
              value={input.secondDoseRaw}
              onChange={(e) => set({ secondDoseRaw: e.target.value })}
            />
            {errors.secondDoseRaw ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.secondDoseRaw}
              </p>
            ) : meta.requiresSecondDateAlways ? (
              <p className="mt-1 text-xs text-muted-foreground">
                AstraZeneca historically used a 4–12 week window — enter the
                actual second-dose date.
              </p>
            ) : null}
          </div>
        ) : null}

        {meta.singleDose ? (
          <p className="text-xs text-muted-foreground">
            Single-dose regimen: estimated maximum immunity is 14 days after the
            dose.
          </p>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Results">
        <div>
          <p className={labelClass}>Maximum immunity (estimated date)</p>
          <div className={resultBox} aria-live="polite">
            {result ? result.maxImmunityIso : '—'}
          </div>
          {result ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Final dose {result.finalDoseIso} · {result.daysFromFirst} days
              after first dose · {result.assumptionNote}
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
