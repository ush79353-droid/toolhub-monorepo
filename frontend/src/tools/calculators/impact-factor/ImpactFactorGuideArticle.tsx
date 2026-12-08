import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { IMPACT_FACTOR_FORMULA, MODEL_NOTE } from './calculation';
import { IMPACT_FACTOR_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'high-school-gpa-calculator', label: 'High School GPA Calculator' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
] as const;

export function ImpactFactorGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          Journal impact factor (IF) summarizes how often a journal’s recent
          eligible items are cited. Researchers and editors use it as one
          journal-level metric among many — not as a score for a single paper
          or author.
        </p>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="if-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is impact factor?
        </h2>
        <p className="mt-3">
          The classic two-year Journal Impact Factor divides citations in a
          calculation year to eligible items published in the prior two years
          by the count of those eligible citable items. Other systems (for
          example CiteScore) use different windows and databases.
        </p>
        <div className={formulaClass}>{IMPACT_FACTOR_FORMULA}</div>
        <p className="mt-3">
          Mathematically: <strong>IF = C / (P1 + P2)</strong>. Official values
          depend on Clarivate’s eligible-item and citation definitions.
        </p>
      </section>

      <section id="if-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate impact factor
        </h2>
        <p className="mt-3">
          Example: 36 eligible items in year one, 38 in year two, and 98
          qualifying citations in the following calculation year.
        </p>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Citations C = 98.</li>
          <li>Previous-year publications P1 = 36.</li>
          <li>Two-years-before publications P2 = 38.</li>
          <li>Total citable = 36 + 38 = 74.</li>
          <li>IF = 98 ÷ 74 ≈ 1.324324… → displayed <strong>1.324</strong>.</li>
        </ol>
        <p className="mt-3">
          Enter the same three counts in the calculator to reproduce the
          estimate. Official Journal Impact Factor may differ when eligibility
          rules exclude some items.
        </p>
      </section>

      <section id="if-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...IMPACT_FACTOR_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
