'use client';

import type {
  AgeBand,
  DenverHivRiskScoreFieldErrors,
  DenverHivRiskScoreInput,
  DenverHivRiskScoreResult,
  OtherRisk,
  RaceOpt,
  Sex,
  SexualPractice,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 text-sm tabular-nums text-accent';

interface FormProps {
  input: DenverHivRiskScoreInput;
  errors: DenverHivRiskScoreFieldErrors;
  result: DenverHivRiskScoreResult | null;
  onChange: (input: DenverHivRiskScoreInput) => void;
}

export function DenverHivRiskScoreForm({
  input,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<DenverHivRiskScoreInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational Denver HIV Risk Score (Haukoos). Screening prioritization
        only — not a diagnosis. Race is optional.
      </p>

      <section className={sectionClass} aria-label="Patient information">
        <h3 className="text-sm font-semibold text-accent">
          Patient&apos;s information
        </h3>
        <div>
          <label className={labelClass} htmlFor="dhrs-age">
            Age
          </label>
          <select
            id="dhrs-age"
            className={inputClass}
            value={input.ageBand}
            onChange={(e) => set({ ageBand: e.target.value as AgeBand })}
          >
            <option value="lt22">&lt;22 (0)</option>
            <option value="a22to25">22–25 (+4)</option>
            <option value="a26to32">26–32 (+10)</option>
            <option value="a33to46">33–46 (+12)</option>
            <option value="a47to54">47–54 (+10)</option>
            <option value="a55to60">55–60 (+4)</option>
            <option value="gt60">&gt;60 (0)</option>
          </select>
        </div>

        <fieldset>
          <legend className={labelClass}>Sex</legend>
          <div className="flex gap-4">
            <Radio
              name="dhrs-sex"
              label="Female (0)"
              checked={input.sex === 'female'}
              onChange={() => set({ sex: 'female' as Sex })}
            />
            <Radio
              name="dhrs-sex"
              label="Male (+21)"
              checked={input.sex === 'male'}
              onChange={() => set({ sex: 'male' as Sex })}
            />
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="dhrs-practice">
            Sexual practice
          </label>
          <select
            id="dhrs-practice"
            className={inputClass}
            value={input.sexualPractice}
            onChange={(e) =>
              set({ sexualPractice: e.target.value as SexualPractice })
            }
          >
            <option value="sexWithMale">Sex with a male (+22)</option>
            <option value="receptiveAnal">Receptive anal intercourse (+8)</option>
            <option value="vaginal">Vaginal intercourse (−10)</option>
            <option value="none">None of the above (0)</option>
          </select>
        </div>

        <fieldset>
          <legend className={labelClass}>Other</legend>
          <div className="space-y-2">
            <Radio
              name="dhrs-other"
              label="Injection drug use (+9)"
              checked={input.otherRisk === 'idu'}
              onChange={() => set({ otherRisk: 'idu' as OtherRisk })}
            />
            <Radio
              name="dhrs-other"
              label="Previous HIV testing (−4)"
              checked={input.otherRisk === 'pastTest'}
              onChange={() => set({ otherRisk: 'pastTest' as OtherRisk })}
            />
            <Radio
              name="dhrs-other"
              label="Neither (0)"
              checked={input.otherRisk === 'neither'}
              onChange={() => set({ otherRisk: 'neither' as OtherRisk })}
            />
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="dhrs-race">
            Race (optional)
          </label>
          <select
            id="dhrs-race"
            className={inputClass}
            value={input.race}
            onChange={(e) => set({ race: e.target.value as RaceOpt })}
          >
            <option value="">Not specified (0)</option>
            <option value="white">White (0)</option>
            <option value="black">Black (+9)</option>
            <option value="hispanic">Hispanic (+3)</option>
            <option value="other">Other (0)</option>
          </select>
        </div>
      </section>

      {result ? (
        <section className={sectionClass} aria-label="HIV risk score">
          <h3 className="text-sm font-semibold text-accent">HIV risk score</h3>
          <p className={labelClass}>Denver HIV Risk Score</p>
          <div className={resultBox}>{result.score}</div>
          <p className="mt-3 text-sm text-accent">
            The risk of HIV infection in this patient is{' '}
            <strong>{result.riskLevel}</strong>.
          </p>
          <p className="mt-2 text-sm text-accent">
            The prevalence of infection in people with this score is{' '}
            <strong>{result.prevalencePercent}%</strong> (screening cohort
            band — not a diagnosis).
          </p>
          <p className="mt-2 text-sm text-accent">{result.recommendation}</p>
          <p className="mt-2 text-xs text-muted-foreground">{result.disclaimer}</p>
        </section>
      ) : null}
    </form>
  );
}

function Radio({
  name,
  label,
  checked,
  onChange,
}: {
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
      <input
        type="radio"
        name={name}
        className="h-4 w-4 accent-primary"
        checked={checked}
        onChange={onChange}
      />
      {label}
    </label>
  );
}
