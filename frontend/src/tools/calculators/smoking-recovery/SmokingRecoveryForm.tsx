'use client';

import { SMOKING_RECOVERY_COUNTRIES } from './countries';
import { formatIsoDisplay } from './calculation';
import type {
  SmokingRecoveryFieldErrors,
  SmokingRecoveryInput,
  SmokingRecoveryResult,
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
  input: SmokingRecoveryInput;
  errors: SmokingRecoveryFieldErrors;
  result: SmokingRecoveryResult | null;
  onChange: (input: SmokingRecoveryInput) => void;
}

function ResultRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={resultBox}>{value}</div>
    </div>
  );
}

export function SmokingRecoveryForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<SmokingRecoveryInput>) =>
    onChange({ ...input, ...patch });

  const lifeGainLabel = result?.lifeGain
    ? `${result.lifeGain.years} yrs · ${result.lifeGain.months} mos · ${result.lifeGain.days} days`
    : result?.lifeGainUnavailableReason === 'missing_country'
      ? 'Select a country for life-gain estimate'
      : '—';

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational timeline from published population studies — not personal
        medical advice. Talk with a clinician about quitting support.
      </p>

      <section className={sectionClass} aria-label="Input your info">
        <h3 className="text-sm font-semibold text-accent">Input your info</h3>

        <div>
          <label className={labelClass} htmlFor="sr-country">
            Country
          </label>
          <select
            id="sr-country"
            className={selectClass}
            value={input.countryCode}
            onChange={(e) => set({ countryCode: e.target.value })}
          >
            <option value="">Select</option>
            {SMOKING_RECOVERY_COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className={labelClass}>Sex</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="sr-sex"
                checked={input.sex === 'female'}
                onChange={() => set({ sex: 'female' })}
              />
              Female
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="sr-sex"
                checked={input.sex === 'male'}
                onChange={() => set({ sex: 'male' })}
              />
              Male
            </label>
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="sr-age">
            Age
          </label>
          <div className="relative">
            <input
              id="sr-age"
              type="number"
              inputMode="decimal"
              min={10}
              max={120}
              step="any"
              className={inputClass}
              value={input.ageRaw}
              onChange={(e) => set({ ageRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              yrs
            </span>
          </div>
          {errors.ageRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.ageRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sr-cigs">
            I smoke
          </label>
          <div className="relative">
            <input
              id="sr-cigs"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.cigarettesPerDayRaw}
              onChange={(e) => set({ cigarettesPerDayRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              cigarettes/day
            </span>
          </div>
          {errors.cigarettesPerDayRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.cigarettesPerDayRaw}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sr-years">
            I smoked for
          </label>
          <div className="relative">
            <input
              id="sr-years"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.yearsSmokedRaw}
              onChange={(e) => set({ yearsSmokedRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              yrs
            </span>
          </div>
          {errors.yearsSmokedRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.yearsSmokedRaw}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sr-quit">
            I will quit smoking on
          </label>
          <input
            id="sr-quit"
            type="date"
            className={inputClass}
            value={input.quitDateIso}
            onChange={(e) => set({ quitDateIso: e.target.value })}
          />
          {errors.quitDateIso ? (
            <p className="mt-1 text-xs text-destructive">{errors.quitDateIso}</p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Life gain">
        <h3 className="text-sm font-semibold text-accent">
          You will live longer!
        </h3>
        <ResultRow label="Life gain" value={lifeGainLabel} />
        {result?.packYears != null ? (
          <p className="text-xs text-muted-foreground">
            Pack-years (history): {result.packYears}
          </p>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Withdrawal effect">
        <h3 className="text-sm font-semibold text-accent">Withdrawal effect</h3>
        <ResultRow
          label="Heart rate drops on…"
          value={result ? formatIsoDisplay(result.heartRateDropIso) : '—'}
        />
        <ResultRow
          label="Anxiety kicks in on…"
          value={result ? formatIsoDisplay(result.anxietyPeakIso) : '—'}
        />
        <ResultRow
          label="Symptoms diminish on…"
          value={result ? formatIsoDisplay(result.symptomsDiminishIso) : '—'}
        />
        <ResultRow
          label="Symptoms disappear entirely on…"
          value={result ? formatIsoDisplay(result.symptomsDisappearIso) : '—'}
        />
      </section>

      <section
        className={sectionClass}
        aria-label="Heart disease and cancer risk"
      >
        <h3 className="text-sm font-semibold text-accent">
          Heart disease and cancer risk
        </h3>
        <ResultRow
          label="Lung cancer risk halves in year…"
          value={result ? String(result.lungCancerHalfYear) : '—'}
        />
        <ResultRow
          label="Heart disease risk drops in year…"
          value={result ? String(result.heartDiseaseYear) : '—'}
        />
        <ResultRow
          label="Pancreatic cancer risk drops in year…"
          value={result ? String(result.pancreaticCancerYear) : '—'}
        />
      </section>

      <section className={sectionClass} aria-label="Diabetes risk">
        <h3 className="text-sm font-semibold text-accent">Diabetes risk</h3>
        <ResultRow
          label="Diabetes risk drops in year…"
          value={result ? String(result.diabetesRiskYear) : '—'}
        />
      </section>

      <section className={sectionClass} aria-label="Tooth loss risk">
        <h3 className="text-sm font-semibold text-accent">Tooth loss risk</h3>
        <ResultRow
          label="Risk of tooth loss is lower from the year…"
          value={result ? String(result.toothLossLowerYear) : '—'}
        />
        <ResultRow
          label="Risk of tooth loss drops in year…"
          value={result ? String(result.toothLossDropsYear) : '—'}
        />
      </section>

      {errors.form ? (
        <p className="text-xs text-destructive">{errors.form}</p>
      ) : null}
    </form>
  );
}
