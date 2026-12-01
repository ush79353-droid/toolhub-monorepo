'use client';

import {
  POPULATION_PRESETS,
  VACCINE_BRANDS,
  type PopulationPresetId,
  type VaccineBrandId,
  type VaccineEfficacyFieldErrors,
  type VaccineEfficacyInput,
  type VaccineEfficacyResult,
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
  input: VaccineEfficacyInput;
  errors: VaccineEfficacyFieldErrors;
  result: VaccineEfficacyResult | null;
  onChange: (input: VaccineEfficacyInput) => void;
}

export function VaccineEfficacyForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<VaccineEfficacyInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Historical educational illustration from early COVID-19 vaccine
        reporting — not a current individual prognosis.
      </p>

      <section className={sectionClass} aria-label="Vaccine and population">
        <div>
          <label className={labelClass} htmlFor="ve-brand">
            What&apos;s your vaccine?
          </label>
          <select
            id="ve-brand"
            className={selectClass}
            value={input.brand}
            onChange={(e) => set({ brand: e.target.value as VaccineBrandId })}
          >
            {VACCINE_BRANDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
          {result ? (
            <p className="mt-2 text-xs text-muted-foreground">
              {result.brandLabel} vaccine&apos;s effectiveness is{' '}
              <strong>{result.efficacyPercent}%</strong>.
            </p>
          ) : null}
          {result?.trivia ? (
            <p className="mt-2 text-xs text-muted-foreground">{result.trivia}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="ve-preset">
            What&apos;s your population?
          </label>
          <select
            id="ve-preset"
            className={selectClass}
            value={input.populationPreset}
            onChange={(e) => {
              const id = e.target.value as PopulationPresetId;
              const preset =
                POPULATION_PRESETS.find((p) => p.id === id) ??
                POPULATION_PRESETS[0];
              set({
                populationPreset: id,
                populationRaw: String(preset.defaultSize),
              });
            }}
          >
            {POPULATION_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="ve-pop">
            Population
          </label>
          <input
            id="ve-pop"
            type="number"
            inputMode="numeric"
            min={0}
            className={inputClass}
            value={input.populationRaw}
            onChange={(e) => set({ populationRaw: e.target.value })}
          />
          {errors.populationRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.populationRaw}
            </p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Results">
        <p className="text-sm text-accent">
          If everyone in your population came down with COVID, number of
          serious complications would be equal to:
        </p>
        <div>
          <p className={labelClass}>Before vaccination</p>
          <div className={resultBox}>
            {result ? `${result.beforeVaccination} people` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>After vaccination</p>
          <div className={resultBox}>
            {result ? `${result.afterVaccination} people` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>People saved by vaccines</p>
          <div className={resultBox}>
            {result ? `${result.peopleSaved} people` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">{result.scenarioNote}</p>
        ) : null}
      </section>

      {errors.form ? (
        <p className="text-xs text-destructive">{errors.form}</p>
      ) : null}
    </form>
  );
}
