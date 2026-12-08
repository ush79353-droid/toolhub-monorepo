import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { FINAL_GRADE_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
  { slug: 'high-school-gpa-calculator', label: 'High School GPA Calculator' },
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
] as const;

const systemRows = [
  ['Percentage', '0–100 course average'],
  ['Letter grades', 'A–F bands mapped from percents'],
  ['Weighted', 'Each category has a syllabus %'],
  ['Points-based', 'Earned ÷ possible × 100'],
  ['Pass/fail', 'Threshold instead of letter bands'],
] as const;

export function FinalGradeGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          A final course grade blends coursework, quizzes, projects, and exams
          according to syllabus weights. This calculator estimates your projected
          course percent, the exam score needed for a target, weighted
          assignment totals, and points-based percentages — always verify
          official policies.
        </p>
      </section>

      <section id="fg-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is your final grade?
        </h2>
        <p className="mt-3">
          Your final grade is the overall course percent (and often a letter)
          after all weighted assessments. Current grade usually excludes the
          upcoming final; the final’s weight W then mixes current work C with
          exam score E. Example: C = 85%, W = 30%, E = 90% → F = 86.5%.
        </p>
      </section>

      <section id="fg-importance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          The importance of final grade calculation
        </h2>
        <p className="mt-3">
          Knowing required exam scores before finals helps set realistic study
          targets, protect scholarships and academic standing, and avoid
          over- or under-preparing. Treat outputs as planning estimates, not
          official transcripts.
        </p>
      </section>

      <section id="fg-systems" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What different grading systems mean
        </h2>
        <p className="mt-3">
          Institutions mix methods; enter the weights and cutoffs your syllabus
          states.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">System</th>
                <th className="py-2 font-semibold">Idea</th>
              </tr>
            </thead>
            <tbody>
              {systemRows.map(([name, idea]) => (
                <tr key={name} className="border-b border-border/70">
                  <td className="py-1.5 pr-2 font-medium">{name}</td>
                  <td className="py-1.5">{idea}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="fg-mastery" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Why a good grade doesn&apos;t necessarily mean you&apos;ve mastered
          the subject
        </h2>
        <p className="mt-3">
          High scores can reflect short-term recall; lasting mastery needs
          application, critical thinking, and retention. Aim for strong grades
          and deeper understanding together — neither replaces the other.
        </p>
      </section>

      <section id="fg-how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the final grade calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Select a calculation mode.</li>
          <li>Enter current grade and final exam weight (or assignment rows / points).</li>
          <li>Enter expected exam score or a target course grade.</li>
          <li>Review the projected grade or required exam score.</li>
          <li>Try alternate scores; use weighted mode for category-level work.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="fg-everything" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Everything you need to know about a final grade
        </h2>
        <p className="mt-3">
          Homework, quizzes, projects, midterms, finals, extra credit, and
          sometimes attendance each carry weight. A current grade from completed
          work differs from a projected final that includes an upcoming exam —
          never count the final twice by mixing modes carelessly.
        </p>
        <div className={calloutClass}>
          Illustrative weights: Homework 20%, Quizzes 20%, Midterm 30%, Final
          30% with scores 92, 88, 85, 90 → weighted grade 88.5%.
        </div>
      </section>

      <section id="fg-how-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate your final grade
        </h2>
        <div className={formulaClass}>F = (C × (1 − W)) + (E × W)</div>
        <p className="mt-3">
          C = current %, E = exam %, W = exam weight as a decimal. Example: C =
          82%, W = 40%, E = 90% → F = 82×0.6 + 90×0.4 = 85.2%. Required exam for
          target T: E = (T − C×(1−W)) / W (undefined if W = 0).
        </p>
      </section>

      <section id="fg-improve" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to improve your grades
        </h2>
        <p className="mt-3">
          Keep a steady study schedule, review regularly, practice past exams,
          clarify weak topics with instructors, use feedback, avoid cramming,
          and track progress against syllabus weights so effort targets the
          assessments that move the needle most.
        </p>
      </section>

      <section id="fg-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...FINAL_GRADE_FAQS]} />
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
