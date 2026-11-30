import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ACCEPTANCE_RATE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function AcceptanceRateGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is an Acceptance Rate?
      </h2>
      <p className={p}>
        An acceptance rate is the share of applicants in a defined pool who
        received an offer, expressed as a percentage.
      </p>

      <h2 id="meaning" className={h2}>
        What Does Acceptance Rate Mean?
      </h2>
      <p className={p}>
        A 15% rate means about 15 of every 100 applicants in that pool were
        accepted—overall, not as a personal probability.
      </p>

      <h2 id="explained" className={h2}>
        Acceptance Rate Calculator Explained
      </h2>
      <p className={p}>
        Enter any two of total applicants, accepted applicants, or rate to solve
        for the third, then review rejection stats, ratios, and optional
        scenarios.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Acceptance Rate
      </h2>
      <p className={p}>
        Divide accepted by total and multiply by 100. Require total &gt; 0 and
        accepted ≤ total.
      </p>

      <h2 id="formula" className={h2}>
        Acceptance Rate Formula
      </h2>
      <p className={p}>
        R = (A / T) × 100. Reverse: A = (R/100)×T and T = (A×100)/R when R ≠ 0.
      </p>

      <h2 id="accepted" className={h2}>
        How to Calculate Accepted Applicants
      </h2>
      <p className={p}>
        From a rate and total, A = (R/100)×T. Fractional results are estimates
        rounded half-up to whole applicants.
      </p>

      <h2 id="total" className={h2}>
        How to Calculate Total Applicants
      </h2>
      <p className={p}>
        T = (A×100)/R. A zero rate cannot solve for total (division by zero).
      </p>

      <h2 id="rejection" className={h2}>
        How to Calculate Rejection Rate
      </h2>
      <p className={p}>
        Rejected = T − A; rejection rate = 100 − acceptance rate for the same
        closed set.
      </p>

      <h2 id="vs-rej" className={h2}>
        Acceptance Rate vs Rejection Rate
      </h2>
      <p className={p}>
        They sum to 100% when every applicant is either accepted or rejected in
        the same definition.
      </p>

      <h2 id="vs-prob" className={h2}>
        Acceptance Rate vs Admission Probability
      </h2>
      <p className={p}>
        Aggregate rates do not equal an individual’s chance; qualifications and
        criteria drive outcomes.
      </p>

      <h2 id="selective" className={h2}>
        What Makes a University Selective?
      </h2>
      <p className={p}>
        Low rates often reflect many applicants relative to seats, but
        selectivity labels here are illustrative only—not rankings.
      </p>

      <h2 id="why-change" className={h2}>
        Why Acceptance Rates Change
      </h2>
      <p className={p}>
        Shifts in applications, class size, and policy can move rates even when
        academic standards are stable.
      </p>

      <h2 id="examples" className={h2}>
        Acceptance Rate Calculation Examples
      </h2>
      <p className={p}>
        10,000 applicants and 1,500 admits → 15% acceptance, 8,500 rejected
        (85%), ratio 3:17.
      </p>

      <h2 id="compare" className={h2}>
        Comparing Acceptance Rates Between Universities
      </h2>
      <p className={p}>
        Align definitions (who counts as an applicant/admit) and prefer trends
        over single-year snapshots. This tool does not ship institutional data.
      </p>

      <h2 id="historical" className={h2}>
        How to Analyze Historical Acceptance Rates
      </h2>
      <p className={p}>
        Enter yearly totals and admits to plot rates and compute
        percentage-point vs relative changes.
      </p>

      <h2 id="volume" className={h2}>
        Acceptance Rates and Application Volume
      </h2>
      <p className={p}>
        Rising applications with fixed seats typically lower rates; scenario
        planning explores that hypothetically.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Acceptance Rate Statistics
      </h2>
      <p className={p}>
        Waitlists, deferred admits, incomplete applications, and differing
        counting rules can make published rates hard to compare.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Acceptance Rate Calculation Mistakes
      </h2>
      <p className={p}>
        Mixing percentage points with relative %, dividing by zero totals, or
        treating overall rates as personal odds.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-accent sm:text-base">
        <li>
          <Link
            href="/tools/unit-price-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Unit Price Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/how-many-tables-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            How Many Tables Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/quit-smoking-and-save-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Quit Smoking and Save Calculator
          </Link>
        </li>
      </ul>

      <h2 id="ar-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...ACCEPTANCE_RATE_FAQS]} />
      </div>
    </article>
  );
}
