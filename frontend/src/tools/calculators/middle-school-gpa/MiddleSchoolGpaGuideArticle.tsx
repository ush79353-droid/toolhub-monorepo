import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { MS_GPA_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  { slug: 'high-school-gpa-calculator', label: 'High School GPA Calculator' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
] as const;

const scaleRows = [
  ['A+', '4.3'],
  ['A', '4.0'],
  ['A-', '3.7'],
  ['B+', '3.3'],
  ['B', '3.0'],
  ['B-', '2.7'],
  ['C+', '2.3'],
  ['C', '2.0'],
  ['C-', '1.7'],
  ['D+', '1.3'],
  ['D', '1.0'],
  ['D-', '0.7'],
  ['F', '0.0'],
] as const;

export function MiddleSchoolGpaGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          Middle school GPA turns letter grades into grade points and averages
          them—optionally by credits. Students, parents, and teachers use it to
          track progress. Scales differ by school; this tool’s default A+ = 4.3
          map is illustrative.
        </p>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="ms-avg" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the average GPA?
        </h2>
        <p className="mt-3">
          GPA summarizes course performance on a points scale. Unweighted GPA
          averages points equally; weighted GPA uses credits. A 4.0 often means
          excellent marks on a traditional scale, but some schools allow A+ =
          4.3.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[14rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Grade</th>
                <th className="py-2 font-semibold">Grade Point</th>
              </tr>
            </thead>
            <tbody>
              {scaleRows.map(([letter, pts]) => (
                <tr key={letter} className="border-b border-border/70">
                  <td className="py-1.5 pr-2">{letter}</td>
                  <td className="py-1.5 tabular-nums">{pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ms-purpose" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Purpose of school grades
        </h2>
        <p className="mt-3">
          Grades measure academic performance, highlight strengths and gaps,
          support study habits, and help teachers and parents monitor progress
          as students prepare for high school.
        </p>
      </section>

      <section id="ms-improve" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What can I do to improve my middle school grades?
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Identify subjects that need improvement.</li>
          <li>Create a realistic study schedule.</li>
          <li>Complete homework on time.</li>
          <li>Ask teachers for clarification.</li>
          <li>Practice regularly and review past lessons.</li>
          <li>Take short study breaks.</li>
          <li>Monitor progress with this calculator.</li>
        </ol>
        <p className="mt-3">
          Short, focused study blocks with breaks often help more than long
          unfocused sessions—adjust the schedule to what works for you.
        </p>
      </section>

      <section id="ms-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate middle school GPA
        </h2>
        <div className={formulaClass}>
          Unweighted GPA = Σ(grade points) / number of courses
        </div>
        <div className={formulaClass}>
          Weighted GPA = Σ(grade points × credits) / Σ(credits)
        </div>
        <p className="mt-3">
          Cumulative GPA folds prior GPA×credits with the current term the same
          way colleges do—never average two GPAs without credits.
        </p>
      </section>

      <section id="ms-practice" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Middle school GPA calculator in practice
        </h2>
        <p className="mt-3">
          Example: Math A (4.0), English B+ (3.3), Social Studies B (3.0),
          Science A- (3.7), Spanish B (3.0).
        </p>
        <p className="mt-3">
          GPA = (4.0 + 3.3 + 3.0 + 3.7 + 3.0) / 5 = 17.0 / 5 ={' '}
          <strong>3.40</strong>. Use the breakdown to spot subjects to improve.
        </p>
      </section>

      <section id="ms-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MS_GPA_FAQS]} />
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
