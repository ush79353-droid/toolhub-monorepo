import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  BP_DIASTOLIC_MM_HG,
  BP_SYSTOLIC_MM_HG,
  DISCLAIMER,
  FASTING_GLUCOSE_MG_DL,
  FASTING_GLUCOSE_MMOL_L,
  HDL_MEN_MG_DL,
  HDL_MEN_MMOL_L,
  HDL_WOMEN_MG_DL,
  HDL_WOMEN_MMOL_L,
  SOURCE_NOTE,
  TRIG_THRESHOLD_MG_DL,
  TRIG_THRESHOLD_MMOL_L,
  WAIST_MEN_CM,
  WAIST_MEN_IN,
  WAIST_WOMEN_CM,
  WAIST_WOMEN_IN,
} from './calculation';
import { METABOLIC_SYNDROME_FAQS } from './content';

export function MetabolicSyndromeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is metabolic syndrome?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Metabolic syndrome (insulin resistance syndrome) clusters cardiometabolic
        risk factors that raise the long-term chance of type 2 diabetes and
        cardiovascular disease. {SOURCE_NOTE}
      </p>

      <h2
        id="criteria"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        ATP III / AHA–NHLBI criteria used here
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        The harmonized screening definition counts how many of the following five
        factors are present. Three or more qualify under this teaching model.
        Pharmacologic treatment for a factor counts the same as an untreated
        abnormal measurement.
      </p>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-foreground/90 sm:text-base">
        <li>
          <strong>Waist circumference (U.S. cutoffs):</strong> men &gt;{' '}
          {WAIST_MEN_IN} in (&gt;{WAIST_MEN_CM} cm); women &gt; {WAIST_WOMEN_IN}{' '}
          in (&gt;{WAIST_WOMEN_CM} cm).
        </li>
        <li>
          <strong>Triglycerides:</strong> ≥{TRIG_THRESHOLD_MG_DL} mg/dL (≥
          {TRIG_THRESHOLD_MMOL_L} mmol/L) or triglyceride-lowering therapy.
        </li>
        <li>
          <strong>HDL cholesterol:</strong> men &lt;{HDL_MEN_MG_DL} mg/dL (&lt;
          {HDL_MEN_MMOL_L} mmol/L); women &lt;{HDL_WOMEN_MG_DL} mg/dL (&lt;
          {HDL_WOMEN_MMOL_L} mmol/L); or HDL-raising therapy.
        </li>
        <li>
          <strong>Blood pressure:</strong> systolic ≥{BP_SYSTOLIC_MM_HG} mmHg{' '}
          <em>or</em> diastolic ≥{BP_DIASTOLIC_MM_HG} mmHg, or antihypertensive
          medication.
        </li>
        <li>
          <strong>Fasting glucose:</strong> ≥{FASTING_GLUCOSE_MG_DL} mg/dL (≥
          {FASTING_GLUCOSE_MMOL_L} mmol/L) or glucose-lowering medication.
        </li>
      </ol>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {DISCLAIMER}
      </p>

      <h2
        id="how-to"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to use this tool
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Check every criterion that applies, including when a prescription treats
        that abnormality. The results panel shows how many of five factors are
        checked. Zero checked boxes does not prove normal health — only that none
        of the listed factors were marked in this self-screening list.
      </p>

      <h2
        id="faq"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        FAQ
      </h2>
      <FAQAccordion items={METABOLIC_SYNDROME_FAQS} />
    </article>
  );
}