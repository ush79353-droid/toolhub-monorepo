import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { EF_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function EgyptianFractionsGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ef-math" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Egyptian math
        </h2>
        <p className="mt-3">
          Ancient Egyptian arithmetic favored unit fractions (numerator 1).
          Tables and algorithms helped scribes rewrite other rationals as sums
          of those unit fractions.
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          Modern “Egyptian fraction” means a sum of distinct unit fractions —
          historically motivated, mathematically precise.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="ef-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is an Egyptian fraction?
        </h2>
        <p className="mt-3">
          Unit fractions look like 1/2, 1/3, 1/4, …. An Egyptian expansion writes
          a positive fraction as a sum of distinct ones.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          2/3 = 1/2 + 1/6 · 3/4 = 1/2 + 1/4 · 5/6 = 1/2 + 1/3
        </div>
      </section>

      <section id="ef-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Applications of Egyptian fractions
        </h2>
        <p className="mt-3">
          Useful for historical arithmetic, sharing/distribution puzzles,
          rational representations, and teaching fraction decomposition in
          number theory courses.
        </p>
      </section>

      <section id="ef-greedy" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Greedy algorithm
        </h2>
        <p className="mt-3">
          For remainder a/b &gt; 0 take n = ⌈b/a⌉, then replace a/b with
          a/b − 1/n = (an − b)/(bn), simplify, and repeat.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          3/7 → ⌈7/3⌉ = 3 → 3/7 − 1/3 = 2/21
          <br />
          2/21 → ⌈21/2⌉ = 11 → 2/21 − 1/11 = 1/231
          <br />
          3/7 = 1/3 + 1/11 + 1/231
        </div>
        <p className="mt-3">
          Other algorithms can produce different valid expansions; this
          calculator implements greedy only.
        </p>
      </section>

      <section id="ef-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Worked examples
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          4/5 = 1/2 + 1/4 + 1/20 · 6/8 → 3/4 = 1/2 + 1/4
          <br />
          7/4 = 1 + 1/2 + 1/4 · 1/2 = 1/2
        </div>
      </section>

      <section id="ef-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use our Egyptian fraction calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Enter a non-negative numerator.</li>
          <li>Enter a positive denominator.</li>
          <li>Read the greedy expansion and verification badge.</li>
          <li>Expand the step cards or full log as needed.</li>
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="ef-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...EF_FAQS]} />
        </div>
      </section>
    </div>
  );
}
