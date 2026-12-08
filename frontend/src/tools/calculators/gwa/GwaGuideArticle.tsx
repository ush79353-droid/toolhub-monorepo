import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { GWA_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  { slug: 'gpa-calculator-pakistan', label: 'GPA Calculator Pakistan' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'grade-curve-calculator', label: 'Grade Curve Calculator' },
] as const;

const pointScaleRows = [
  ['1.00', 'Excellent / A'],
  ['1.25–1.50', 'Very Good / A−–B+'],
  ['1.75–2.00', 'Good / B'],
  ['2.25–2.75', 'Satisfactory / B−–C+'],
  ['3.00', 'Passing / C'],
  ['4.00', 'Conditional (school-specific)'],
  ['5.00', 'Failed / F'],
] as const;

const letterRows = [
  ['A+', '1.00'],
  ['A', '1.25'],
  ['A-', '1.50'],
  ['B+', '1.75'],
  ['B', '2.00'],
  ['B-', '2.25'],
  ['C+', '2.50'],
  ['C', '2.75'],
  ['C-', '3.00'],
  ['D+', '3.50'],
  ['D', '4.00'],
  ['D-', '4.50'],
  ['F', '5.00'],
] as const;

export function GwaGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          General Weighted Average (GWA) summarizes college performance by
          weighting each course grade by its academic units. Students, parents,
          and academic planners use GWA to estimate standing before official
          transcripts — always verify your university’s scale.
        </p>
      </section>

      <section id="gwa-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is GWA?
        </h2>
        <p className="mt-3">
          GWA is a unit-weighted average of course grades. Unlike a simple
          average, a 5-unit major subject moves GWA more than a 1-unit elective
          with the same mark. GPA tools often use 4.0 letter maps; Philippine
          GWA commonly uses a 1.00–5.00 scale where lower numbers are better, or
          percent grades weighted the same way.
        </p>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="gwa-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to compute GWA in college
        </h2>
        <div className={formulaClass}>GWA = Σ(Grade × Units) / Σ(Units)</div>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>List each course’s numerical grade (or converted letter).</li>
          <li>List academic units for each course.</li>
          <li>Multiply grade × units for every course.</li>
          <li>Sum weighted grades and sum units.</li>
          <li>Divide total weighted grades by total units.</li>
        </ol>
        <p className="mt-3">
          Policies for incomplete marks, retakes, and honors vary by school—do
          not treat calendar years alone as graduation eligibility.
        </p>
      </section>

      <section id="gwa-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Example of how to compute general weighted average in college
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Course</th>
                <th className="py-2 pr-2 font-semibold">Grade</th>
                <th className="py-2 pr-2 font-semibold">Units</th>
                <th className="py-2 font-semibold">Weighted</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/70">
                <td className="py-1.5 pr-2">Mathematics</td>
                <td className="py-1.5 pr-2 tabular-nums">1.50</td>
                <td className="py-1.5 pr-2 tabular-nums">3</td>
                <td className="py-1.5 tabular-nums">4.50</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-1.5 pr-2">Physics</td>
                <td className="py-1.5 pr-2 tabular-nums">2.00</td>
                <td className="py-1.5 pr-2 tabular-nums">3</td>
                <td className="py-1.5 tabular-nums">6.00</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-1.5 pr-2">Biology</td>
                <td className="py-1.5 pr-2 tabular-nums">1.75</td>
                <td className="py-1.5 pr-2 tabular-nums">2</td>
                <td className="py-1.5 tabular-nums">3.50</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3">
          Total weighted = 14.00 · total units = 8 · GWA = 14 ÷ 8 ={' '}
          <strong>1.75</strong>.
        </p>
      </section>

      <section id="gwa-tables" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Grade-point equivalency tables
        </h2>
        <p className="mt-3">
          Illustrative references only — not universal Philippine university
          standards.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Grade-point scale equivalency
        </h3>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Grade point</th>
                <th className="py-2 font-semibold">Typical meaning</th>
              </tr>
            </thead>
            <tbody>
              {pointScaleRows.map(([gp, meaning]) => (
                <tr key={gp} className="border-b border-border/70">
                  <td className="py-1.5 pr-2 tabular-nums">{gp}</td>
                  <td className="py-1.5">{meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="mt-6 text-base font-semibold text-accent">
          Expanded letter-grade equivalency
        </h3>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[14rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Letter</th>
                <th className="py-2 font-semibold">Illustrative points</th>
              </tr>
            </thead>
            <tbody>
              {letterRows.map(([letter, pts]) => (
                <tr key={letter} className="border-b border-border/70">
                  <td className="py-1.5 pr-2">{letter}</td>
                  <td className="py-1.5 tabular-nums">{pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="gwa-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this GWA calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Select your grading system.</li>
          <li>Enter each course grade and academic units.</li>
          <li>Add or remove course rows as needed (up to 30).</li>
          <li>Review GWA and the calculation breakdown.</li>
          <li>Confirm results against your registrar’s rules.</li>
        </ol>
        <p className="mt-3">
          For per-assignment course averages, see the{' '}
          <Link
            href="/tools/grade-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Grade Calculator
          </Link>
          .
        </p>
      </section>

      <section id="gwa-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...GWA_FAQS]} />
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
