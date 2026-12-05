import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { OpAmpCircuitDiagram } from './OpAmpCircuitDiagram';
import { OA_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function OpAmpGainGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Op-Amp Gain Calculator finds ideal closed-loop voltage gain from
          input and feedback resistances for classic inverting and non-inverting
          amplifiers.
        </p>
      </section>

      <section id="oa-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is an op-amp (operational amplifier)?
        </h2>
        <p className="mt-3 text-muted-foreground">
          An operational amplifier is a high-gain differential voltage amplifier
          with inverting (−) and non-inverting (+) inputs and a single-ended
          output. With external feedback it performs precise amplification and
          many analog operations.
        </p>
      </section>

      <section id="oa-gain" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Gain of an op-amp</h2>
        <p className="mt-3 text-muted-foreground">
          Voltage gain compares output amplitude to input amplitude:
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Av = Vout / Vin</strong>
          </p>
          <p>
            Example: if Vin = 0.5 V and Av = −10, then Vout ≈ −5 V (within supply
            limits).
          </p>
        </div>
      </section>

      <section id="oa-types" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Types of op-amp configuration
        </h2>

        <h3 className="mt-5 text-lg font-semibold text-accent">
          A. Inverting op-amp
        </h3>
        <div className={formulaBox}>
          <p>
            <strong>Av = −Rf / Rin</strong>
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Vin enters the inverting terminal through Rin. Rf connects Vout back to
          the inverting node. The non-inverting input is grounded in the basic
          circuit. Output is phase-inverted 180°.
        </p>
        <div className="mt-4">
          <OpAmpCircuitDiagram type="inverting" rinLabel="1 kΩ" rfLabel="10 kΩ" />
        </div>

        <h3 className="mt-6 text-lg font-semibold text-accent">
          B. Non-inverting op-amp
        </h3>
        <div className={formulaBox}>
          <p>
            <strong>Av = 1 + (Rf / Rin)</strong>
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Vin drives the non-inverting input. Rf and Rin form a divider from
          Vout to ground that feeds the inverting input. Output stays in phase;
          ideal gain is ≥ 1 for nonnegative resistors.
        </p>
        <div className="mt-4">
          <OpAmpCircuitDiagram
            type="non-inverting"
            rinLabel="1 kΩ"
            rfLabel="10 kΩ"
          />
        </div>
      </section>

      <section id="oa-find" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to find the gain of an op-amp?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify whether the circuit is inverting or non-inverting.</li>
          <li>Measure or choose Rin and Rf.</li>
          <li>Convert both to the same unit (or use ohms).</li>
          <li>Apply Av = −Rf/Rin or Av = 1 + Rf/Rin.</li>
        </ol>
        <div className={calloutClass}>
          Example: Rin = 1 kΩ, Rf = 10 kΩ → inverting Av = −10; non-inverting Av
          = 11. Mixing 1 kΩ with 10,000 Ω still yields the same ratios.
        </div>
      </section>

      <section id="oa-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to find the gain using the Op-Amp Gain Calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select inverting or non-inverting op-amp.</li>
          <li>Enter input resistance Rin and its unit.</li>
          <li>Enter feedback resistance Rf and its unit.</li>
          <li>Read the live Av value, formula, substitution, and phase note.</li>
          <li>Share or reload as needed.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Demo defaults: Rin = 1 kΩ, Rf = 10 kΩ → inverting <strong>−10</strong>
            ; non-inverting <strong>11</strong>.
          </p>
        </div>
      </section>

      <section id="oa-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Practical applications
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Audio preamplifiers and mixers</li>
          <li>Sensor and instrumentation amplification</li>
          <li>Active filters and signal conditioning</li>
          <li>Analog computing / summing stages</li>
        </ul>
      </section>

      <section id="oa-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...OA_FAQS]} />
        </div>
      </section>
    </article>
  );
}
