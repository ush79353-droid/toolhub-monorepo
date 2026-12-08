import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { HS_GPA_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'grade-curve-calculator', label: 'Grade Curve Calculator' },
  { slug: 'gpa-calculator-pakistan', label: 'GPA Calculator Pakistan' },
  {
    slug: 'gwa-calculator-general-weighted-average',
    label: 'GWA Calculator',
  },
] as const;

const scaleRows = [
  ['A+', '97–100', '4.0', 'Excellent'],
  ['A', '93–96', '4.0', 'Excellent'],
  ['A-', '90–92', '3.7', 'Very good'],
  ['B+', '87–89', '3.3', 'Good'],
  ['B', '83–86', '3.0', 'Good'],
  ['B-', '80–82', '2.7', 'Above average'],
  ['C+', '77–79', '2.3', 'Average'],
  ['C', '73–76', '2.0', 'Average'],
  ['C-', '70–72', '1.7', 'Below average'],
  ['D+', '67–69', '1.3', 'Poor'],
  ['D', '63–66', '1.0', 'Poor'],
  ['D-', '60–62', '0.7', 'Minimal pass'],
  ['F', '0–59', '0.0', 'Failing'],
] as const;

export function HighSchoolGpaGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          High school GPA summarizes course performance with credit weighting.
          Use this calculator for unweighted 4.0-style averages or weighted
          Honors/AP/IB bonuses — always match your school’s published scale.
        </p>
      </section>

      <section id="hs-gpa-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is high school GPA?
        </h2>
        <p className="mt-3">
          Grade Point Average converts letter or percent marks into points,
          multiplies by credits, then divides by total credits. Higher-credit
          courses influence GPA more. Students and counselors use GPA for
          transcripts, class rank estimates, and college planning.
        </p>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="hs-gpa-scale" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          High school GPA scale
        </h2>
        <p className="mt-3">
          Illustrative 4.0 map with common percent bands — not a universal
          standard.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[24rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Letter</th>
                <th className="py-2 pr-2 font-semibold">% (illust.)</th>
                <th className="py-2 pr-2 font-semibold">Points</th>
                <th className="py-2 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              {scaleRows.map(([letter, pct, pts, desc]) => (
                <tr key={letter} className="border-b border-border/70">
                  <td className="py-1.5 pr-2">{letter}</td>
                  <td className="py-1.5 pr-2 tabular-nums">{pct}</td>
                  <td className="py-1.5 pr-2 tabular-nums">{pts}</td>
                  <td className="py-1.5">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="hs-gpa-weighted" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Weighted vs. unweighted GPA
        </h2>
        <p className="mt-3">
          <strong>Unweighted</strong> uses base points only (often capped at
          4.0). <strong>Weighted</strong> adds bonuses for advanced courses
          (example defaults: Honors +0.5, AP/IB +1.0). Weighted GPA can exceed
          4.0 when policy allows.
        </p>
        <p className="mt-3">
          Example: A in AP (4.0+1.0) and B in regular (3.0) with 1 credit each →
          unweighted (4+3)/2 = 3.50 · weighted (5+3)/2 = 4.00.
        </p>
      </section>

      <section id="hs-gpa-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate high school GPA
        </h2>
        <div className={formulaClass}>
          GPA = Σ(GradePoints × Credits) / Σ(Credits)
        </div>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Convert each grade to points.</li>
          <li>For weighted GPA, add the course-type bonus.</li>
          <li>Multiply by credits.</li>
          <li>Sum quality points and credits.</li>
          <li>Divide total quality points by total credits.</li>
        </ol>
        <p className="mt-3">
          A, B, C with 1 credit each → (4+3+2)/3 = <strong>3.00</strong>.
        </p>
      </section>

      <section id="hs-gpa-credits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Calculating high school GPA with credits
        </h2>
        <p className="mt-3">
          Different credits change the result: 4.0×3 + 3.0×1 over 4 credits =
          15/4 = <strong>3.75</strong>. Never average letter grades without
          credits.
        </p>
      </section>

      <section id="hs-gpa-good" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a good GPA in high school?
        </h2>
        <p className="mt-3">
          “Good” depends on your school, course rigor, and goals. Use unweighted
          for a common baseline and weighted when comparing advanced coursework
          under local policy. Colleges may recalculate GPA with their own rules.
        </p>
        <p className="mt-3">
          Step-by-step in the calculator: pick method → scale → enter courses →
          set types/bonuses → review breakdown. Related:{' '}
          <Link
            href="/tools/gpa-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            GPA Calculator
          </Link>
          .
        </p>
      </section>

      <section id="hs-gpa-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...HS_GPA_FAQS]} />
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
