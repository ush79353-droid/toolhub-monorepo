import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BesselFunctionChart } from './BesselFunctionChart';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { BESSEL_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function BesselFunctionGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="bessel-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          Welcome to the Bessel function calculator — evaluate first- and
          second-kind Bessel functions for real or complex arguments.
        </p>
        <p className="mt-3">
          Bessel functions appear when solving wave, heat, and vibration
          problems in cylindrical coordinates. Enter an order n and an argument
          x to get Jₙ(x) and Yₙ(x).
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="bessel-ode" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Bessel functions and their differential equation
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          x²y″ + xy′ + (x² − ν²)y = 0
        </div>
        <p className="mt-3">
          Two linearly independent solutions are the first-kind function Jₙ(x)
          and the second-kind (Neumann) function Yₙ(x).
        </p>
      </section>

      <section id="bessel-j" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do you calculate the Bessel function of the first kind?
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          {'Jₙ(x) = Σ (−1)ᵏ / (k! Γ(k+ν+1)) · (x/2)^{2k+ν}'}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          For non-negative integer orders, Jₙ stays finite at the origin (J₀(0)=1,
          Jₙ(0)=0 for n≥1).
        </p>
        <BesselFunctionChart kind="J" className="mt-4" />
      </section>

      <section id="bessel-y" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do you calculate the Bessel function of the second kind?
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          Yₙ(x) = (Jₙ(x) cos(νπ) − J₋ₙ(x)) / sin(νπ)
        </div>
        <p className="mt-3">
          For non-integer orders this connection formula defines Yₙ. Integer
          orders use a limiting form; Yₙ is singular at x = 0.
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          Real-valued Yₙ(x) requires x &gt; 0. Near x = 0 the function diverges.
        </p>
        <BesselFunctionChart kind="Y" className="mt-4" />
      </section>

      <section id="bessel-hankel" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do you calculate Hankel functions?
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          Hₙ⁽¹⁾(x) = Jₙ(x) + i Yₙ(x)
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          Hₙ⁽²⁾(x) = Jₙ(x) − i Yₙ(x)
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Hankel functions describe outgoing and incoming cylindrical waves.
          This calculator reports J and Y; form Hankel combinations from those
          values when needed.
        </p>
      </section>

      <section id="bessel-recur" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Recurrence relations of Bessel functions
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          {'J_{ν−1} + J_{ν+1} = (2ν/x) Jₙ'}
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          {"Jₙ′ = (J_{ν−1} − J_{ν+1}) / 2"}
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          {"Yₙ′ = (Y_{ν−1} − Y_{ν+1}) / 2"}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Derivatives in the results panel use these recurrence identities.
        </p>
      </section>

      <section id="bessel-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find Bessel function values using this calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose Real number or Complex number.</li>
          <li>Enter the order n.</li>
          <li>Enter x (or real and imaginary parts).</li>
          <li>Read Jₙ, Yₙ, and the derivative estimates.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="bessel-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BESSEL_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            <Link
              href="/tools/adding-and-subtracting-polynomials-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Adding and Subtracting Polynomials Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/slope-percentage-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Slope Percentage Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/percentage-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Percentage Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
