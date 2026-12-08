import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { AP_CHEM_FAQS, CONVERSION_ROWS } from './content';
import {
  DISTRIBUTION_SOURCE,
  DISTRIBUTION_YEAR,
  SCORE_DISTRIBUTION_2025,
} from './types';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'ap-bio-score-calculator', label: 'AP® Bio Score Calculator' },
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  {
    slug: 'high-school-gpa-calculator',
    label: 'High School GPA Calculator',
  },
] as const;

export function ApChemScoreGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="apchem-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is AP® Chemistry?
        </h2>
        <p className="mt-3">
          AP Chemistry is an advanced high-school chemistry course and exam
          covering structure, reactions, thermodynamics, equilibrium, kinetics,
          acids and bases, and laboratory-style scientific reasoning.
        </p>
        <p className="mt-3">
          The exam reports an AP® score from 1 to 5. The current College Board
          format matches this calculator’s inputs: 60 multiple-choice questions
          and seven free-response questions (three long at 10 points, four short
          at 4 points), each section weighted 50%.
        </p>
      </section>

      <section id="apchem-dist" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          AP® Chem score distribution
        </h2>
        <p className="mt-3">
          Distributions show how test-takers scored in a given year. They do not
          set your individual AP score.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">AP® Chem score</th>
                <th className="py-2 font-semibold">
                  % of students ({DISTRIBUTION_YEAR})
                </th>
              </tr>
            </thead>
            <tbody>
              {SCORE_DISTRIBUTION_2025.map((row) => (
                <tr key={row.ap} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.ap}</td>
                  <td className="py-2 tabular-nums">{row.percent}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {DISTRIBUTION_SOURCE}
        </p>
        <div className={calloutClass}>
          Annual distributions change. Your practice composite is an estimate —
          College Board sets official scores after each administration.
        </div>
      </section>

      <section id="apchem-break" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          AP® Chem score breakdown
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Enter multiple-choice correct answers (0–60).</li>
          <li>Enter three long FRQ scores (0–10 each).</li>
          <li>Enter four short FRQ scores (0–4 each).</li>
          <li>Sum free-response points (max 46).</li>
          <li>Weight MC and FRQ at 50% each onto a 0–100 composite.</li>
          <li>Map the composite to an estimated AP® score 1–5.</li>
        </ol>
        <div className={formulaClass}>
          Composite ≈ round(MC×50/60 + FRQ×50/46)
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">AP® Chem score</th>
                <th className="py-2 pr-3 font-semibold">Composite (est.)</th>
                <th className="py-2 font-semibold">Recommendation</th>
              </tr>
            </thead>
            <tbody>
              {CONVERSION_ROWS.map((row) => (
                <tr key={row.ap} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.ap}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.range}</td>
                  <td className="py-2">{row.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="apchem-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the AP® Chem score calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Estimate correctly answered multiple-choice questions.</li>
          <li>Enter the multiple-choice score.</li>
          <li>Enter long questions 1–3.</li>
          <li>Enter short questions 1–4.</li>
          <li>Review the weighted composite (0–100).</li>
          <li>Review the estimated AP® Chemistry score (1–5).</li>
        </ol>
        <div className={calloutClass}>
          Also try the{' '}
          <Link
            href="/tools/ap-bio-score-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            AP® Bio Score Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/test-grade-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Test Grade Calculator
          </Link>
          , or{' '}
          <Link
            href="/tools/high-school-gpa-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            High School GPA Calculator
          </Link>
          .
        </div>
      </section>

      <section id="apchem-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AP_CHEM_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
