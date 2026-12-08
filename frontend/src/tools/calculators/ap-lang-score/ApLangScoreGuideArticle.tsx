import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { AP_LANG_FAQS, CONVERSION_ROWS } from './content';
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
  { slug: 'ap-chem-score-calculator', label: 'AP® Chem Score Calculator' },
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  {
    slug: 'high-school-gpa-calculator',
    label: 'High School GPA Calculator',
  },
] as const;

export function ApLangScoreGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="aplang-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is AP® Lang score?
        </h2>
        <p className="mt-3">
          The AP English Language and Composition exam assesses rhetorical
          analysis, argument evaluation, and evidence-based writing through
          multiple-choice reading/writing items and three essays: Synthesis,
          Rhetorical Analysis, and Argument.
        </p>
        <p className="mt-3">Reported AP® scores range from 1 to 5:</p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>5 — Extremely well qualified</li>
          <li>4 — Very well qualified</li>
          <li>3 — Qualified</li>
          <li>2 — Possibly qualified</li>
          <li>1 — No recommendation</li>
        </ul>
        <p className="mt-3">
          Colleges set their own credit and placement policies for each score.
        </p>
      </section>

      <section id="aplang-dist" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          AP® Lang score distribution
        </h2>
        <p className="mt-3">
          Distributions show how test-takers scored in a given year. They do not
          determine an individual student’s AP score.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">AP® Lang score</th>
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

      <section id="aplang-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate AP® Lang score
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>
            Count correctly answered multiple-choice questions (MC, max 45).
          </li>
          <li>
            Add essay rubric scores: FRQ = Synthesis + Rhetorical + Argument
            (max 18).
          </li>
          <li>Weight MC at 45% and FRQ at 55% onto a 0–100 composite.</li>
          <li>Map the composite to an estimated AP® score 1–5.</li>
        </ol>
        <div className={formulaClass}>
          MCW = (MC/45)×45
          <br />
          FRQW = (FRQ/18)×55
          <br />
          Composite ≈ round(MCW + FRQW)
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">AP® Lang score</th>
                <th className="py-2 pr-3 font-semibold">Composite (est.)</th>
                <th className="py-2 font-semibold">Interpretation</th>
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

      <section id="aplang-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the AP® Language and Composition score calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Estimate correctly answered multiple-choice questions.</li>
          <li>Enter your Reading score (0–45).</li>
          <li>Estimate and enter Synthesis (0–6).</li>
          <li>Estimate and enter Rhetorical Analysis (0–6).</li>
          <li>Estimate and enter Argument (0–6).</li>
          <li>Review the weighted composite (0–100).</li>
          <li>Review the estimated AP® Lang score (1–5).</li>
        </ol>
        <p className="mt-3">
          Each essay uses Thesis (0–1), Evidence &amp; Commentary (0–4), and
          Sophistication (0–1).
        </p>
        <div className={calloutClass}>
          Also try the{' '}
          <Link
            href="/tools/ap-chem-score-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            AP® Chem Score Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/ap-bio-score-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            AP® Bio Score Calculator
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

      <section id="aplang-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AP_LANG_FAQS]} />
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
