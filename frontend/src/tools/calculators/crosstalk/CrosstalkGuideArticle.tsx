import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { generateCrosstalkResult } from './calculation';
import { XT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const diagramClass =
  'mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-4 text-sm';

const demo = generateCrosstalkResult({
  conductorType: 'microstrip',
  riseTimeNs: 1,
  sourceVoltageV: 3.3,
  parallelLengthCm: 5,
  substrateHeightUm: 100,
  traceSpacingUm: 150,
  dielectricEr: 4.2,
});

export function CrosstalkGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Crosstalk Calculator estimates unwanted coupling between parallel
          PCB conductors. Choose microstrip or stripline geometry, enter rise
          time, source voltage, parallel length, substrate height, spacing, and
          dielectric constant, then review coupled voltage and the NEXT
          coefficient under a documented quasi-static model.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/cable-impedance-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Cable Impedance Calculator
          </Link>
          .
        </div>
      </section>

      <section id="xt-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is crosstalk? Understanding the concept
        </h2>
        <p className="mt-3 text-muted-foreground">
          Crosstalk is interference created when energy from an aggressor
          signal couples into a nearby victim through electric fields
          (capacitive) and magnetic fields (inductive). On PCBs, long parallel
          routes, tight spacing, and fast edges make coupling more noticeable.
          Shorter couples and wider spacing usually help.
        </p>
        <div className={diagramClass}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Diagram C/D — capacitive &amp; inductive coupling (schematic)
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sky-950">
              Capacitive: electric field between traces → mutual C
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-950">
              Inductive: magnetic field linkage → mutual L
            </div>
          </div>
        </div>
      </section>

      <section id="xt-def" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Crosstalk definition — let&apos;s get technical
        </h2>
        <p className="mt-3 text-muted-foreground">
          Crosstalk is an unwanted electrical effect in which a signal on one
          circuit induces interference in another nearby circuit. NEXT appears
          at the near end of the victim; FEXT at the far end.
        </p>
        <div className={diagramClass}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Diagram E — NEXT vs FEXT
          </p>
          <div className="flex flex-col gap-2 font-mono text-xs sm:text-sm">
            <div className="rounded-lg bg-white px-3 py-2 border border-border">
              Aggressor →→→→→→→→→
            </div>
            <div className="rounded-lg bg-white px-3 py-2 border border-primary/30">
              Victim: NEXT ←········→ FEXT
            </div>
          </div>
        </div>
        <h3 className="mt-6 text-base font-semibold text-accent">
          Microstrip vs stripline
        </h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Property</th>
                <th className="px-3 py-2 font-semibold">Microstrip</th>
                <th className="px-3 py-2 font-semibold">Stripline</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2">Conductor location</td>
                <td className="px-3 py-2">Above substrate</td>
                <td className="px-3 py-2">Embedded in substrate</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Reference planes</td>
                <td className="px-3 py-2">Usually one</td>
                <td className="px-3 py-2">Usually two</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Dielectric environment</td>
                <td className="px-3 py-2">Mixed</td>
                <td className="px-3 py-2">More uniform</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Shielding</td>
                <td className="px-3 py-2">More exposed</td>
                <td className="px-3 py-2">Better confinement</td>
              </tr>
              <tr>
                <td className="px-3 py-2">PCB application</td>
                <td className="px-3 py-2">External layers</td>
                <td className="px-3 py-2">Internal layers</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="xt-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the crosstalk calculator? – A.K.A. getting those sweet
          crosstalk solutions
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Microstrip or Stripline.</li>
          <li>Review the cross-section diagram (h and s).</li>
          <li>Enter source rise time (ns).</li>
          <li>Enter source voltage (V).</li>
          <li>Enter parallel route length (cm).</li>
          <li>Enter substrate height (µm).</li>
          <li>Enter trace spacing (µm).</li>
          <li>Enter substrate dielectric εr.</li>
          <li>Review coupled voltage and crosstalk coefficient.</li>
          <li>Vary inputs to see geometry and length effects.</li>
        </ol>
        <div className={formulaBox}>
          <p className="font-semibold">Default microstrip example (model output)</p>
          <p>
            K ≈ {demo.displayK} · Vc ≈ {demo.displayVc} with Vs = 3.3 V
          </p>
          <p className="text-xs">
            Assumptions: {demo.assumptions}
          </p>
        </div>
        <div className={calloutClass}>
          Qualitative trends: larger spacing → lower K_geom; longer couples →
          higher K until Lcrit; faster edges → shorter Lcrit; stripline usually
          couples less than microstrip for the same s/h in this model.
        </div>
      </section>

      <section id="xt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...XT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
