import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { FOIL_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function FoilGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="foil-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the FOIL method?
        </h2>
        <p className="mt-3">
          FOIL multiplies two binomials: First, Outer, Inner, Last — then combine
          like terms. It is the distributive property specialized to two
          binomials.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          (a + b)(c + d) = ac + ad + bc + bd
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          (ax + b)(cx + d) = acx² + (ad + bc)x + bd
        </div>
      </section>

      <section id="foil-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to do the FOIL method?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Write both binomials.</li>
          <li>Multiply First, Outer, Inner, and Last pairs.</li>
          <li>Write all four products.</li>
          <li>Combine like terms and simplify.</li>
        </ol>
        <p className={`mt-4 ${calloutClass}`}>
          Watch signs carefully — FOIL only covers products of two binomials.
        </p>
      </section>

      <section id="foil-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do you use this FOIL calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose Linear, General, or Reverse FOIL.</li>
          <li>Enter coefficients or binomial expressions.</li>
          <li>Read the FOIL table, simplified result, and steps.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="foil-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FOIL method examples
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>(x + 2)(x + 3) → x² + 5x + 6</li>
          <li>(x − 2)(x + 4) → x² + 2x − 8</li>
          <li>(2x + 3)(x + 5) → 2x² + 13x + 15</li>
          <li>(3x − 2)(2x + 4) → 6x² + 8x − 8</li>
          <li>(2x − 3)(3x − 4) → 6x² − 17x + 12</li>
        </ul>
      </section>

      <section id="foil-reverse" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Reverse FOIL method
        </h2>
        <p className="mt-3">
          From ax² + bx + c, recover (px + q)(rx + s) when rational factors
          exist. Example: x² + 5x + 6 → (x + 2)(x + 3). Same engine as factoring
          trinomials / AC method — not every quadratic factors over the
          rationals.
        </p>
      </section>

      <section id="foil-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...FOIL_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/factoring-trinomials-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Factoring Trinomials Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/completing-the-square-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Completing the Square Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/binomial-coefficient-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Binomial Coefficient Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/discriminant-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Discriminant Calculator
            </Link>
          </li>
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
