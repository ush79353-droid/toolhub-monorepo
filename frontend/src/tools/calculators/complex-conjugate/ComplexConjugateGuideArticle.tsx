import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { CC_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function ComplexConjugateGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="cc-complex" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Complex numbers
        </h2>
        <p className="mt-3">
          Complex numbers extend the reals with the imaginary unit i = √(−1). A
          general complex number is z = a + bi, with real part a and imaginary
          coefficient b.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Examples: 3 + 4i, 5 − 2i, −6 + 7i, and the real number 8.
        </p>
      </section>

      <section id="cc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a complex conjugate?
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          z = a + bi → z̄ = a − bi
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
        <p className={`mt-4 ${calloutClass}`}>
          Example: z = 3 + 5i has conjugate z̄ = 3 − 5i.
        </p>
      </section>

      <section id="cc-geometry" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Geometrical representation of complex conjugates
        </h2>
        <p className="mt-3">
          Plot z = a + bi at (a, b). Its conjugate sits at (a, −b) — a reflection
          across the real axis. The calculator chart updates as you edit a and b.
        </p>
      </section>

      <section id="cc-props" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Complex conjugate properties
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>z + z̄ = 2a</li>
          <li>z − z̄ = 2bi</li>
          <li>z · z̄ = a² + b² = |z|²</li>
          <li>|z| = √(z · z̄)</li>
          <li>z̄̄ = z</li>
          <li>conjugate of a sum or product splits across the operation</li>
        </ul>
      </section>

      <section id="cc-pairs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Complex conjugate pairs
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Original</th>
                <th className="py-2 font-semibold">Conjugate</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[
                ['2 + 3i', '2 − 3i'],
                ['5 − 4i', '5 + 4i'],
                ['−3 + 7i', '−3 − 7i'],
                ['8 + i', '8 − i'],
                ['6i', '−6i'],
                ['9', '9'],
              ].map(([z, c]) => (
                <tr key={z} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums text-accent">{z}</td>
                  <td className="py-2 tabular-nums">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="cc-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of calculating complex conjugates
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>3 + 4i → 3 − 4i</li>
          <li>7 − 2i → 7 + 2i</li>
          <li>−5 + 6i → −5 − 6i</li>
          <li>8 → 8</li>
          <li>−9i → 9i</li>
        </ul>
      </section>

      <section id="cc-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Using the complex conjugate calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter the real part a.</li>
          <li>Enter the imaginary part b.</li>
          <li>Read z̄, properties, and the plane plot.</li>
        </ol>
      </section>

      <section id="cc-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Applications of complex conjugates
        </h2>
        <p className="mt-3">
          Conjugates appear in division of complex numbers, AC circuit analysis,
          signal processing, and computing moduli via (a + bi)(a − bi) = a² + b².
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="cc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CC_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            <Link
              href="/tools/completing-the-square-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Completing the Square Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/binomial-coefficient-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Binomial Coefficient Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/bessel-function-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Bessel Function Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
