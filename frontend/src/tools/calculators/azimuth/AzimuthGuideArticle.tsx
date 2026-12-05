import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AZ_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

function CompassDiagram() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-4">
      <svg
        viewBox="0 0 200 200"
        className="mx-auto h-auto w-full max-w-[220px] text-accent"
        role="img"
        aria-label="Compass rose with north east south west azimuth angles"
      >
        <circle
          cx="100"
          cy="100"
          r="78"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.7"
        />
        <line
          x1="100"
          y1="22"
          x2="100"
          y2="178"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.45"
        />
        <line
          x1="22"
          y1="100"
          x2="178"
          y2="100"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.45"
        />
        <polygon points="100,28 94,52 106,52" fill="currentColor" />
        <text x="94" y="20" fontSize="12" fill="currentColor">
          N 0°
        </text>
        <text x="168" y="104" fontSize="12" fill="currentColor">
          E 90°
        </text>
        <text x="88" y="192" fontSize="12" fill="currentColor">
          S 180°
        </text>
        <text x="8" y="104" fontSize="12" fill="currentColor">
          W 270°
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
        Azimuth increases clockwise from true north.
      </figcaption>
    </figure>
  );
}

export function AzimuthGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Azimuth is the horizontal direction of travel measured clockwise from
          true north. Given starting and final latitude/longitude, this
          calculator finds the great-circle distance between the points and the
          initial bearing (azimuth) along the shortest spherical path—useful for
          navigation education, geography, and orientation problems.
        </p>
        <div className={calloutClass}>
          Enter four coordinates to get distance in kilometers and initial
          azimuth in degrees from north.
        </div>
      </section>

      <section id="az-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the azimuth?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Azimuth is the horizontal angular direction of a point relative to a
          reference direction—generally true north. The initial azimuth is the
          starting direction of the shortest great-circle route:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>0° — north</li>
          <li>90° — east</li>
          <li>180° — south</li>
          <li>270° — west</li>
          <li>360° is equivalent to 0°</li>
        </ul>
        <CompassDiagram />
      </section>

      <section id="az-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Azimuth formula</h2>
        <p className="mt-3 text-muted-foreground">
          Let φ₁, λ₁ be the start latitude and longitude, and φ₂, λ₂ the end.
          Convert degrees to radians (rad = deg × π/180). Earth&apos;s mean
          radius R = 6371.0088 km.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Haversine distance</strong>
          </p>
          <p>
            a = sin²(Δφ/2) + cos(φ₁)cos(φ₂)sin²(Δλ/2)
          </p>
          <p>c = 2 atan2(√a, √(1−a))</p>
          <p>
            <strong>d = R × c</strong>
          </p>
          <p className="pt-2">
            <strong>Initial bearing</strong>
          </p>
          <p>y = sin(Δλ) cos(φ₂)</p>
          <p>
            x = cos(φ₁)sin(φ₂) − sin(φ₁)cos(φ₂)cos(Δλ)
          </p>
          <p>θ = atan2(y, x)</p>
          <p>
            <strong>
              Azimuth = (θ × 180/π + 360) mod 360
            </strong>
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Δφ = φ₂ − φ₁ and Δλ = λ₂ − λ₁. Identical points make azimuth
          undefined; antipodal points also have no unique shortest direction.
        </p>
      </section>

      <section id="az-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the azimuth: an example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Starting point (New York City): latitude 40.7128° N, longitude
          74.0060° W → (40.7128°, −74.0060°).
        </p>
        <p className="mt-3 text-muted-foreground">
          Final point (London): latitude 51.5074° N, longitude 0.1278° W →
          (51.5074°, −0.1278°).
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Write coordinates in signed decimal degrees.</li>
          <li>Convert degrees to radians for trigonometry.</li>
          <li>Form Δφ and Δλ.</li>
          <li>Compute Haversine a, then central angle c.</li>
          <li>Distance d = R × c.</li>
          <li>Compute y and x for the bearing formula.</li>
          <li>θ = atan2(y, x); convert to degrees.</li>
          <li>Normalize into [0°, 360°).</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Using this calculator&apos;s engine (R = 6371.0088 km):
          </p>
          <p>
            <strong>Distance ≈ 5570.23 km</strong>
          </p>
          <p>
            <strong>Initial azimuth ≈ 51.2126°</strong> (northeast of true
            north)
          </p>
        </div>
        <div className={calloutClass}>
          For unit conversions of great-circle length, see related Omega tools
          such as the{' '}
          <Link
            href="/tools/nautical-mile-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            nautical mile calculator
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/distance-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            distance converter
          </Link>
          .
        </div>
      </section>

      <section id="az-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AZ_FAQS]} />
        </div>
      </section>
    </article>
  );
}
