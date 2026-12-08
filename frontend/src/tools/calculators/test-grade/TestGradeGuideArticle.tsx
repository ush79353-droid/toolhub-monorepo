import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE, createDefaultLetterBands } from './types';
import { gradeScaleRangeLabel } from './calculation';
import { TEST_GRADE_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'semester-grade-calculator', label: 'Semester Grade Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'high-school-gpa-calculator', label: 'High School GPA Calculator' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
] as const;

const defaultBands = createDefaultLetterBands();

export function TestGradeGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          A test grade calculator turns total points and wrong answers into a
          percentage score and optional letter grade. Knowing both correct and
          wrong counts keeps the math transparent, and the letter you see depends
          on the grading scale you select.
        </p>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="tg-how-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate test score
        </h2>
        <div className={formulaClass}>
          Percentage = (Correct ÷ Total) × 100
          <br />
          Correct = Total − Wrong
        </div>
        <p className="mt-3">
          Example: 40 questions, 7 wrong → 33 correct → (33 ÷ 40) × 100 ={' '}
          <strong className="font-semibold">82.5%</strong>. Map that percentage
          to a letter using your school’s scale (default here: B-).
        </p>
      </section>

      <section id="tg-letter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Letter grade distribution
        </h2>
        <p className="mt-3">
          A grades usually mean excellent work, B good, C satisfactory, D a
          minimum pass under some systems, and F failing — but cutoffs vary by
          school.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left">
                <th className="px-3 py-2 font-semibold">Letter grade</th>
                <th className="px-3 py-2 font-semibold">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {defaultBands.map((band) => (
                <tr
                  key={band.letter}
                  className="border-b border-slate-200/80 last:border-0"
                >
                  <td className="px-3 py-1.5 font-medium">{band.letter}</td>
                  <td className="px-3 py-1.5 tabular-nums">
                    {gradeScaleRangeLabel(band.letter, defaultBands)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Need course-level estimates? Try the{' '}
          <Link
            href="/tools/final-grade-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Final Grade Calculator
          </Link>{' '}
          or{' '}
          <Link
            href="/tools/semester-grade-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Semester Grade Calculator
          </Link>
          .
        </div>
      </section>

      <section id="tg-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Test grade calculator — how to use it
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Enter the total number of questions or points.</li>
          <li>Enter the number wrong.</li>
          <li>Review the automatic correct count.</li>
          <li>Check the percentage score.</li>
          <li>Read the corresponding letter grade.</li>
          <li>Expand Grade scale to review thresholds.</li>
          <li>Adjust minima if your institution uses different cutoffs.</li>
        </ol>
      </section>

      <section id="tg-advanced" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Test grade calculator — advanced usage
        </h2>
        <p className="mt-3">
          Custom grading thresholds let you match your syllabus. The same 82.5%
          may be a B- here and a B elsewhere. Edit band minima carefully so
          ranges do not overlap; every percentage should map to exactly one
          letter.
        </p>
      </section>

      <section id="tg-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...TEST_GRADE_FAQS]} />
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
