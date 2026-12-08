import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { AP_BIO_FAQS, CONVERSION_ROWS } from './content';
import {
  DISTRIBUTION_SOURCE,
  DISTRIBUTION_YEAR,
  SCORE_DISTRIBUTION_2024,
} from './types';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  {
    slug: 'high-school-gpa-calculator',
    label: 'High School GPA Calculator',
  },
  { slug: 'act-score-calculator', label: 'ACT Score Calculator' },
] as const;

export function ApBioScoreGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="apbio-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is AP® Biology score?
        </h2>
        <p className="mt-3">
          AP Biology is an Advanced Placement exam that measures understanding of
          biological concepts and scientific practices — experimental analysis,
          investigation design, data interpretation, and model-based reasoning.
        </p>
        <p className="mt-3">
          The reported AP® score is an integer from 1 to 5:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>5 — Extremely well qualified</li>
          <li>4 — Well qualified</li>
          <li>3 — Qualified</li>
          <li>2 — Possibly qualified</li>
          <li>1 — No recommendation</li>
        </ul>
        <p className="mt-3">
          Colleges set their own credit and placement rules for each score.
        </p>
      </section>

      <section id="apbio-chart" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          AP® Biology score conversion chart
        </h2>
        <p className="mt-3">
          This calculator builds a weighted composite on a 0–120 scale (MC and
          FRQ each contribute up to 60 points), then maps it with{' '}
          <strong>illustrative</strong> thresholds — not official College Board
          cutoffs, which change by year and are not fully published.
        </p>
        <div className={formulaClass}>
          Composite ≈ round(MC×60/60 + FRQ×60/32)
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">AP Bio score</th>
                <th className="py-2 pr-3 font-semibold">Composite (est.)</th>
                <th className="py-2 font-semibold">Qualification</th>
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
        <div className={calloutClass}>
          The AP Biology score calculator provides an estimate. The College Board
          determines the official AP score using that year’s scoring procedures.
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="apbio-dist" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          AP® Biology score distribution
        </h2>
        <p className="mt-3">
          Score distributions show how test-takers performed in a given year.
          Figures below are for May {DISTRIBUTION_YEAR}.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">AP Bio score</th>
                <th className="py-2 font-semibold">% of students</th>
              </tr>
            </thead>
            <tbody>
              {SCORE_DISTRIBUTION_2024.map((row) => (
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
      </section>

      <section id="apbio-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the AP® Bio score calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Enter correctly answered multiple-choice questions (0–60).</li>
          <li>Enter Q1 experimental analysis (0–10).</li>
          <li>Enter Q2 experimental analysis + graphing (0–10).</li>
          <li>Enter Q3 scientific investigation (0–4).</li>
          <li>Enter Q4 conceptual analysis (0–4).</li>
          <li>Enter Q5 model/visual analysis (0–4).</li>
          <li>Review the weighted composite (0–120).</li>
          <li>Review the estimated AP® score (1–5).</li>
        </ol>
        <div className={calloutClass}>
          Track coursework with the{' '}
          <Link
            href="/tools/high-school-gpa-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            High School GPA Calculator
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
            href="/tools/final-grade-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Final Grade Calculator
          </Link>
          .
        </div>
      </section>

      <section id="apbio-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AP_BIO_FAQS]} />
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
