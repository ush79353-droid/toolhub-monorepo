import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { MB_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function MultiplyingBinomialsGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="mb-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Multiplying binomials
        </h2>
        <p className="mt-3">
          Welcome to Omega&apos;s multiplying binomials calculator — a focused
          case of polynomial multiplication that expands two linear binomials
          into a quadratic using FOIL.
        </p>
      </section>

      <section id="mb-binom" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Binomials, polynomials
        </h2>
        <p className="mt-3">
          A binomial is a polynomial with exactly two nonzero terms (for
          example x + 2 or 3x − 2). Multiplying two linear binomials usually
          yields a quadratic trinomial.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          x + 2 · 3x − 2 · (a₁x + b₁)(a₂x + b₂)
        </div>
      </section>

      <section id="mb-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to multiply binomials?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>First — multiply the leading terms.</li>
          <li>Outer — multiply the outer terms.</li>
          <li>Inner — multiply the inner terms.</li>
          <li>Last — multiply the constants.</li>
          <li>Combine like terms for the final polynomial.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          = a₁a₂x² + (a₁b₂ + a₂b₁)x + b₁b₂
        </div>
      </section>

      <section id="mb-foil" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FOIL method formula
        </h2>
        <p className="mt-3">
          (a + b)(c + d) = ac + ad + bc + bd. With variables: (ax + b)(cx + d) =
          acx² + (ad + bc)x + bd.
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          The two middle products become a single linear coefficient after
          combining.
        </p>
      </section>

      <section id="mb-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Example: using the multiplying binomials calculator
        </h2>
        <p className="mt-3">
          (3x − 2)(x + 5) → a₁ = 3, b₁ = −2, a₂ = 1, b₂ = 5 → c₁ = 3, c₂ = 13,
          c₃ = −10 → 3x² + 13x − 10.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          3x² + 15x − 2x − 10 = 3x² + 13x − 10
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="mb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...MB_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/foil-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              FOIL Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/factoring-trinomials-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Factoring Trinomials Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>
    </div>
  );
}
