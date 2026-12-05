import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LM_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function Lm317GuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The LM317 Calculator solves the classic adjustable-regulator divider
          for Vout, R1, or R2 using either the full equation (with adjustment
          current) or the ideal approximation.
        </p>
      </section>

      <section id="lm-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is a LM317?</h2>
        <p className="mt-3 text-muted-foreground">
          The LM317 is an adjustable three-terminal positive voltage regulator
          with <strong>IN</strong>, <strong>OUT</strong>, and{' '}
          <strong>ADJ</strong> pins. An external resistor network between OUT,
          ADJ, and ground programs the output. A reference of about 1.25 V is
          maintained between OUT and ADJ; a small ADJ-pin current (Iadj) also
          flows through R2.
        </p>
      </section>

      <section id="lm-adjust" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to adjust LM317 voltage regulator output voltage?
        </h2>
        <p className="mt-3 text-muted-foreground">
          R1 sits between OUT and ADJ. R2 sits between ADJ and ground.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Full:</strong> Vout = Vref × (1 + R2/R1) + Iadj × R2
          </p>
          <p>
            <strong>Ideal:</strong> Vout = 1.25 × (1 + R2/R1)
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example with R1 = 240 Ω, R2 = 1200 Ω, Vref = 1.25 V, Iadj = 50 µA:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Ideal output = 7.50 V</li>
          <li>Full equation = 7.56 V</li>
        </ul>
        <div className={calloutClass}>
          Use the ideal formula for quick estimates when divider current ≫
          Iadj. Use the full equation when you need the Iadj·R2 term.
        </div>
      </section>

      <section id="lm-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the LM317 calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Calculate Vout, required R2, or required R1.</li>
          <li>Enter resistor values and units (Ω / kΩ / MΩ).</li>
          <li>Pick full or ideal equation; adjust Vref/Iadj if needed.</li>
          <li>Optionally enter Vin for dropout headroom warnings.</li>
          <li>Review Vout, resistor results, and the circuit diagram.</li>
        </ol>
      </section>

      <section id="lm-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Applications of LM317
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Desktop and bench adjustable supplies</li>
          <li>Lab and hobby regulated rails</li>
          <li>Test equipment bias supplies</li>
          <li>Current-regulator variants (separate topology)</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Always account for thermal dissipation, current limits, capacitors,
          and datasheet ratings—not only the DC divider math.
        </p>
      </section>

      <section id="lm-practical" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          LM317 practical design considerations
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Minimum load / divider current</li>
          <li>Iadj and Vref tolerances</li>
          <li>Resistor tolerance and temperature drift</li>
          <li>Input–output differential and dropout</li>
          <li>Power dissipation and heat sinking</li>
          <li>Input/output capacitors and protection diodes per datasheet</li>
        </ul>
        <div className={calloutClass}>
          Exact absolute maximums and recommended operating conditions come from
          the manufacturer datasheet for your LM317 variant—not from a generic
          calculator.
        </div>
      </section>

      <section id="lm-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...LM_FAQS]} />
        </div>
      </section>
    </article>
  );
}
