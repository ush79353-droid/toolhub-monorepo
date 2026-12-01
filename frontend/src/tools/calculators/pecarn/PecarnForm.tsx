'use client';

import {
  HIGH_RISK_ITEMS,
  INTERMEDIATE_ITEMS,
} from './calculation';
import type {
  AgeGroup,
  PecarnFieldErrors,
  PecarnInput,
  PecarnResult,
  YesNo,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultBox =
  'rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm text-accent';

interface FormProps {
  input: PecarnInput;
  errors: PecarnFieldErrors;
  result: PecarnResult | null;
  onChange: (input: PecarnInput) => void;
}

export function PecarnForm({ input, result, onChange }: FormProps) {
  const set = (patch: Partial<PecarnInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        PECARN ciTBI rule (Kuppermann 2009). For GCS 14–15 blunt head trauma.
        Incomplete answers are not classified as low risk.
      </p>

      <section className={sectionClass} aria-label="Age">
        <fieldset>
          <legend className={labelClass}>Age</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="pecarn-age"
                className="h-4 w-4 accent-primary"
                checked={input.ageGroup === 'under2'}
                onChange={() =>
                  set({
                    ageGroup: 'under2' as AgeGroup,
                    highRiskPresent: '',
                    intermediatePresent: '',
                  })
                }
              />
              &lt; 2 years
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="pecarn-age"
                className="h-4 w-4 accent-primary"
                checked={input.ageGroup === 'age2plus'}
                onChange={() =>
                  set({
                    ageGroup: 'age2plus',
                    highRiskPresent: '',
                    intermediatePresent: '',
                  })
                }
              />
              ≥ 2 years
            </label>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Exactly 2 years uses the ≥ 2 years tree.
          </p>
        </fieldset>
      </section>

      <section className={sectionClass} aria-label="High-risk predictors">
        <p className="text-sm font-medium text-accent">
          A. Look for any of the following:
        </p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-accent">
          {HIGH_RISK_ITEMS[input.ageGroup].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <fieldset>
          <legend className={labelClass}>≥ 1 signs present?</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="pecarn-high"
                className="h-4 w-4 accent-primary"
                checked={input.highRiskPresent === 'yes'}
                onChange={() =>
                  set({
                    highRiskPresent: 'yes' as YesNo,
                    intermediatePresent: '',
                  })
                }
              />
              Yes
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="pecarn-high"
                className="h-4 w-4 accent-primary"
                checked={input.highRiskPresent === 'no'}
                onChange={() =>
                  set({
                    highRiskPresent: 'no',
                    intermediatePresent: '',
                  })
                }
              />
              No
            </label>
          </div>
        </fieldset>
      </section>

      {input.highRiskPresent === 'no' ? (
        <section className={sectionClass} aria-label="Intermediate predictors">
          <p className="text-sm font-medium text-accent">
            B. Look for any of the following:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-accent">
            {INTERMEDIATE_ITEMS[input.ageGroup].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <fieldset>
            <legend className={labelClass}>≥ 1 signs present?</legend>
            <div className="flex flex-wrap gap-4 text-sm">
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="pecarn-mid"
                  className="h-4 w-4 accent-primary"
                  checked={input.intermediatePresent === 'yes'}
                  onChange={() =>
                    set({ intermediatePresent: 'yes' as YesNo })
                  }
                />
                Yes
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="pecarn-mid"
                  className="h-4 w-4 accent-primary"
                  checked={input.intermediatePresent === 'no'}
                  onChange={() => set({ intermediatePresent: 'no' })}
                />
                No
              </label>
            </div>
          </fieldset>
        </section>
      ) : null}

      {result ? (
        <section className={sectionClass} aria-label="Result">
          <div className={resultBox} aria-live="polite">
            <p className="font-medium">{result.recommendation}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.riskNote}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.sourceNote}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.disclaimer}
            </p>
          </div>
        </section>
      ) : null}
    </form>
  );
}
