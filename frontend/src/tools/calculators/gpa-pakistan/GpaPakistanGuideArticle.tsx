import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { GPA_PAKISTAN_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
  {
    slug: 'high-school-gpa-calculator',
    label: 'High School GPA Calculator',
  },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
] as const;

const fourPoint = [
  ['A+', '4.00'],
  ['A', '4.00'],
  ['A-', '3.70'],
  ['B+', '3.30'],
  ['B', '3.00'],
  ['B-', '2.70'],
  ['C+', '2.30'],
  ['C', '2.00'],
  ['C-', '1.70'],
  ['D', '1.00'],
  ['F', '0.00'],
] as const;

const fivePoint = [
  ['A+', '5.00'],
  ['A', '4.70'],
  ['A-', '4.30'],
  ['B+', '4.00'],
  ['B', '3.70'],
  ['B-', '3.30'],
  ['C+', '3.00'],
  ['C', '2.70'],
  ['C-', '2.30'],
  ['D', '1.00'],
  ['F', '0.00'],
] as const;

export function GpaPakistanGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          Pakistani universities typically report semester GPA and cumulative
          CGPA using credit-hour weighting and letter→grade-point maps that vary
          by institution. This calculator estimates results for illustrative 4.0
          and 5.0 maps or a custom university table — always confirm your
          prospectus.
        </p>
      </section>

      <section id="pk-gpa-tool" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          GPA Calculator Pakistan
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Select four-point, five-point, or university-specific scale.</li>
          <li>Choose semester GPA or CGPA mode.</li>
          <li>Enter each course grade and credit hours (or CGPA inputs).</li>
          <li>Review GPA / max scale and the proportional % estimate.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pk-gpa-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          GPA calculation formula
        </h2>
        <div className={formulaClass}>
          GPA = Total Weighted Grade Points ÷ Total Credit Hours
        </div>
        <p className="mt-3">
          Example: A×3 + B+×3 + A-×4 + B×2 on a 4.0 map → 12 + 9.9 + 14.8 + 6 =
          42.7 quality points over 12 credits → GPA ≈ 3.56.
        </p>
      </section>

      <section id="pk-gpa-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate your GPA
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Identify your university grading scale.</li>
          <li>Convert each letter grade to grade points.</li>
          <li>Note each course’s credit hours.</li>
          <li>Multiply grade points by credits for each course.</li>
          <li>Sum weighted points and sum credits.</li>
          <li>Divide total weighted points by total credits.</li>
          <li>Display with two decimals; keep full precision inside.</li>
        </ol>
      </section>

      <section id="pk-gpa-chart" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          GPA scale chart and grade points
        </h2>
        <p className="mt-3">
          Conversion tables differ across Pakistani universities. The charts
          below are example configurations for planning only — not official HEC
          standards.
        </p>
      </section>

      <section id="pk-gpa-four" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Four-point GPA scale
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[14rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Letter</th>
                <th className="py-2 font-semibold">Points</th>
              </tr>
            </thead>
            <tbody>
              {fourPoint.map(([letter, pts]) => (
                <tr key={letter} className="border-b border-border/70">
                  <td className="py-1.5 pr-2">{letter}</td>
                  <td className="py-1.5 tabular-nums">{pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pk-gpa-five" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Five-point GPA scale
        </h2>
        <p className="mt-3">
          Some institutions publish a 5.0 maximum. Illustrative defaults (edit
          under university-specific mode if yours differs):
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[14rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Letter</th>
                <th className="py-2 font-semibold">Points</th>
              </tr>
            </thead>
            <tbody>
              {fivePoint.map(([letter, pts]) => (
                <tr key={letter} className="border-b border-border/70">
                  <td className="py-1.5 pr-2">{letter}</td>
                  <td className="py-1.5 tabular-nums">{pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pk-gpa-percent" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Convert GPA to percentage
        </h2>
        <div className={formulaClass}>
          Percentage ≈ (GPA ÷ Maximum GPA) × 100
        </div>
        <p className="mt-3">
          Examples (proportional only): 3.0/4.0 → 75%; 3.5/4.0 → 87.5%; 4.0/4.0
          → 100%; 4.0/5.0 → 80%. Prefer your university’s published conversion
          when available.
        </p>
        <div className={calloutClass}>
          This proportional estimate is not an official HEC or university
          formula.
        </div>
      </section>

      <section id="pk-gpa-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...GPA_PAKISTAN_FAQS]} />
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
