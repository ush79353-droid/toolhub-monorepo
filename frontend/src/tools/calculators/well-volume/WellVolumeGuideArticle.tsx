import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { WellVolumeDiagram } from './WellVolumeDiagram';
import { WELL_VOLUME_FAQS } from './content';

export function WellVolumeGuideArticle() {
  const area = Math.PI * 0.1 ** 2;
  const vw = area * 20;
  const liters = vw * 1000;
  const gal = vw * 264.172052;

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Well Volume Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Estimate the water stored in a cylindrical well from internal diameter,
          total depth, and static water depth. Results help with maintenance
          planning and rough capacity checks—not aquifer yield. Related:{' '}
          <Link
            href="/tools/linear-inches-calculator"
            className="text-primary hover:underline"
          >
            Linear Inches Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/picture-frame-calculator"
            className="text-primary hover:underline"
          >
            Picture Frame Calculator
          </Link>
          .
        </p>
      </section>

      <section id="why-volume" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why do you need to figure the water volume of your well?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Knowing approximate stored volume supports disinfection planning,
          flushing estimates, pump sizing discussions, and understanding how much
          water sits in the borehole at rest. Geometric volume is not the same as
          sustainable groundwater supply—the aquifer may recharge slowly, and the
          pump may draw down the water level.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the volume of water in a well
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure the internal well diameter.</li>
          <li>Measure total well depth to the bottom.</li>
          <li>Measure static water depth from the surface to the water level.</li>
          <li>Compute water column height Ht − Hs.</li>
          <li>Compute circular area π(D/2)².</li>
          <li>Multiply area by water column height for water volume.</li>
          <li>Convert cubic meters to liters, US gallons, or cubic feet as needed.</li>
        </ol>
        <div className="mt-4">
          <WellVolumeDiagram />
        </div>
      </section>

      <section id="well-equation" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Well volume equation
        </h2>
        <p className="mt-3 font-mono text-sm text-accent">
          Vw = πD²/4 × (Ht − Hs)
        </p>
        <p className="mt-3 text-muted-foreground">
          Vt = πD²/4 × Ht for the full geometric borehole. Vw is water currently
          in the column; Vt includes the empty space above the static level.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Example:</strong> D = 0.20 m, Ht = 30
          m, Hs = 10 m → Hw = 20 m. Area = π×0.1² ≈ {area.toFixed(6)} m². Water
          volume ≈ {vw.toFixed(4)} m³ ≈ {liters.toFixed(1)} L ≈ {gal.toFixed(1)}{' '}
          US gal. Three well volumes ≈ {(3 * vw).toFixed(4)} m³.
        </p>
      </section>

      <section id="well-treatment" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Well water treatment
        </h2>
        <p className="mt-3 text-muted-foreground">
          Calculated volume can inform how much water might need contact with a
          disinfectant or how much to flush, but it does not set a safe chemical
          dose by itself. Test water quality, follow product labels, and use local
          public-health guidance. Maintenance also includes sanitary seals,
          casings, and periodic inspections.
        </p>
      </section>

      <section id="fun-fact" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Fun Fact!</h2>
        <p className="mt-3 text-muted-foreground">
          Well water typically comes from groundwater in aquifers—porous soil or
          rock that stores and transmits water. Rain and snowmelt infiltrate,
          move through layers, and can be intercepted by a drilled or dug well.
          Natural flow and recharge rates vary widely by geology and climate.
        </p>
      </section>

      <section id="related-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/linear-inches-calculator"
              className="text-primary hover:underline"
            >
              Linear Inches Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/picture-frame-calculator"
              className="text-primary hover:underline"
            >
              Picture Frame Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/unit-price-calculator"
              className="text-primary hover:underline"
            >
              Unit Price Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...WELL_VOLUME_FAQS]} />
        </div>
      </section>
    </article>
  );
}
