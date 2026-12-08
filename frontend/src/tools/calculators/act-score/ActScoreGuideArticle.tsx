import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CONVERSION_SOURCE } from './calculation';
import { ACT_FAQS, EXAMPLES } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'sat-score-calculator', label: 'SAT® Score Calculator' },
  {
    slug: 'high-school-gpa-calculator',
    label: 'High School GPA Calculator',
  },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
] as const;

export function ActScoreGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="act-good" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a good ACT score?
        </h2>
        <p className="mt-3">
          The ACT (American College Testing) is a standardized college-admissions
          exam with English, Mathematics, Reading, and Science sections. Each
          section and the composite use a 1–36 scale.
        </p>
        <p className="mt-3">
          A “good” score depends on target colleges, scholarships, and the
          applicant pool. Roughly, composites around 24+ are often viewed as
          strong in many contexts, while 30+ is more competitive — never a
          guarantee of admission.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>What is the average ACT score for my class year?</li>
          <li>Is the ACT harder than the SAT for me?</li>
          <li>Is 37 a good ACT score? (Hint: the max is 36.)</li>
        </ul>
      </section>

      <section id="act-scored" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How is the ACT scored?
        </h2>
        <p className="mt-3">
          Your <strong>raw score</strong> is the count of correct answers
          (classic maxima: English 75, Math 60, Reading 40, Science 40). Raw
          scores convert to <strong>scaled</strong> 1–36 scores with a form-
          specific table. The composite averages the four scaled scores.
        </p>
        <div className={formulaClass}>
          Composite = round((English + Math + Reading + Science) / 4)
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{CONVERSION_SOURCE}</p>
        <div className={calloutClass}>
          Example (scaled scores): 30, 28, 32, 30 → composite{' '}
          {EXAMPLES.compositeDemo}.
        </div>
      </section>

      <section id="act-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use ACT score calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Select your English raw score (0–75).</li>
          <li>Select your Mathematics raw score (0–60).</li>
          <li>Select your Reading raw score (0–40).</li>
          <li>Select your Science raw score (0–40).</li>
          <li>Review estimated scaled scores and the composite (1–36).</li>
        </ol>
        <p className="mt-3">
          Results are estimates when your official form’s concordance differs.
          Track coursework with the{' '}
          <Link
            href="/tools/high-school-gpa-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            High School GPA Calculator
          </Link>
          .
        </p>
      </section>

      <section id="act-sat" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Is the ACT harder than the SAT?
        </h2>
        <p className="mt-3">
          Neither test is universally harder — it depends on pacing and
          strengths. Compare with a practice SAT as well.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">ACT</th>
                <th className="py-2 font-semibold">SAT</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">English, Math, Reading, Science</td>
                <td className="py-2">Reading &amp; Writing, Math</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Composite 1–36</td>
                <td className="py-2">Total 400–1600</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Separate Science section</td>
                <td className="py-2">Science skills woven into other areas</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3">
          Try the{' '}
          <Link
            href="/tools/sat-score-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            SAT® Score Calculator
          </Link>
          .
        </p>
      </section>

      <section id="act-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ACT_FAQS]} />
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
                className="font-medium text-primary underline-offset-2 hover:underline"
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
