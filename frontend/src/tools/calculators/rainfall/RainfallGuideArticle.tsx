import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RF_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

function WaterCycleDiagram() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-4">
      <svg
        viewBox="0 0 360 200"
        className="mx-auto h-auto w-full max-w-lg text-accent"
        role="img"
        aria-label="Simplified water cycle: sun, evaporation, clouds, rain, runoff, infiltration"
      >
        <circle cx="300" cy="36" r="18" fill="currentColor" opacity="0.25" />
        <text x="286" y="40" fontSize="11" fill="currentColor">
          Sun
        </text>
        <ellipse
          cx="90"
          cy="48"
          rx="48"
          ry="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.7"
        />
        <ellipse
          cx="130"
          cy="42"
          rx="36"
          ry="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.7"
        />
        <text x="70" y="28" fontSize="10" fill="currentColor">
          Condensation
        </text>
        <path
          d="M80 70 L76 95 M95 68 L92 96 M110 66 L108 94"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.75"
        />
        <text x="55" y="108" fontSize="10" fill="currentColor">
          Precipitation
        </text>
        <rect
          x="40"
          y="150"
          width="280"
          height="28"
          rx="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.5"
        />
        <text x="48" y="168" fontSize="10" fill="currentColor">
          Water body · runoff → · infiltration ↓
        </text>
        <path
          d="M260 150 Q250 120 240 90"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          opacity="0.7"
        />
        <text x="248" y="118" fontSize="10" fill="currentColor">
          Evaporation
        </text>
        <path
          d="M120 150 L120 175"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.6"
        />
        <text x="128" y="188" fontSize="10" fill="currentColor">
          Vegetation
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
        Educational water-cycle schematic (not to scale).
      </figcaption>
    </figure>
  );
}

export function RainfallGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Rainfall volume is the amount of water that falls on a catchment
          surface for a given rainfall depth. Multiply depth by area (with
          compatible units) to estimate theoretical volume—useful for rainwater
          harvesting, drainage, and irrigation planning.
        </p>
        <div className={calloutClass}>
          For geographic catchment context, see the{' '}
          <Link
            href="/tools/latitude-longitude-distance-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Latitude Longitude Distance Calculator
          </Link>
          .
        </div>
      </section>

      <section id="rf-cycle" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why does it rain? What does the water cycle look like?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>Evaporation</strong> — The Sun heats surface water; vapor
            rises into the air.
          </li>
          <li>
            <strong>Condensation</strong> — Cooling vapor forms clouds of tiny
            droplets or ice crystals.
          </li>
          <li>
            <strong>Precipitation</strong> — Droplets grow and fall as rain,
            snow, sleet, or hail.
          </li>
          <li>
            <strong>Runoff</strong> — Water flows over land into streams, lakes,
            and seas.
          </li>
          <li>
            <strong>Infiltration</strong> — Some water enters soil and recharges
            groundwater.
          </li>
        </ol>
        <WaterCycleDiagram />
      </section>

      <section id="rf-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate rainfall volume
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use catchment area A and rainfall depth d:
        </p>
        <div className={formulaBox}>
          <p>
            <strong>V = d × A</strong>
          </p>
          <p>
            Catchment: <strong>A = L × W</strong>
          </p>
          <p>
            Combined: <strong>V = L × W × d</strong> (compatible units)
          </p>
          <p>
            Key relation: <strong>1 mm × 1 m² = 1 L</strong>
          </p>
          <p>
            Example: A = 100 m², d = 20 mm → V = 2000 L = 2 m³.
          </p>
        </div>
      </section>

      <section id="rf-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why calculate rainfall volume?
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Rainwater harvesting and storage sizing</li>
          <li>Rooftop collection estimates</li>
          <li>Agricultural and irrigation planning</li>
          <li>Drainage and stormwater design</li>
          <li>Floodwater and conservation estimates</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          The basic calculation assumes uniform rainfall over the catchment.
          Actual collected water is often lower after runoff losses, evaporation,
          infiltration, leakage, and collection efficiency.
        </p>
      </section>

      <section id="rf-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the rainfall calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter catchment length and unit.</li>
          <li>Enter catchment width and unit.</li>
          <li>Review automatic catchment area (or use Advanced: enter area).</li>
          <li>Enter rainfall depth and unit.</li>
          <li>Review volume; change output unit (L, m³, ft³, US gal) as needed.</li>
        </ol>
        <div className={calloutClass}>
          Unit conversions run automatically. Theoretical volume ≠ harvested
          volume unless you apply a separate efficiency factor outside this
          basic tool.
        </div>
      </section>

      <section id="rf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...RF_FAQS]} />
        </div>
      </section>
    </article>
  );
}
