import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AQ_FAQS, AQ_SHAPE_TABLE } from './content';
import { AquariumDiagram } from './AquariumDiagram';
import { LITERS_PER_US_GAL } from './types';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function AquariumGuideArticle() {
  const liters75 = 75 * LITERS_PER_US_GAL;

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Aquarium Calculator estimates geometric tank volume from shape and
          dimensions. Pick a tank type, enter internal measurements when
          possible, and convert among liters, US gallons, Imperial gallons, and
          cubic units. Related:{' '}
          <Link
            href="/tools/well-volume-calculator"
            className="text-primary hover:underline"
          >
            Well Volume Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/gallon-calculator"
            className="text-primary hover:underline"
          >
            Gallon Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/cubic-feet-calculator"
            className="text-primary hover:underline"
          >
            Cubic Feet Calculator
          </Link>
          .
        </p>
      </section>

      <section id="aquarium-shapes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Aquarium Shapes</h2>
        <p className="mt-3 text-muted-foreground">
          Supported geometries match the calculator diagrams. Each shape uses
          its own footprint—not a rectangular stand-in for curved tanks.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">Name</th>
                <th className="py-2 pr-3 font-semibold text-accent">Shape</th>
                <th className="py-2 font-semibold text-accent">Description</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {AQ_SHAPE_TABLE.map((s) => (
                <tr key={s.id} className="border-b border-border align-top">
                  <td className="py-3 pr-3 font-medium text-accent">
                    {s.label}
                  </td>
                  <td className="py-3 pr-3">
                    <div className="w-28">
                      <AquariumDiagram shape={s.id} />
                    </div>
                  </td>
                  <td className="py-3">{s.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="formulas" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Formulas Behind the Fish Tank Calculator
        </h2>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Rectangular prism
        </h3>
        <div className={formulaBox}>
          <p>V = L × W × H</p>
          <p>Example: 100 × 40 × 50 cm = 200,000 cm³ = 200 L</p>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-accent">Cube</h3>
        <div className={formulaBox}>
          <p>V = a³</p>
          <p>Example: 50³ cm = 125,000 cm³ = 125 L</p>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-accent">Cylinder</h3>
        <div className={formulaBox}>
          <p>V = π × r² × h</p>
          <p>Example: r = 20 cm, h = 50 cm ≈ 62.83 L</p>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-accent">Half cylinder</h3>
        <div className={formulaBox}>
          <p>V = π × r² × h / 2 ≈ 31.42 L (same r, h)</p>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Quarter cylinder
        </h3>
        <div className={formulaBox}>
          <p>V = π × r² × h / 4 ≈ 15.71 L (same r, h)</p>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-accent">Bow front</h3>
        <p className="mt-2 text-muted-foreground">
          Overall width W includes bow depth (sagitta) B. Rectangular area =
          L × (W − B). The curved front is a circular segment of chord L and
          sagitta B:
        </p>
        <div className={formulaBox}>
          <p>A_segment = (r² / 2) × (θ − sin θ), θ in radians</p>
          <p>V = (A_rect + A_segment) × H</p>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Corner bow front
        </h3>
        <div className={formulaBox}>
          <p>Footprint = π r² / 4 · V = footprint × H</p>
          <p>Same volume as a quarter cylinder of radius r.</p>
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use This Tool as an Aquarium Gallon Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the aquarium shape.</li>
          <li>Enter the required dimensions for that shape.</li>
          <li>Choose length units (mm, cm, m, in, ft).</li>
          <li>Choose the volume unit (L, US gal, Imp gal, cm³, m³).</li>
          <li>Review the calculated volume and formula breakdown.</li>
        </ol>
      </section>

      <section id="75-gallon" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Have a Look at Another Example: How Big Is a 75-Gallon Aquarium?
        </h2>
        <p className="mt-3 text-muted-foreground">
          75 US gallons ≈ {liters75.toFixed(2)} L. Manufacturer outer sizes vary;
          one illustrative internal rectangular combination near that volume is
          about 122 × 46 × 51 cm (≈ 122 × 46 × 51 = ~286 L geometric). Glass
          thickness and décor still reduce usable water. External “75 gal” labels
          are marketing sizes—not a guarantee of exact internal capacity.
        </p>
        <div className={calloutClass}>
          Distinguish approximate external tank marketing sizes from measured
          internal water volume.
        </div>
      </section>

      <section id="practical-considerations" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Practical Aquarium Volume Considerations
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Prefer internal dimensions over outer glass measurements.</li>
          <li>Glass thickness shrinks the water rectangle relative to ads.</li>
          <li>Fill line is usually below the rim.</li>
          <li>Substrate, rocks, wood, and equipment displace water.</li>
          <li>
            Theoretical geometric volume ≠ usable water volume for dosing or
            stocking.
          </li>
        </ul>
      </section>

      <section id="aquarium-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...AQ_FAQS]} />
        </div>
      </section>
    </article>
  );
}
