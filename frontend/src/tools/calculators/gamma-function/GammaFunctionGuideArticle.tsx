import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { GammaFunctionGraph } from './GammaFunctionGraph';
import { GF_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function GammaFunctionGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="gf-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the Gamma function? Gamma function properties
        </h2>
        <p className="mt-3">
          The Gamma function Γ(z) extends factorials to real and complex
          arguments (except poles at non-positive integers). It is central in
          analysis, probability, and mathematical physics.
        </p>
      </section>

      <section id="gf-factorial" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Gamma function and factorials
        </h2>
        <div className={`mt-4 ${formulaClass}`}>Γ(n) = (n − 1)! for n = 1, 2, 3, …</div>
        <p className="mt-3">
          Examples: Γ(1)=1, Γ(2)=1, Γ(3)=2, Γ(4)=6, Γ(5)=24. Recurrence:
        </p>
        <div className={`mt-3 ${formulaClass}`}>Γ(z + 1) = z Γ(z)</div>
        <p className={`mt-4 ${calloutClass}`}>
          Do not confuse Γ(n) with n!. For integers, Γ(n) is one step behind the
          factorial.
        </p>
      </section>

      <section id="gf-integral" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Gamma function – integral formula
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          Γ(z) = ∫₀^∞ t^(z−1) e^(−t) dt &nbsp;(Re z &gt; 0)
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          Γ(z) Γ(1 − z) = π / sin(πz)
        </div>
        <p className="mt-3">
          Outside Re z &gt; 0, values come from analytic continuation
          (recurrence and reflection), with poles at 0, −1, −2, …
        </p>
      </section>

      <section id="gf-graphs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Gamma function graphs
        </h2>
        <p className="mt-3">
          For x &gt; 0, Γ grows rapidly. Across negative reals it has vertical
          asymptotes at each pole. Complex magnitude varies strongly near poles.
        </p>
        <div className="mt-4 space-y-4">
          <GammaFunctionGraph variant="positive" />
          <GammaFunctionGraph variant="extended" />
          <GammaFunctionGraph variant="complex-mag" />
        </div>
      </section>

      <section id="gf-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate the Gamma function? Gamma function of 1/2
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Γ(5) = 4! = 24</li>
          <li>Γ(1/2) = √π ≈ 1.772454</li>
          <li>Γ(3/2) = √π / 2 ≈ 0.886227</li>
          <li>Γ(5/2) = 3√π / 4 ≈ 1.329340</li>
        </ul>
      </section>

      <section id="gf-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this Gamma function calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose Real or Complex mode.</li>
          <li>Enter x or a + bi.</li>
          <li>Pick display precision.</li>
          <li>Read Γ, steps, and the positive-real graph marker.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="gf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...GF_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/error-function-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Error Function Calculator
            </Link>
          </li>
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
              href="/tools/binomial-coefficient-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Binomial Coefficient Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/bessel-function-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Bessel Function Calculator
            </Link>
          </li>
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
