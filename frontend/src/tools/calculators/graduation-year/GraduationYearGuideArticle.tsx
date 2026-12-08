import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { GRADUATION_YEAR_FAQS } from './content';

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
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
  { slug: 'back-to-school-calculator', label: 'Back-to-School Calculator' },
] as const;

const auRows = [
  ['Year 10', 'Approx. US 10th grade (sophomore)'],
  ['Year 11', 'Approx. US 11th grade (junior)'],
  ['Year 12', 'Approx. US 12th grade (senior)'],
] as const;

export function GraduationYearGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          A graduation year calculator estimates when a student on a standard US
          K–12 path would finish 12th grade, given the grade they are starting
          and the calendar year that school year begins. Useful for parents,
          teachers, and planners — actual dates still depend on local policy.
        </p>
      </section>

      <section id="gy-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use our graduation year calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Select the starting grade (Kindergarten–12th).</li>
          <li>Select the school year begin year (e.g. Fall 2026).</li>
          <li>Read the estimated graduation year and Class of YYYY.</li>
          <li>Use the result for planning; adjust if retention or acceleration applies.</li>
        </ol>
        <p className="mt-3">
          Also see the{' '}
          <Link
            href="/tools/back-to-school-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Back-to-School Calculator
          </Link>{' '}
          for related planning.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="gy-us-system" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate graduation year in the US education system
        </h2>
        <div className={formulaClass}>
          GraduationYear = StartingYear + (13 − StartingGradeIndex)
        </div>
        <p className="mt-3">
          Kindergarten through 12th grade is typically 13 school years. Example:
          Kindergarten beginning Fall 2026 → graduation year 2039. Early entry,
          retention, dual enrollment, or alternative pathways can change the
          outcome — schools do not graduate students solely by calendar years.
        </p>
        <div className={calloutClass}>
          Worked examples for 2026 starts: K → 2039 · 9th → 2030 · 12th → 2027.
        </div>
      </section>

      <section id="gy-hs-years" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How many years is high school?
        </h2>
        <p className="mt-3">
          Traditional US high school covers four grades: 9th (freshman), 10th
          (sophomore), 11th (junior), and 12th (senior). Completing those four
          academic years—and meeting credit requirements—leads to a diploma.
        </p>
      </section>

      <section id="gy-levels" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Understanding high school years and grade levels
        </h2>
        <p className="mt-3">
          Broad US stages: primary (elementary), secondary (middle/high), then
          optional postsecondary. Graduation eligibility depends on credits,
          assessments, and district rules—not only years of attendance.
        </p>
      </section>

      <section id="gy-au" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Australian grades to US: How do they compare?
        </h2>
        <p className="mt-3">
          Approximate senior-secondary mapping only — entry ages and state rules
          differ:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Australia</th>
                <th className="py-2 font-semibold">Approx. US</th>
              </tr>
            </thead>
            <tbody>
              {auRows.map(([au, us]) => (
                <tr key={au} className="border-b border-border/70">
                  <td className="py-1.5 pr-2">{au}</td>
                  <td className="py-1.5">{us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Equivalencies are illustrative, not exact official conversions.
        </p>
      </section>

      <section id="gy-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...GRADUATION_YEAR_FAQS]} />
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
