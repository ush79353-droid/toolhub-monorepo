import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { AP_WORLD_FAQS, CONVERSION_ROWS } from './content';
import {
  AP_WORLD_UNITS,
  DISTRIBUTION_NOTE,
  DISTRIBUTION_SOURCE_URL,
  SCORE_DISTRIBUTION_ILLUSTRATIVE,
} from './types';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'ap-lang-score-calculator', label: 'AP® Lang Score Calculator' },
  { slug: 'ap-bio-score-calculator', label: 'AP® Bio Score Calculator' },
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
] as const;

export function ApWorldGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="apworld-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          AP® World Calculator
        </h2>
        <p className="mt-3">
          The AP® World Calculator estimates an AP World History: Modern exam
          score from performance across multiple-choice, short-answer,
          document-based, and long-essay questions.
        </p>
        <p className="mt-3">
          Section weights combine into a composite (0–100) that maps to an
          estimated AP® score from 1 to 5.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          This calculator provides an unofficial score estimate. Actual AP
          scores are determined by the College Board using its official scoring
          procedures and exam-specific standards.
        </p>
      </section>

      <section id="apworld-dist" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          AP® World Score Distribution
        </h2>
        <p className="mt-3">
          Score distributions show how test-takers scored in a reference year.
          They do not determine an individual student’s AP score and can change
          from year to year.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">AP World Score</th>
                <th className="py-2 pr-3 font-semibold">
                  Percentage of Students
                </th>
                <th className="py-2 font-semibold">Recommendation</th>
              </tr>
            </thead>
            <tbody>
              {SCORE_DISTRIBUTION_ILLUSTRATIVE.map((row) => (
                <tr key={row.ap} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.ap}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.percent}%</td>
                  <td className="py-2">{row.recommendation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{DISTRIBUTION_NOTE}</p>
        <p className="mt-2 text-sm">
          Official course information:{' '}
          <a
            href={DISTRIBUTION_SOURCE_URL}
            className="font-medium text-primary underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            College Board AP World History: Modern
          </a>
          .
        </p>
      </section>

      <section id="apworld-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Calculate AP® World Score
        </h2>
        <p className="mt-3">
          Example: MCQ 42/55, SAQ 7/9, DBQ 5/7, LEQ 4/6.
        </p>
        <div className={formulaClass}>
          Step 1 — MCQ: (42 / 55) × 40 = 30.5455
        </div>
        <div className={formulaClass}>
          Step 2 — SAQ: (7 / 9) × 20 = 15.5556
        </div>
        <div className={formulaClass}>
          Step 3 — DBQ: (5 / 7) × 25 = 17.8571
        </div>
        <div className={formulaClass}>
          Step 4 — LEQ: (4 / 6) × 15 = 10
        </div>
        <div className={formulaClass}>
          Step 5 — Composite: 30.5455 + 15.5556 + 17.8571 + 10 = 73.9582 → 73.96
          / 100 → estimated AP® 3
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="apworld-convert" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          AP World Score Conversion Table
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">AP World Score</th>
                <th className="py-2 font-semibold">
                  Illustrative Composite Score
                </th>
              </tr>
            </thead>
            <tbody>
              {CONVERSION_ROWS.map((row) => (
                <tr key={row.ap} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">
                    {row.ap} — {row.label}
                  </td>
                  <td className="py-2 tabular-nums">{row.range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Approximate mapping of composite score to AP World score. Actual
          College Board score boundaries may vary by year.
        </p>
      </section>

      <section id="apworld-units" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Are AP® World Units?
        </h2>
        <p className="mt-3">
          AP World History: Modern is organized into nine historical units
          covering major developments in trade, political systems, cultural
          exchange, industrialization, conflict, and globalization.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Historical Period</th>
                <th className="py-2 font-semibold">Units and Topics</th>
              </tr>
            </thead>
            <tbody>
              {AP_WORLD_UNITS.map((row) => (
                <tr key={row.period} className="border-b border-border/70">
                  <td className="py-2 pr-3 align-top font-medium tabular-nums">
                    {row.period}
                  </td>
                  <td className="py-2">
                    <ul className="list-disc space-y-0.5 pl-4">
                      {row.units.map((unit) => (
                        <li key={unit}>{unit}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="apworld-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AP_WORLD_FAQS]} />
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
