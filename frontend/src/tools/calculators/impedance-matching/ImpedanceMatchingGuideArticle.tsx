import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { IM_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function ImpedanceMatchingGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Impedance Matching Calculator designs ideal L, Pi, and T networks
          that transform a load impedance toward a conjugate match with the
          source at a chosen frequency, then verifies Zin and plots the
          frequency response.
        </p>
      </section>

      <section id="im-meaning" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The meaning of impedance matching
        </h2>
        <p className="mt-3 text-muted-foreground">
          Impedance matching aligns source and load so power transfers
          efficiently and reflections are reduced. It appears in RF links,
          antennas, transmitters, communications hardware, audio interfaces, and
          many electronic front-ends.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Z = R + jX</strong> — resistance R (real) and reactance X
            (imaginary).
          </p>
          <p>
            Source: Zs = Rs + jXs · Load: ZL = RL + jXL · ω = 2πf
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Maximum power transfer (linear, fixed impedances) occurs when the
          network presents Zin ≈ Zs* to the source.
        </p>
      </section>

      <section id="im-topologies" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Three basic impedance matching topologies
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>L-match</strong> — two elements; Q fixed by resistance ratio.
          </li>
          <li>
            <strong>Pi-match</strong> — three elements (shunt–series–shunt);
            selectable Q ≥ Qmin.
          </li>
          <li>
            <strong>T-match</strong> — three elements (series–shunt–series);
            selectable Q ≥ Qmin.
          </li>
        </ol>
      </section>

      <section id="im-l" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">L-match circuit</h2>
        <p className="mt-3 text-muted-foreground">
          A series reactance and a shunt reactance transform Rlow ↔ Rhigh. With
          Rhigh &gt; Rlow:
        </p>
        <div className={formulaBox}>
          <p>Q = √(Rhigh / Rlow − 1)</p>
          <p>Xseries ≈ Q · Rlow · · · |Xshunt| ≈ Rhigh / Q</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Low-pass (Pass DC): series L, shunt C. High-pass (Block DC): series C,
          shunt L. Use L-match when two parts and the natural Q are acceptable.
        </p>
      </section>

      <section id="im-pi" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Pi-match circuit</h2>
        <p className="mt-3 text-muted-foreground">
          Input shunt, series bridge, and output shunt. Built here from two
          L-sections about a virtual resistance Rmid = Rhigh/(1+Q²). Higher Q
          narrows bandwidth and is common in RF tank-style matching.
        </p>
      </section>

      <section id="im-t" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">T-match circuit</h2>
        <p className="mt-3 text-muted-foreground">
          Input series, shunt, and output series. Dual construction uses Rmid =
          Rlow·(1+Q²). Compared with Pi, series elements sit at the ports—useful
          when series L/C placement or DC isolation constraints differ.
        </p>
      </section>

      <section id="im-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this impedance matching calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select L, Pi, or T topology.</li>
          <li>Enter operating frequency and unit.</li>
          <li>Enter Rs, Xs, RL, and XL.</li>
          <li>Set Q for Pi/T (L derives Q).</li>
          <li>Choose Pass or Block DC current.</li>
          <li>Review L/C values, Zin, error, VSWR.</li>
          <li>Inspect the frequency-response plot.</li>
        </ol>
      </section>

      <section id="im-results" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding the results
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            <strong>L / C</strong> — from X = 2πfL and |X| = 1/(2πfC).
          </li>
          <li>
            <strong>Q</strong> — derived (L) or user-specified (Pi/T).
          </li>
          <li>
            <strong>Zin</strong> — recomputed network input impedance at design
            f.
          </li>
          <li>
            <strong>Match error</strong> — |Zin − Zs*|.
          </li>
        </ul>
        <div className={calloutClass}>
          A small residual error can remain with complex Z absorption
          approximations—check the verified Zin before treating a design as
          exact.
        </div>
      </section>

      <section id="im-freq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Frequency response</h2>
        <p className="mt-3 text-muted-foreground">
          The plot sweeps ≈0.5f…1.5f, rescaling each L/C reactance with
          frequency (X_L ∝ f, X_C ∝ 1/f) and recomputing Zin. Use Real/Imag,
          magnitude, or phase modes to visualize bandwidth and resonance-like
          behavior of the matching network.
        </p>
      </section>

      <section id="im-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...IM_FAQS]} />
        </div>
      </section>
    </article>
  );
}
