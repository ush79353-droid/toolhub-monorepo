import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SB_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableClass =
  'mt-4 w-full border-collapse text-sm text-accent [&_th]:border [&_th]:border-border [&_th]:bg-muted/40 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2';

export function SandboxGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Sandbox Calculator estimates sandbox volume from shape and depth,
          then converts that volume into an approximate sand mass and bag count.
          Age-based depth suggestions help size the sand layer for younger or
          older children. Round, rectangular, pentagon, hexagon, and custom
          footprint modes are supported.
        </p>
      </section>

      <section id="sb-age" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to adjust the amount of sand to the age of the child?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Deeper sand means more volume—and more bags. Reference depths used by
          this calculator:
        </p>
        <table className={tableClass}>
          <thead>
            <tr>
              <th>Age</th>
              <th>Recommended depth</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Infant, 1–2 years old</td>
              <td>2.5 in (6.4 cm)</td>
            </tr>
            <tr>
              <td>Toddler, 2–3 years old</td>
              <td>3 in (7.5 cm)</td>
            </tr>
            <tr>
              <td>Preschooler, 3–5 years old</td>
              <td>3 in (7.6 cm)</td>
            </tr>
            <tr>
              <td>Grade school, 5–12 years old</td>
              <td>4 in (10.2 cm)</td>
            </tr>
          </tbody>
        </table>
        <div className={calloutClass}>
          Recommended depths can vary with sandbox design and intended use.
          Consider who will play and how the box is built.
        </div>
      </section>

      <section id="sb-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the sandbox calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the shape of the sandbox.</li>
          <li>Select the child&apos;s age or choose custom depth.</li>
          <li>Enter the required dimensions.</li>
          <li>Review the recommended or custom depth.</li>
          <li>Select measurement units.</li>
          <li>Review estimated volume.</li>
          <li>Review calculated sand mass.</li>
          <li>Review the number of sandbags needed.</li>
        </ol>
      </section>

      <section id="sb-round" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the volume of a round sandbox?
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>V = π r² h</strong>
          </p>
          <p>π ≈ 3.14159 · r = radius · h = depth</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Measure radius from the center to the outer edge. Diameter is twice
          the radius.
        </p>
      </section>

      <section id="sb-rect" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the volume of a 4-sided sandbox?
        </h2>
        <div className={formulaBox}>
          <p>
            Rectangle: <strong>V = L × W × h</strong>
          </p>
          <p>
            Square: <strong>V = s² × h</strong> (enter equal length and width)
          </p>
        </div>
      </section>

      <section id="sb-pent" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the volume of a pentagonal sandbox?
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>A = 5 s² / (4 tan(π/5))</strong> then <strong>V = A × h</strong>
          </p>
          <p>Assumes a regular pentagon with equal sides.</p>
        </div>
      </section>

      <section id="sb-hex" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the volume of a hexagonal sandbox?
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>A = (3√3 / 2) s²</strong> then <strong>V = A × h</strong>
          </p>
          <p>Assumes a regular hexagon.</p>
        </div>
      </section>

      <section id="sb-sand" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How much sand to fill a sandbox?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Calculate sandbox volume.</li>
          <li>Choose an appropriate bulk density.</li>
          <li>Multiply volume by density.</li>
          <li>Convert to your preferred weight unit.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>SandMass = Volume × Density</strong>
          </p>
          <p>Default density in this tool: 0.087874 lb/in³.</p>
        </div>
      </section>

      <section id="sb-bags" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many bags of sand for a sandbox?
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>BagsNeeded = ⌈ SandMass / BagWeight ⌉</strong>
          </p>
          <p>Example bag weight: 50 lb. Always round up.</p>
        </div>
        <div className={calloutClass}>
          Bag estimates vary with packaging and actual sand density. Buy a little
          extra if compaction or top-ups are expected.
        </div>
      </section>

      <section id="sb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...SB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
