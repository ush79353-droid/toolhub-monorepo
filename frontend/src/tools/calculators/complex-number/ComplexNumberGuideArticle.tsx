import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { CN_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function ComplexNumberGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="cn-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a complex number? – Complex number definition
        </h2>
        <p className="mt-3">
          A complex number has a real part and an imaginary part: z = a + bi,
          where i² = −1. Examples: 3 + 4i, 5 − 2i, −7 + 6i, and the real number
          8.
        </p>
        <div className={`mt-4 ${formulaClass}`}>z = a + bi, i² = −1</div>
      </section>

      <section id="cn-polar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Polar form of complex numbers
        </h2>
        <p className="mt-3">
          Instead of a and b you can use magnitude r = √(a² + b²) and argument
          θ = atan2(b, a):
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          z = r(cos θ + i sin θ) = r e^(iθ)
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          The calculator shows |z| and arg for each input and for the result.
        </p>
      </section>

      <section id="cn-sum" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Basic operations – sum and difference
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          (a+bi)+(c+di)=(a+c)+(b+d)i
          <br />
          (a+bi)−(c+di)=(a−c)+(b−d)i
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Example: (3+4i)+(2+5i)=5+9i.
        </p>
      </section>

      <section id="cn-mul" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Multiplying and dividing complex numbers
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          (a+bi)(c+di)=(ac−bd)+(ad+bc)i
        </div>
        <p className="mt-3">
          Division multiplies top and bottom by the conjugate of the
          denominator so the bottom becomes c² + d².
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          (3+2i)/(1−i) = 0.5 + 2.5i.
        </p>
      </section>

      <section id="cn-power" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Complex power and complex logarithm
        </h2>
        <p className="mt-3">
          Powers use the principal log: z^w = exp(w Ln z) with Ln z = ln|z| + i
          arg(z). De Moivre’s theorem covers integer powers in polar form.
          Complex logs are multi-valued; this tool returns the principal branch.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="cn-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the complex number calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter a and b for z₁.</li>
          <li>Enter c and d for z₂ when using a binary operation.</li>
          <li>Select the operation and precision (and angle unit).</li>
          <li>Read the result, polar form, and steps.</li>
        </ol>
      </section>

      <section id="cn-props" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Properties of complex numbers
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Addition and multiplication are commutative and associative.</li>
          <li>Distributive: z₁(z₂+z₃)=z₁z₂+z₁z₃.</li>
          <li>z · z̄ = |z|².</li>
          <li>0 and 1 are additive and multiplicative identities.</li>
        </ul>
      </section>

      <section id="cn-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Complex numbers in real life
        </h2>
        <p className="mt-3">
          AC circuits, signal processing, control systems, quantum mechanics,
          and graphics often store amplitude and phase as a single complex
          value.
        </p>
      </section>

      <section id="cn-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...CN_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/complex-conjugate-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Complex Conjugate Calculator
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
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
