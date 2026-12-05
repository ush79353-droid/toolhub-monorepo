import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateObservationRay,
  calculateRayIntersection,
  generateEndPortalResult,
} from './calculation';
import { EP_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const demoA = calculateObservationRay(0, 0, 45);
const demoB = calculateObservationRay(100, 0, 135);
const demoHit = calculateRayIntersection(demoA, demoB);
const demoResult =
  'error' in demoHit
    ? null
    : generateEndPortalResult([demoA, demoB], 'two-ray');

export function MinecraftEndPortalGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          An End Portal sits inside a stronghold. Eyes of Ender fly toward the
          stronghold (not the exact portal room), so players record throw
          directions from different positions and triangulate an estimate.
        </p>
        <p className="mt-3 text-muted-foreground">
          This calculator turns those X/Z coordinates and angles into an
          estimated stronghold location and distance. Finding the portal room
          underground remains a separate exploration step.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/minecraft-circle-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Minecraft Circle Generator
          </Link>
          {' · '}
          <Link
            href="/tools/drop-chance-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Drop Chance Calculator
          </Link>
          .
        </div>
      </section>

      <section id="ep-basic" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to find the End Portal in Minecraft? — The basic method
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Craft Eyes of Ender.</li>
          <li>Throw an Eye and note the direction it travels.</li>
          <li>Record your X and Z coordinates.</li>
          <li>Move to a different location (wider baseline is better).</li>
          <li>Throw again and record the second direction and coordinates.</li>
          <li>Triangulate to estimate the stronghold.</li>
          <li>Travel toward the estimate and search underground.</li>
          <li>Locate the End Portal room and fill empty frames with Eyes.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Two observations are enough for a first estimate; nearly parallel
          throws or noisy angles need a third throw or a wider baseline.
        </p>
      </section>

      <section id="ep-eyes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Where do you get Eyes of Ender?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Craft an Eye of Ender from an Ender Pearl and Blaze Powder (from a
          Blaze Rod). Pearls drop from Endermen; rods from Blazes in the
          Nether. Exact drop rates and crafting UI follow your edition&apos;s
          current game rules—check the in-game recipe book.
        </p>
      </section>

      <section id="ep-coords" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Introduction to the Minecraft coordinate system
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            <strong className="font-medium text-accent">X</strong> — east (+) /
            west (−)
          </li>
          <li>
            <strong className="font-medium text-accent">Y</strong> — height
            (unused for this triangulation)
          </li>
          <li>
            <strong className="font-medium text-accent">Z</strong> — south (+) /
            north (−)
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Stronghold triangulation uses the horizontal XZ plane. This tool&apos;s
          angles use 0° = east (+X), 90° = south (+Z). Convert Minecraft yaw if
          you read facing from F3.
        </p>
      </section>

      <section id="ep-walkthrough" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to find the End Portal walkthrough tutorial
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Prepare Eyes of Ender and note F3 coordinates.</li>
          <li>Throw, watch the Eye, enter X, Z, and calculator-degree direction.</li>
          <li>Move sideways dozens to hundreds of blocks.</li>
          <li>Throw again; enter the second observation.</li>
          <li>Optional: enable a third throw for least-squares.</li>
          <li>Read the estimated X/Z, distance, and bearing.</li>
          <li>Travel near the estimate; dig and explore for the stronghold.</li>
          <li>Search rooms until you find the portal frame.</li>
        </ol>
      </section>

      <section id="ep-accuracy" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Minecraft End Portal finder: precision and accuracy
        </h2>
        <p className="mt-3 text-muted-foreground">
          Eyes are imperfect guides. Hand-read angles, player movement while
          throwing, and nearly parallel rays all shift the intersection.
          Stronghold generation also places the portal room away from a single
          point. Use the estimate as a search center—not a guarantee.
        </p>
      </section>

      <section id="ep-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Triangulation formula for the End Portal location
        </h2>
        <div className={formulaBox}>
          <p>
            Observation 1: P₁ = (x₁, z₁), D₁ = (cos θ₁, sin θ₁)
          </p>
          <p>
            Observation 2: P₂ = (x₂, z₂), D₂ = (cos θ₂, sin θ₂)
          </p>
          <p className="font-medium">P₁ + t D₁ = P₂ + u D₂</p>
          <p>
            Accept only forward rays (t &gt; 0, u &gt; 0). Distance from a point
            A to B:{' '}
            <span className="font-medium">
              √((x_B − x_A)² + (z_B − z_A)²)
            </span>
            .
          </p>
          {demoResult && !('error' in demoResult) ? (
            <p>
              Example: (0,0)@45° and (100,0)@135° → ≈ X{' '}
              {demoResult.estimatedX.toFixed(1)}, Z{' '}
              {demoResult.estimatedZ.toFixed(1)} (
              {demoResult.distanceFromObs1.toFixed(1)} blocks from the first
              throw).
            </p>
          ) : null}
        </div>
      </section>

      <section id="ep-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...EP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
