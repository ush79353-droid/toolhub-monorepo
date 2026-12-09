import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { CR_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function ComplexRootGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="cr-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a complex root?
        </h2>
        <p className="mt-3">
          A complex nth root of z is any w with wⁿ = z. Nonzero complex numbers
          have exactly n distinct nth roots, equally spaced on a circle in the
          complex plane.
        </p>
        <div className={`mt-4 ${formulaClass}`}>wⁿ = z</div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="cr-finding" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Finding roots of complex numbers – complex square root and more
        </h2>
        <p className="mt-3">
          Convert z to polar form r(cos θ + i sin θ), take the nth root of r, and
          divide the branched arguments by n:
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          w_k = ⁿ√r [cos((θ+2πk)/n) + i sin((θ+2πk)/n)], k = 0…n−1
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Example: fourth roots of 16 are 2, 2i, −2, −2i.
        </p>
      </section>

      <section id="cr-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this complex root calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose Cartesian or polar input.</li>
          <li>Enter a, b or r, θ (with angle unit).</li>
          <li>Set the root degree n.</li>
          <li>Pick Cartesian, polar, or both for output.</li>
          <li>Optionally set decimal precision.</li>
          <li>Read the root list, steps, and plane plot.</li>
        </ol>
      </section>

      <section id="cr-hand" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find complex roots by hand
        </h2>
        <h3 className="mt-4 text-base font-semibold">Algebraic approach</h3>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm">
          <li>Find r = |z| and θ = arg(z).</li>
          <li>Compute ⁿ√r.</li>
          <li>For each k, evaluate (θ + 2πk)/n.</li>
          <li>Convert each polar root back to a + bi.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold">Geometric approach</h3>
        <p className="mt-2 text-sm">
          Plot points on a circle of radius ⁿ√r, starting at θ/n and stepping by
          360°/n around the origin.
        </p>
      </section>

      <section id="cr-unity" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Roots of unity
        </h2>
        <p className="mt-3">
          The nth roots of unity solve zⁿ = 1 and lie on the unit circle:
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          z_k = e^(2πik/n) = cos(2πk/n) + i sin(2πk/n)
        </div>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
          <li>Square: 1, −1</li>
          <li>Cube: 1, −1/2 ± (√3/2)i</li>
          <li>Fourth: 1, i, −1, −i</li>
        </ul>
      </section>

      <section id="cr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...CR_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/complex-number-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Complex Number Calculator
            </Link>
          </li>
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
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
