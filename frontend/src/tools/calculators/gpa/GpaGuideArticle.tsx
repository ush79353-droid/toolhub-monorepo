import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { GPA_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
  {
    slug: 'high-school-gpa-calculator',
    label: 'High School GPA Calculator',
  },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
] as const;

const scaleRows = [
  ['A+', '4.0', '4.3', '5.0'],
  ['A', '4.0', '4.0', '5.0'],
  ['A-', '3.7', '3.7', '4.7'],
  ['B+', '3.3', '3.3', '4.3'],
  ['B', '3.0', '3.0', '4.0'],
  ['B-', '2.7', '2.7', '3.7'],
  ['C+', '2.3', '2.3', '3.3'],
  ['C', '2.0', '2.0', '3.0'],
  ['C-', '1.7', '1.7', '2.7'],
  ['D', '1.0', '1.0', '2.0'],
  ['F', '0.0', '0.0', '0.0'],
] as const;

export function GpaGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          Grade Point Average summarizes academic performance by converting
          course grades to points and weighting them by credit hours. Use this
          calculator for semester GPA, cumulative GPA, letter or percentage
          entry, and direct grade points — always confirm your school’s official
          scale.
        </p>
      </section>

      <section id="gpa-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is GPA?
        </h2>
        <p className="mt-3">
          GPA turns letter (or percent) grades into numeric grade points,
          multiplies by credits (quality points), then divides by total credits.
          Higher-credit courses influence GPA more. Semester GPA covers one
          term; cumulative GPA folds prior completed work with credit weighting.
        </p>
      </section>

      <section id="gpa-scale" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          GPA grading scale
        </h2>
        <p className="mt-3">
          Illustrative maps — not universal standards. Many schools use 4.0;
          others use 4.3 (A+), 5.0, percentage conversion, or custom tables.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Letter</th>
                <th className="py-2 pr-2 font-semibold">4.0</th>
                <th className="py-2 pr-2 font-semibold">4.3</th>
                <th className="py-2 font-semibold">5.0</th>
              </tr>
            </thead>
            <tbody>
              {scaleRows.map(([letter, s4, s43, s5]) => (
                <tr key={letter} className="border-b border-border/70">
                  <td className="py-1.5 pr-2">{letter}</td>
                  <td className="py-1.5 pr-2 tabular-nums">{s4}</td>
                  <td className="py-1.5 pr-2 tabular-nums">{s43}</td>
                  <td className="py-1.5 tabular-nums">{s5}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="gpa-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate GPA
        </h2>
        <div className={formulaClass}>GPA = Σ(GP × CH) / Σ(CH)</div>
        <p className="mt-3">
          Example: Math A (4.0×3), Physics B (3.0×4), Chemistry A- (3.7×3),
          English B+ (3.3×2) → quality points 12+12+11.1+6.6 = 41.7 over 12
          credits → GPA ≈ 3.48. (If quality points totaled 45 over 12 credits,
          GPA would be 3.75.)
        </p>
      </section>

      <section id="gpa-cumulative" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate cumulative GPA
        </h2>
        <div className={formulaClass}>
          CGPA = (GPA₁×CH₁ + GPA₂×CH₂) / (CH₁ + CH₂)
        </div>
        <p className="mt-3">
          Example: previous 3.40 × 60 credits plus new 3.80 × 15 → (204 + 57) /
          75 = 3.48. Never average 3.40 and 3.80 without credits.
        </p>
      </section>

      <section id="gpa-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          GPA calculation examples
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Three equal 3-credit courses at A, B, C (4+3+2)/3 = 3.00.</li>
          <li>Four-course worked example above → 3.75 on a 4.0 scale.</li>
          <li>
            Uneven credits: a 5-credit A outweighs a 1-credit C more than the
            reverse.
          </li>
          <li>
            Percent mode uses an explicit band map (e.g. 90–92.99 → 3.7) — confirm
            yours locally.
          </li>
        </ul>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="gpa-improve" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to improve your GPA
        </h2>
        <p className="mt-3">
          Attend class, finish work on time, schedule steady study, review
          regularly, prioritize difficult courses, prepare for exams, use
          instructor feedback, and track credit-weighted progress. Gains are
          gradual — especially after many completed credits.
        </p>
      </section>

      <section id="gpa-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...GPA_FAQS]} />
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
