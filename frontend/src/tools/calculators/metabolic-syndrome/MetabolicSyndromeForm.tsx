'use client';

import {
  HDL_MEN_MG_DL,
  HDL_MEN_MMOL_L,
  HDL_WOMEN_MG_DL,
  HDL_WOMEN_MMOL_L,
  WAIST_MEN_CM,
  WAIST_MEN_IN,
  WAIST_WOMEN_CM,
  WAIST_WOMEN_IN,
} from './calculation';
import type {
  MetabolicCriterionKey,
  MetabolicSyndromeFieldErrors,
  MetabolicSyndromeInput,
  MetabolicSyndromeResult,
  PatientSex,
} from './types';

const labelClass = 'text-[13px] font-medium text-accent';
const checkboxRowClass =
  'flex cursor-pointer items-start gap-2.5 rounded-lg border border-border bg-white px-3 py-2.5 text-sm leading-snug text-accent';
const resultPositive =
  'rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm leading-relaxed text-accent';
const resultWarn =
  'rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm leading-relaxed text-accent';
const resultAlert =
  'rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-3 text-sm leading-relaxed text-accent';

interface Props {
  input: MetabolicSyndromeInput;
  errors: MetabolicSyndromeFieldErrors;
  result: MetabolicSyndromeResult;
  onChange: (input: MetabolicSyndromeInput) => void;
}

const CRITERION_ORDER: MetabolicCriterionKey[] = [
  'waistObesity',
  'elevatedTriglycerides',
  'lowHdl',
  'elevatedBloodPressure',
  'elevatedFastingGlucose',
];

function criterionText(
  key: MetabolicCriterionKey,
  sex: PatientSex,
): { title: string; detail: string } {
  const waistNote =
    sex === 'male'
      ? `> ${WAIST_MEN_IN} in (>${WAIST_MEN_CM} cm)`
      : sex === 'female'
        ? `> ${WAIST_WOMEN_IN} in (>${WAIST_WOMEN_CM} cm)`
        : `> ${WAIST_WOMEN_IN} in (>${WAIST_WOMEN_CM} cm) for women or > ${WAIST_MEN_IN} in (>${WAIST_MEN_CM} cm) for men`;

  switch (key) {
    case 'waistObesity':
      return {
        title: 'Waist circumference',
        detail: `Abdominal obesity: waist ${waistNote}.`,
      };
    case 'elevatedTriglycerides':
      return {
        title: 'Triglyceride levels',
        detail:
          'Triglycerides ≥150 mg/dL (≥1.7 mmol/L) or prescription for a triglyceride-lowering drug.',
      };
    case 'lowHdl':
      return {
        title: 'HDL levels',
        detail:
          sex === 'male'
            ? `HDL <${HDL_MEN_MG_DL} mg/dL (<${HDL_MEN_MMOL_L} mmol/L) or HDL-raising therapy.`
            : sex === 'female'
              ? `HDL <${HDL_WOMEN_MG_DL} mg/dL (<${HDL_WOMEN_MMOL_L} mmol/L) or HDL-raising therapy.`
              : `HDL <${HDL_WOMEN_MG_DL} mg/dL (<${HDL_WOMEN_MMOL_L} mmol/L) for women or <${HDL_MEN_MG_DL} mg/dL (<${HDL_MEN_MMOL_L} mmol/L) for men, or HDL-raising therapy.`,
      };
    case 'elevatedBloodPressure':
      return {
        title: 'Blood pressure',
        detail:
          'Systolic ≥130 mmHg or diastolic ≥85 mmHg, or antihypertensive medication.',
      };
    case 'elevatedFastingGlucose':
      return {
        title: 'Fasting glucose',
        detail:
          'Fasting glucose ≥100 mg/dL (≥5.6 mmol/L) or glucose-lowering medication.',
      };
    default:
      return { title: '', detail: '' };
  }
}

export function MetabolicSyndromeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<MetabolicSyndromeInput>) =>
    onChange({ ...input, ...patch });

  const setCriterion = (key: MetabolicCriterionKey, checked: boolean) =>
    set({ [key]: checked } as Partial<MetabolicSyndromeInput>);

  const resultShell =
    result.band === 'noneMet'
      ? resultPositive
      : result.band === 'belowThreshold'
        ? resultWarn
        : resultAlert;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Metabolic syndrome criteria (NCEP ATP III / AHA–NHLBI harmonized).
        Check each box that applies — including when medication treats that
        factor. Screening only; answers stay in this browser session (share uses
        the page URL only).
      </p>

      <fieldset className="space-y-2">
        <legend className={labelClass}>Sex (for waist and HDL label cutoffs)</legend>
        <div
          className="flex flex-wrap gap-4"
          role="radiogroup"
          aria-label="Patient sex"
        >
          {(
            [
              ['female', 'Female'],
              ['male', 'Male'],
            ] as const
          ).map(([v, label]) => (
            <label
              key={v}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="metabolic-sex"
                checked={input.sex === v}
                onChange={() => set({ sex: v })}
              />
              {label}
            </label>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          Optional — helps display sex-specific waist and HDL thresholds. It
          does not change how many boxes you check.
        </p>
      </fieldset>

      <section
        className="space-y-2 rounded-xl border border-border bg-muted/15 p-3.5 sm:p-4"
        aria-label="Metabolic syndrome criteria"
      >
        <h3 className="text-sm font-semibold text-accent">
          Metabolic syndrome criteria
        </h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Check the boxes that apply to you to see how many of the five
          consensus factors are present (≥3 commonly used for screening).
        </p>

        {CRITERION_ORDER.map((key) => {
          const { title, detail } = criterionText(key, input.sex);
          const id = `metabolic-${key}`;
          return (
            <label key={key} htmlFor={id} className={checkboxRowClass}>
              <input
                id={id}
                type="checkbox"
                className="mt-0.5"
                checked={input[key]}
                onChange={(e) => setCriterion(key, e.target.checked)}
              />
              <span>
                <span className="font-medium">{title}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {detail}
                </span>
              </span>
            </label>
          );
        })}
      </section>

      {errors && Object.keys(errors).length > 0 ? (
        <p className="text-xs text-rose-600" role="alert">
          {String(Object.values(errors)[0])}
        </p>
      ) : null}

      <div className={resultShell} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          Results — {result.criteriaMet} of {result.criteriaTotal}
        </p>
        <p className="mt-2 font-medium">{result.headline}</p>
        <p className="mt-2 text-foreground/90">{result.interpretation}</p>
        <p className="mt-3 text-xs text-muted-foreground">{result.sourceNote}</p>
        <p className="mt-2 text-xs text-muted-foreground">{result.disclaimer}</p>
      </div>
    </form>
  );
}