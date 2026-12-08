import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateMass, formatMassValue } from './calculation';
import { MASS_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-6 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const formula =
  'mt-3 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-accent sm:text-sm';
const card =
  'mt-3 rounded-xl border border-border bg-muted/15 px-4 py-3 text-sm text-accent';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

const copper = calculateMass({
  density: 8900,
  densityUnit: 'kg_m3',
  volume: 1,
  volumeUnit: 'm3',
  massUnit: 'kg',
});

const waterHalf = calculateMass({
  density: 1000,
  densityUnit: 'kg_m3',
  volume: 0.5,
  volumeUnit: 'm3',
  massUnit: 'kg',
});

export function MassGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="mass-what" className={h2}>
        What is mass?
      </h2>
      <p className={p}>
        Mass is the amount of matter in an object. It is often measured as
        inertial mass—resistance to acceleration under a net force. In classical
        physics, matter is any substance with mass and volume.
      </p>
      <p className={p}>
        Larger volume does not always mean more mass. An inflated balloon can
        occupy more space than a silver golf ball yet have far less mass. The SI
        unit of mass is the kilogram (kg).
      </p>
      <p className={p}>
        Related ideas include inertial mass, active gravitational mass, and
        passive gravitational mass—how an object resists acceleration, how it
        sources gravity, and how it responds to a gravitational field.
      </p>

      <h2 id="mass-vs-weight" className={h2}>
        Mass vs. Weight
      </h2>
      <p className={p}>
        Mass and weight are often mixed up, but they differ. Mass is intrinsic
        and stays the same wherever the object is. Weight depends on the local
        gravitational field.
      </p>
      <p className={p}>
        Lunar gravity is about one-sixth of Earth&apos;s. A 70 kg person still
        has 70 kg mass on the Moon, but roughly one-sixth the Earth weight.
      </p>

      <h3 className={h3}>Gravitational force</h3>
      <div className={formula}>
        F = G × (m₁ × m₂) / r²
        <br />
        <span className="font-sans text-muted-foreground">
          F force, G gravitational constant, m₁ and m₂ masses, r center
          distance.
        </span>
      </div>

      <h3 className={h3}>Weight equation</h3>
      <div className={formula}>
        W = m × g
        <br />
        <span className="font-sans text-muted-foreground">
          W in newtons (N), m in kg, g ≈ 9.80665 m/s² on Earth.
        </span>
      </div>
      <div className={card}>
        Example: m = 70 kg → W = 70 × 9.80665 ≈ 686.47 N.
      </div>
      <p className={p}>
        Other accelerations can change apparent weight relative to this
        gravitational weight.
      </p>

      <h2 id="mass-density-volume" className={h2}>
        Mass from Density and Volume
      </h2>
      <p className={p}>
        When density and volume are known, mass follows m = ρ × V. In SI units,
        density is kg/m³, volume is m³, and mass is kg.
      </p>
      <div className={formula}>m = ρ × V</div>

      <div className={card}>
        <p className="font-medium text-accent">
          Example — {formatMassValue(copper.densityInput)} kg/m³ ×{' '}
          {formatMassValue(copper.volumeInput)} m³
        </p>
        <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-xs">
          {copper.breakdown}
        </pre>
      </div>

      <div className={card}>
        <p className="font-medium text-accent">
          Example — {formatMassValue(waterHalf.densityInput)} kg/m³ ×{' '}
          {formatMassValue(waterHalf.volumeInput)} m³
        </p>
        <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-xs">
          {waterHalf.breakdown}
        </pre>
      </div>

      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/density-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Density Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/density-conversion"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Density Conversion
        </Link>
      </div>

      <h2 id="mass-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...MASS_FAQS]} />
      </div>
    </article>
  );
}
