import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import {
  ACADEMIC_READING_RANGES,
  BAND_DESCRIPTORS,
  CONVERSION_SOURCE,
  GENERAL_READING_RANGES,
  LISTENING_RANGES,
} from './conversion-tables';
import { IELTS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'ap-lang-score-calculator', label: 'AP Lang Score Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  { slug: 'high-school-gpa-calculator', label: 'High School GPA Calculator' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
] as const;

function RangeTable({
  title,
  ranges,
}: {
  title: string;
  ranges: readonly (readonly [number, number, number])[];
}) {
  return (
    <div className="mt-4 overflow-x-auto">
      <h3 className="mb-2 text-base font-semibold text-accent">{title}</h3>
      <table className="w-full min-w-[16rem] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left">
            <th className="py-2 pr-2 font-semibold">Correct answers</th>
            <th className="py-2 font-semibold">Band</th>
          </tr>
        </thead>
        <tbody>
          {ranges.map(([min, max, band]) => (
            <tr key={`${min}-${max}-${band}`} className="border-b border-border/70">
              <td className="py-1.5 pr-2 tabular-nums">
                {min === max ? min : `${min}–${max}`}
              </td>
              <td className="py-1.5 tabular-nums">{band.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function IeltsScoreGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          The International English Language Testing System (IELTS) measures
          Listening, Reading, Writing, and Speaking for study, work, and
          migration. This calculator estimates module bands and the overall
          score using published approximate raw→band tables and official
          overall rounding.
        </p>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="ielts-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is IELTS?
        </h2>
        <p className="mt-3">
          IELTS Academic supports university and professional registration.
          IELTS General Training supports many migration and vocational
          pathways. Both share Listening, Writing, and Speaking formats;
          Reading content and conversion tables differ.
        </p>
      </section>

      <section id="ielts-scored" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How IELTS is scored
        </h2>
        <div className={formulaClass}>
          Overall = (L + R + W + S) / 4 → official .25 / .75 rounding
        </div>
        <p className="mt-3">
          Each module is reported on a 0–9 scale (whole or half bands). The
          overall band averages the four modules, then rounds: .00–.24 down;
          .25–.74 to .5; .75–.99 up.
        </p>
      </section>

      <section id="ielts-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the IELTS score calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Select Academic or General Training.</li>
          <li>Enter Listening correct answers (0–40).</li>
          <li>Enter Reading correct answers (0–40).</li>
          <li>Enter estimated Writing (direct or criteria).</li>
          <li>Enter estimated Speaking (direct or criteria).</li>
          <li>Review module bands, average, and overall band.</li>
        </ol>
      </section>

      <section id="ielts-listening" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          IELTS Listening score conversion
        </h2>
        <p className="mt-3">
          Listening has 40 questions. Raw marks convert to a band. Same table
          for Academic and General Training. {CONVERSION_SOURCE}
        </p>
        <RangeTable title="Listening (illustrative)" ranges={LISTENING_RANGES} />
      </section>

      <section id="ielts-reading" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          IELTS Reading score conversion
        </h2>
        <p className="mt-3">
          Academic Reading is typically denser; General Training often needs
          more correct answers for the same band. Never mix the two tables.
        </p>
        <RangeTable
          title="Academic Reading (illustrative)"
          ranges={ACADEMIC_READING_RANGES}
        />
        <RangeTable
          title="General Training Reading (illustrative)"
          ranges={GENERAL_READING_RANGES}
        />
      </section>

      <section id="ielts-range" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          IELTS score range — What is a good IELTS score?
        </h2>
        <p className="mt-3">
          Band 9 is expert; 8 very good; 7 good; 6 competent; 5 modest; 4 and
          below more limited. “Good” depends on the receiving organization —
          never treat one band as a universal admission guarantee.
        </p>
      </section>

      <section id="ielts-descriptors" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          IELTS band descriptors
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Band</th>
                <th className="py-2 pr-2 font-semibold">Label</th>
                <th className="py-2 font-semibold">Interpretation</th>
              </tr>
            </thead>
            <tbody>
              {BAND_DESCRIPTORS.map((d) => (
                <tr key={d.band} className="border-b border-border/70">
                  <td className="py-1.5 pr-2 tabular-nums">{d.band}</td>
                  <td className="py-1.5 pr-2">{d.label}</td>
                  <td className="py-1.5">{d.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ielts-conversion" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          IELTS score conversion
        </h2>
        <p className="mt-3">
          Listening and Reading convert raw marks → bands. Writing and
          Speaking use examiner criteria (or your estimate). Overall =
          average of four, then rounding. Example: 7.5, 7.0, 6.5, 7.0 →
          average 7.0 → overall 7.0.
        </p>
      </section>

      <section id="ielts-good" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a good IELTS score?
        </h2>
        <p className="mt-3">
          Compare your estimate with the specific score listed by your
          university, employer, or immigration authority. Related:{' '}
          <Link
            href="/tools/grade-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Grade Calculator
          </Link>
          .
        </p>
      </section>

      <section id="ielts-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...IELTS_FAQS]} />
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
