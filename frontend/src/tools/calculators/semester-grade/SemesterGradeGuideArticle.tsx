import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { SEMESTER_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
  { slug: 'high-school-gpa-calculator', label: 'High School GPA Calculator' },
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
] as const;

export function SemesterGradeGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          This calculator combines first-quarter, second-quarter, and final exam
          percentages using your syllabus weights. Switch to required-final mode
          when you need to know what score will hit a semester target.
        </p>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="sg-pass" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What grade do I need to pass?
        </h2>
        <p className="mt-3">
          Passing cutoffs differ by school, course level, and department. Some
          classes require 60%; others require 70% or higher in both the semester
          average and individual skills. Quarter grades and the final exam each
          pull the semester result according to their weights — a strong final
          can lift a weak quarter only as far as its weight allows. Use this
          tool to estimate outcomes, then verify the official policy on your
          syllabus or student handbook.
        </p>
      </section>

      <section id="sg-improve" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How can I improve my grades?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Organize a realistic weekly study schedule.</li>
          <li>Prioritize difficult subjects earlier in the day.</li>
          <li>Complete assignments on time to protect quarter averages.</li>
          <li>Review examination mistakes and correct the underlying gaps.</li>
          <li>Ask teachers for feedback before the final exam.</li>
          <li>Practice consistently with past quizzes and homework sets.</li>
          <li>Limit unnecessary distractions during study blocks.</li>
          <li>Maintain sleep, nutrition, and short breaks for focus.</li>
          <li>Prepare early for the final — do not rely on last-minute cramming.</li>
        </ol>
        <div className={calloutClass}>
          Need a broader grade toolkit? Try the{' '}
          <Link
            href="/tools/final-grade-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Final Grade Calculator
          </Link>{' '}
          or{' '}
          <Link
            href="/tools/grade-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Grade Calculator
          </Link>{' '}
          for other weighted and target scenarios.
        </div>
      </section>

      <section id="sg-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the semester grade calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Enter your first quarter grade.</li>
          <li>Enter the first quarter weight (%).</li>
          <li>Enter your second quarter grade.</li>
          <li>Enter the second quarter weight (%).</li>
          <li>Enter your final exam grade (or switch to required-final mode).</li>
          <li>Enter the final exam weight (%).</li>
          <li>Confirm the three weights total 100%.</li>
          <li>Review the calculated semester grade or required final score.</li>
        </ol>
      </section>

      <section id="sg-practice" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Grade average calculator in practice
        </h2>
        <p className="mt-3">
          Example with common 40% / 40% / 20% weights:
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left">
                <th className="px-3 py-2 font-semibold">Grading period</th>
                <th className="px-3 py-2 font-semibold">Grade</th>
                <th className="px-3 py-2 font-semibold">Weight</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200/80">
                <td className="px-3 py-1.5">First quarter</td>
                <td className="px-3 py-1.5 tabular-nums">80</td>
                <td className="px-3 py-1.5 tabular-nums">40%</td>
              </tr>
              <tr className="border-b border-slate-200/80">
                <td className="px-3 py-1.5">Second quarter</td>
                <td className="px-3 py-1.5 tabular-nums">85</td>
                <td className="px-3 py-1.5 tabular-nums">40%</td>
              </tr>
              <tr>
                <td className="px-3 py-1.5">Final exam</td>
                <td className="px-3 py-1.5 tabular-nums">90</td>
                <td className="px-3 py-1.5 tabular-nums">20%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={formulaClass}>
          Semester = (80 × 0.40) + (85 × 0.40) + (90 × 0.20)
          <br />
          = 32 + 34 + 18
          <br />
          = 84%
        </div>
        <p className="mt-3">
          Weighted semester grade:{' '}
          <strong className="font-semibold">84%</strong>. The three-component
          formula is Semester = (Q1 × W1) + (Q2 × W2) + (Final × W3). Required
          final = (Target − existing weighted contributions) / final weight.
        </p>
      </section>

      <section id="sg-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...SEMESTER_FAQS]} />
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
                className="text-primary underline-offset-2 hover:underline"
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
