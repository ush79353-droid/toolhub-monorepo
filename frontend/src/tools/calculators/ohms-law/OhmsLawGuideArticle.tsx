import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FormulaWheelInteractive } from './OhmsLawDiagrams';
import { OHMS_LAW_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const formula =
  'mt-3 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-accent sm:text-sm';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

export function OhmsLawGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="ohm-law" className={h2}>
        Ohm&apos;s Law
      </h2>
      <p className={p}>
        Ohm&apos;s Law states that the current through a conductor between two
        points is directly proportional to the voltage across those points when
        temperature and other physical conditions stay constant. It is a core
        relationship for analyzing resistive circuits.
      </p>
      <div className={formula}>
        V = I × R
        <br />
        R = V / I
        <br />
        I = V / R
        <br />
        <span className="font-sans text-muted-foreground">
          V in volts, I in amperes, R in ohms.
        </span>
      </div>
      <div className={callout}>
        Related tool:{' '}
        <Link
          href="/tools/resistor-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Resistor Calculator
        </Link>{' '}
        for color bands, series/parallel networks, and conductor resistance.
      </div>

      <h2 id="ohm-power" className={h2}>
        Electrical Power
      </h2>
      <p className={p}>
        Power is the rate of electrical energy transfer, measured in watts (W).
        In a purely resistive DC circuit it follows from voltage and current (or
        equivalent Ohm&apos;s Law substitutions).
      </p>
      <div className={formula}>
        P = V × I
        <br />
        P = V² / R
        <br />
        P = I² × R
      </div>
      <p className={p}>
        Use P = V × I when voltage and current are known; P = V² / R when
        voltage and resistance are known; P = I² × R when current and resistance
        are known.
      </p>

      <h2 id="ohm-wheel" className={h2}>
        Ohm&apos;s Law Formula Wheel
      </h2>
      <p className={p}>
        Select a variable to highlight its three solving formulas. Each quadrant
        shows how to find that quantity from the other circuit values.
      </p>
      <div className="mt-4">
        <FormulaWheelInteractive />
      </div>

      <h2 id="ohm-vars" className={h2}>
        Voltage, Current, Resistance and Power
      </h2>
      <p className={p}>
        <strong className="text-accent">Voltage</strong> is electrical potential
        difference (volts).{' '}
        <strong className="text-accent">Current</strong> is charge flow
        (amperes). <strong className="text-accent">Resistance</strong> opposes
        current (ohms). <strong className="text-accent">Power</strong> is energy
        per unit time (watts). Enter any two to solve the remaining pair.
      </p>
      <div className={callout}>
        Example: 110 V and 0.2 A → R = 550 Ω, P = 22 W.
      </div>

      <h2 id="ohm-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...OHMS_LAW_FAQS]} />
      </div>
    </article>
  );
}
