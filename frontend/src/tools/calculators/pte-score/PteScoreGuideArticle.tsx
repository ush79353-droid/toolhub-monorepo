import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  COMPARISON_TABLE_ROWS,
  CONCORDANCE_SOURCE,
  MODEL_NOTE,
} from './calculation';
import { PTE_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const noteClass = 'mt-3 text-xs leading-relaxed text-muted-foreground';

const related = [
  { slug: 'ielts-score-calculator', label: 'IELTS Score Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  { slug: 'high-school-gpa-calculator', label: 'High School GPA Calculator' },
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
] as const;

export function PteScoreGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          PTE Academic is Pearson’s computer-based English test for study and
          professional pathways. Enter the overall score from your official
          report to see CEFR alignment and published IELTS comparisons.
        </p>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="pte-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is PTE score?
        </h2>
        <p className="mt-3">
          Your PTE Academic overall score (10–90) summarizes English proficiency
          from Pearson’s scoring system. Institutions and immigration bodies may
          request PTE for admission or visa evidence. Communicative skills —
          Listening, Reading, Speaking, and Writing — are also reported; they are
          related to but not the same measure as the overall score.
        </p>
        <div className={calloutClass}>
          Need practice planning? Pair this page with our{' '}
          <Link
            href="/tools/ielts-score-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            IELTS Score Calculator
          </Link>{' '}
          when comparing published concordance values — not as a substitute for
          official Pearson results.
        </div>
      </section>

      <section id="pte-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate PTE score
        </h2>
        <p className="mt-3">
          Pearson calculates PTE Academic using automated and human-scored item
          types across integrated skills. Listening, Reading, Speaking, Writing,
          and integrated tasks contribute to communicative skill scores and the
          overall result. Averaging the four skill scores yourself does not
          reproduce Pearson’s official overall score. This third-party calculator
          only interprets a score you already received.
        </p>
      </section>

      <section id="pte-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use our PTE score calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Open your official PTE Academic score report.</li>
          <li>Find the overall score (10–90).</li>
          <li>Enter that score in the calculator.</li>
          <li>Review the proficiency label and CEFR alignment.</li>
          <li>Check IELTS and TOEFL comparison fields when published data exists.</li>
          <li>Treat comparisons as approximate references, not guarantees.</li>
        </ol>
      </section>

      <section id="pte-comparison" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          PTE score comparison
        </h2>
        <p className="mt-3">
          Concordance shows approximate relationships between tests. Universities
          and governments may use different cut scores even when tables look
          similar.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[28rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left">
                <th className="px-3 py-2 font-semibold text-accent">
                  PTE Academic
                </th>
                <th className="px-3 py-2 font-semibold text-accent">CEFR</th>
                <th className="px-3 py-2 font-semibold text-accent">
                  IELTS Academic
                </th>
                <th className="px-3 py-2 font-semibold text-accent">
                  TOEFL iBT
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_TABLE_ROWS.map((row) => (
                <tr
                  key={row.pteLabel}
                  className="border-b border-slate-200/80 last:border-0"
                >
                  <td className="px-3 py-1.5 tabular-nums">{row.pteLabel}</td>
                  <td className="px-3 py-1.5">{row.cefr}</td>
                  <td className="px-3 py-1.5 tabular-nums">{row.ielts}</td>
                  <td className="px-3 py-1.5 tabular-nums">{row.toefl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={noteClass}>
          {CONCORDANCE_SOURCE} † CEFR A2 begins at PTE 30. * TOEFL ranges are
          CEFR-bridged approximates, not a current direct Pearson PTE–TOEFL
          concordance. ‡ Pearson’s 2017 appendix lists no TOEFL iBT score at C2.
        </p>
      </section>

      <section id="pte-immigration" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          PTE score for immigration
        </h2>
        <p className="mt-3">
          Australia’s Department of Home Affairs and Immigration, Refugees and
          Citizenship Canada publish English requirements by visa or program.
          Minimum overall scores and individual skill floors can differ by
          pathway. Score validity windows also vary. PTE Academic and PTE Core
          are different Pearson products — do not assume a score accepted for
          one pathway or test type is accepted for another. Always confirm the
          current official government and Pearson guidance before you apply.
        </p>
      </section>

      <section id="pte-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...PTE_FAQS]} />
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
