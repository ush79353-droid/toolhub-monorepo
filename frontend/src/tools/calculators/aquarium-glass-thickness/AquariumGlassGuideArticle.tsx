import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { AQ_FAQS } from './content';

const related = [
  { slug: 'aquarium-calculator', label: 'Aquarium Calculator' },
  { slug: 'volume-calculator', label: 'Volume Calculator' },
  { slug: 'concrete-calculator', label: 'Concrete Calculator' },
] as const;

export function AquariumGlassGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="aq-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Aquarium Glass Thickness Calculator
        </h2>
        <p className="mt-3">
          Deeper water means higher pressure at the bottom of each panel. Longer
          unsupported spans bend more under that load. A safety factor thickens
          the design relative to the glass’s characteristic strength—but it does
          not replace bracing, edge quality, or professional review.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="aq-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Calculate Aquarium Glass Thickness
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Measure length, width, and height.</li>
          <li>Set the actual water depth (or use full height).</li>
          <li>Choose glass type and a design safety factor.</li>
          <li>Choose bottom support (full pad vs perimeter).</li>
          <li>Compute pressure, panel stress thickness, and deflection.</li>
          <li>Round up to a common stock thickness and verify the build.</li>
        </ol>
      </section>

      <section id="aq-volume" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Aquarium Volume Calculation
        </h2>
        <p className="mt-3 font-mono text-sm">
          Volume = Length × Width × Height
        </p>
        <p className="mt-3">
          Convert consistently: 1 m³ = 1000 L ≈ 264.17 US gallons. Example: 48 ×
          18 × 24 in ≈ 0.3398 m³ ≈ 339.8 L ≈ 89.8 US gal.
        </p>
      </section>

      <section id="aq-glass-wt" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Aquarium Glass Weight
        </h2>
        <p className="mt-3 font-mono text-sm">
          Glass weight = glass volume × glass density
        </p>
        <p className="mt-3">
          This tool sums five panels (front, back, two sides, bottom) using stock
          thicknesses so overlapping seams are not double-counted as a hollow box
          outer shell.
        </p>
      </section>

      <section id="aq-water-wt" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Aquarium Water Weight
        </h2>
        <p className="mt-3 font-mono text-sm">
          Water weight = water volume × water density
        </p>
        <p className="mt-3">
          Fresh water ≈ 1000 kg/m³. Salt mixes are denser—adjust the density
          field if needed.
        </p>
      </section>

      <section id="aq-sf" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Glass Safety Factor
        </h2>
        <p className="mt-3">
          Here the safety factor multiplies hydrostatic load in the stress
          formula. It cushions material variability and simplified modeling—it
          does not certify the finished aquarium.
        </p>
      </section>

      <section id="aq-types" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Aquarium Glass Types
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Annealed</strong> — common float glass; lower design tensile
            strength; breaks into shards.
          </li>
          <li>
            <strong>Tempered</strong> — higher tensile capacity; fabrication and
            thermal limits still apply.
          </li>
          <li>
            <strong>Laminated</strong> — interlayer behavior is complex; this
            tool models it conservatively like annealed.
          </li>
        </ul>
      </section>

      <section id="aq-method" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Methodology
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
          <li>P = ρ g h at the base of the water column.</li>
          <li>Walls: q = P/2 with Roark-style simply supported plate β, α.</li>
          <li>
            t = b √(β q SF / σ<sub>char</sub>); δ = α q<sub>design</sub> b⁴ / (E
            t³).
          </li>
          <li>
            Full-support bottoms skip bending design; perimeter bottoms use
            uniform P.
          </li>
        </ul>
      </section>

      <section id="aq-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AQ_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
