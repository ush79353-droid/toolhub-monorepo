import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { GRADE_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
  {
    slug: 'high-school-gpa-calculator',
    label: 'High School GPA Calculator',
  },
  {
    slug: 'gpa-calculator-pakistan',
    label: 'GPA Calculator Pakistan',
  },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
] as const;

const letterRows = [
  ['97–100', 'A+', '4.00'],
  ['93–96.99', 'A', '4.00'],
  ['90–92.99', 'A-', '3.70'],
  ['87–89.99', 'B+', '3.30'],
  ['83–86.99', 'B', '3.00'],
  ['80–82.99', 'B-', '2.70'],
  ['77–79.99', 'C+', '2.30'],
  ['73–76.99', 'C', '2.00'],
  ['70–72.99', 'C-', '1.70'],
  ['67–69.99', 'D+', '1.30'],
  ['63–66.99', 'D', '1.00'],
  ['60–62.99', 'D-', '0.70'],
  ['Below 60', 'F', '0.00'],
] as const;

export function GradeGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          A grade calculator turns obtained marks, assessment weights, and
          grading scales into percentages, letter grades, and grade points.
          Students use it to track coursework, estimate finals, and plan target
          scores — always verify official syllabus rules.
        </p>
      </section>

      <section id="gr-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How the grading calculator works
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Choose percentage, weighted, points, letter, grade points, or target mode.</li>
          <li>Enter scores, weights, or a percentage to convert.</li>
          <li>Optionally customize letter bands and grade-point maps.</li>
          <li>Read percentage, letter badge, grade points, and weight status.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="gr-letter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Letter grade calculator
        </h2>
        <p className="mt-3">
          Percentages map to letters using configurable bands (example: 87.5% →
          B+). Institutions differ — edit the custom bands to match your school.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">%</th>
                <th className="py-2 pr-2 font-semibold">Letter</th>
                <th className="py-2 font-semibold">Points</th>
              </tr>
            </thead>
            <tbody>
              {letterRows.map(([pct, letter, pts]) => (
                <tr key={letter} className="border-b border-border/70">
                  <td className="py-1.5 pr-2">{pct}</td>
                  <td className="py-1.5 pr-2">{letter}</td>
                  <td className="py-1.5 tabular-nums">{pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="gr-percent" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Grade percentage calculator
        </h2>
        <div className={formulaClass}>
          Percentage = Obtained Marks ÷ Total Marks × 100
        </div>
        <p className="mt-3">
          Examples: 85/100 = 85%; 72/80 = 90%. Decimals are supported.
        </p>
      </section>

      <section id="gr-points" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Grade point calculator
        </h2>
        <p className="mt-3">
          After a letter is known, look up grade points on your scale (often
          4.0). Example: B+ → 3.30. Edit the map under custom settings when your
          school differs.
        </p>
      </section>

      <section id="gr-weighted" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate weighted grades
        </h2>
        <div className={formulaClass}>
          Weighted = Σ((Obtainedᵢ ÷ Possibleᵢ) × Weightᵢ)
        </div>
        <p className="mt-3">
          Example: Assignments 90%×20 + Quizzes 80%×10 + Midterm 85%×25 + Final
          90%×35 + Project 95%×10 = 88.25%. If weights ≠ 100%, the result is
          provisional (not silently renormalized).
        </p>
        <div className={calloutClass}>
          Target mode: Required = (Target − Current×Completed) / Remaining, with
          weights as decimals. 80% current at 60% complete toward a 90% target
          with 40% remaining → 105% required (unachievable under a 100% max).
        </div>
      </section>

      <section id="gr-pct-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate grade percentage
        </h2>
        <p className="mt-3">
          Divide earned marks by the assessment maximum, multiply by 100, then
          optionally convert to a letter or grade points with your scale.
        </p>
      </section>

      <section id="gr-gp-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate grade points
        </h2>
        <p className="mt-3">
          Map percentage → letter → points, or enter a letter directly. Grade
          points feed GPA calculators when combined with credit hours — this
          tool focuses on a single grade conversion.
        </p>
      </section>

      <section id="gr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...GRADE_FAQS]} />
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
