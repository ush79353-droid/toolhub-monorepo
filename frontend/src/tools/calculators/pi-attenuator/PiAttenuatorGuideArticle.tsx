import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateEqualImpedancePi } from './calculation';
import { PIA_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function PiAttenuatorGuideArticle() {
  const ex20 = calculateEqualImpedancePi(50, 20);
  const ex40 = calculateEqualImpedancePi(50, 40);

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          A Pi attenuator is a passive three-resistor network that reduces signal
          amplitude while presenting defined impedances to the source and load.
          Equal-Z pads use one Z₀; unequal pads match different ZS and ZL with
          the same π topology.
        </p>
      </section>

      <section id="pia-basics" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Attenuator basics and the Pi attenuator formula
        </h2>
        <p className="mt-3 text-muted-foreground">
          Topology from input to output: shunt <strong>R1</strong>, series{' '}
          <strong>R2</strong>, shunt <strong>R3</strong>. Voltage attenuation
          factor <strong>K = 10^(A_dB/20)</strong>; power ratio{' '}
          <strong>10^(A_dB/10)</strong>.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>K = 10^(A_dB / 20)</strong> ·{' '}
            <strong>P_ratio = 10^(A_dB / 10)</strong>
          </p>
        </div>
      </section>

      <section id="pia-equal" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Pi attenuator with equal impedances
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>R1 = R3 = Z₀ (K + 1) / (K − 1)</strong>
          </p>
          <p>
            <strong>R2 = Z₀ (K² − 1) / (2K)</strong>
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example 20 dB · 50 Ω (live engine): R1=R3≈{ex20.r1.toFixed(3)} Ω ·
          R2={ex20.r2.toFixed(3)} Ω.
        </p>
      </section>

      <section id="pia-unequal" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Pi attenuator with unequal impedances
        </h2>
        <p className="mt-3 text-muted-foreground">
          With source ZS and load ZL the calculator uses the standard unequal
          π-pad synthesis (same implementation as the engine):
        </p>
        <div className={formulaBox}>
          <p>
            <strong>
              R1 = ZS (K² − 1) / (K² + 1 − 2 K √(ZS/ZL))
            </strong>
          </p>
          <p>
            <strong>
              R3 = ZL (K² − 1) / (K² + 1 − 2 K √(ZL/ZS))
            </strong>
          </p>
          <p>
            <strong>R2 = √(ZS·ZL) (K² − 1) / (2K)</strong>
          </p>
        </div>
        <div className={calloutClass}>
          When ZS = ZL these reduce to the equal-impedance formulas. ABCD
          verification confirms Zin≈ZS, Zout≈ZL, and available-power insertion
          loss ≈ A_dB. Too little attenuation for a large Z ratio yields
          non-positive resistors and is rejected.
        </div>
      </section>

      <section id="pia-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this Pi attenuator calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select equal or unequal impedance.</li>
          <li>Enter attenuation in dB.</li>
          <li>Enter Z₀ or ZS and ZL.</li>
          <li>Read R1, R2, and R3.</li>
          <li>Confirm match and ABCD insertion loss in the results.</li>
          <li>Share or reload as needed.</li>
        </ol>
      </section>

      <section id="pia-40db" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using the Pi attenuator formula to calculate a 40 dB attenuator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Z₀ = 50 Ω · A = 40 dB → K = 10^(40/20) = 100.
        </p>
        <div className={formulaBox}>
          <p>R1 = R3 = 50 × (100+1)/(100−1) = 50 × 101/99 ≈ {ex40.r1.toFixed(4)} Ω</p>
          <p>
            R2 = 50 × (100² − 1)/(2×100) = 50 × 9999/200 = {ex40.r2.toFixed(2)} Ω
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          These values are produced by <code>calculateEqualImpedancePi(50, 40)</code>{' '}
          — the same function the calculator UI calls.
        </p>
      </section>

      <section id="pia-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Applications of attenuators
        </h2>
        <p className="mt-3 text-muted-foreground">
          RF level setting, protecting receivers and spectrum analyzers,
          improving match between stages, lab instrumentation, and bringing hot
          signals into the linear range of ADCs and mixers.
        </p>
      </section>

      <section id="pia-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Beyond Pi pad calculator: other helpful electronics tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/impedance-matching-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Impedance Matching Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/pcb-impedance-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              PCB Impedance Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="pia-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PIA_FAQS]} />
        </div>
      </section>
    </article>
  );
}
