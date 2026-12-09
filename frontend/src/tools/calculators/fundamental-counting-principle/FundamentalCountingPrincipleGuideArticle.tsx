import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { FCP_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function FundamentalCountingPrincipleGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="fcp-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the Fundamental Counting Principle?
        </h2>
        <p className="mt-3">
          If a process has successive stages and each stage has a fixed number of
          choices, the total number of outcomes is the product of those counts.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          N = n₁ × n₂ × ⋯ × nₖ
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Multiply for successive combined choices; add only for mutually
          exclusive alternatives in the same stage. Restricted later choices
          (no repetition) change the nᵢ values — enter the actual available
          counts.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="fcp-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Fundamental Counting Principle examples
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          Outfits: 4×3×2 = 24 · Meals: 3×4×2 = 24 · Digits (repeat OK): 10×10×10
          = 1,000
          <br />
          Travel: 3×2×4 = 24 · Permutation-style: 3×2×1 = 6
        </div>
        <p className="mt-3">
          Password example assumes repetition is allowed at every position. If
          digits cannot repeat, later stages shrink.
        </p>
      </section>

      <section id="fcp-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Using the Fundamental Counting Principle Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Identify each stage in the process.</li>
          <li>Enter the number of choices at each stage.</li>
          <li>Add or remove stages as needed.</li>
          <li>Read N, the formula, and the multiplication steps.</li>
        </ol>
        <p className={`mt-4 ${calloutClass}`}>
          Tip: start with the default four stages, then add more if your process
          has extra decisions.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="fcp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...FCP_FAQS]} />
        </div>
      </section>
    </div>
  );
}
