import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LL_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

function GlobeDiagram() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-4">
      <svg
        viewBox="0 0 320 180"
        className="mx-auto h-auto w-full max-w-md text-accent"
        role="img"
        aria-label="Globe with latitude parallels and longitude meridians"
      >
        <ellipse
          cx="160"
          cy="90"
          rx="110"
          ry="70"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.85"
        />
        <ellipse
          cx="160"
          cy="90"
          rx="40"
          ry="70"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.35"
        />
        <line
          x1="50"
          y1="90"
          x2="270"
          y2="90"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.5"
        />
        <ellipse
          cx="160"
          cy="90"
          rx="110"
          ry="28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.45"
        />
        <circle cx="200" cy="60" r="4" fill="currentColor" />
        <text x="208" y="58" fontSize="11" fill="currentColor">
          A
        </text>
        <circle cx="120" cy="120" r="4" fill="currentColor" />
        <text x="128" y="124" fontSize="11" fill="currentColor">
          B
        </text>
        <path
          d="M200 60 Q160 70 120 120"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          opacity="0.7"
        />
        <text x="148" y="84" fontSize="10" fill="currentColor" opacity="0.7">
          Equator
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
        Great-circle path between A and B on a spherical Earth (schematic).
      </figcaption>
    </figure>
  );
}

export function LatLonDistanceGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Latitude and longitude locate any point on Earth. This calculator
          finds the approximate shortest surface (great-circle) distance between
          two coordinate pairs using the Haversine formula—useful for geography
          education, not for driving directions or GPS routing.
        </p>
        <div className={calloutClass}>
          Enter Point A and Point B in decimal degrees or DMS; distance updates
          when both points are valid.
        </div>
      </section>

      <section id="ll-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is latitude/longitude?
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong>Latitude</strong> is angular position north or south of the
          Equator (0° to 90° N/S)—parallels that run east–west.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong>Longitude</strong> is angular position east or west of the
          Prime Meridian (0° to 180° E/W)—meridians that meet at the poles.
        </p>
        <p className="mt-3 text-muted-foreground">
          Together they identify a unique geographical position on the globe.
        </p>
        <GlobeDiagram />
      </section>

      <section id="ll-coords" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Coordinates and heading
        </h2>
        <p className="mt-3 text-muted-foreground">
          Coordinates may be written as signed decimal degrees (N/E positive,
          S/W negative) or as degrees, minutes, and seconds with hemisphere
          letters. Examples: 40.7128° N, 74.0060° W; 48.8566° N, 2.3522° E.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>DD = D + M/60 + S/3600</strong>, then apply N/S or E/W sign.
          </p>
          <p>40° 30′ 0″ N = 40.5°; 74° 15′ 0″ W = −74.25°.</p>
        </div>
        <div className={calloutClass}>
          DMS and decimal degrees can represent exactly the same point—switching
          formats in the calculator preserves location when inputs are valid.
        </div>
      </section>

      <section id="ll-haversine" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The haversine formula or haversine distance
        </h2>
        <p className="mt-3 text-muted-foreground">
          With latitudes φ₁, φ₂ and longitudes λ₁, λ₂ in radians, and mean Earth
          radius R = 6371.0088 km:
        </p>
        <div className={formulaBox}>
          <p>
            a = sin²(Δφ/2) + cos(φ₁)cos(φ₂)sin²(Δλ/2)
          </p>
          <p>c = 2 atan2(√a, √(1−a))</p>
          <p>
            <strong>d = R × c</strong>
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Here c is the central angle and d is the great-circle surface
          distance—not a straight chord through Earth’s interior.
        </p>
      </section>

      <section id="ll-obtain" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Obtaining the distance between two points on Earth — distance between
          coordinates
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Obtain latitude and longitude of Point A.</li>
          <li>Obtain latitude and longitude of Point B.</li>
          <li>Convert DMS to decimal degrees if needed.</li>
          <li>Convert decimal degrees to radians.</li>
          <li>Compute Δφ and Δλ.</li>
          <li>Apply the Haversine formula for a and c.</li>
          <li>Multiply by R for distance in kilometers.</li>
          <li>Convert to m, mi, or nmi if selected.</li>
        </ol>
      </section>

      <section id="ll-poles" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the distance between the North and South pole?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Along a meridian on a spherical model, the surface distance between
          geographic poles is half the circumference: πR ≈{' '}
          <strong>20,015 km</strong> with R = 6371.0088 km. Other Earth models
          quote values near 20,004 km. This is surface distance—not Earth’s
          diameter.
        </p>
      </section>

      <section id="ll-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Examples using the latitude longitude distance calculator
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>Example A — Paris to Kraków</strong>
          </p>
          <p>Paris ≈ 48.8566° N, 2.3522° E</p>
          <p>Kraków ≈ 50.0647° N, 19.9450° E</p>
          <p>
            Haversine (this engine): ≈ <strong>1,275.57 km</strong>
          </p>
        </div>
        <div className={formulaBox}>
          <p>
            <strong>Example B — Mt. Everest to Empire State Building</strong>
          </p>
          <p>Everest ≈ 27.9881° N, 86.9250° E</p>
          <p>Empire State Building ≈ 40.7484° N, 73.9857° W</p>
          <p>
            Haversine (this engine): ≈ <strong>12,122.30 km</strong>
          </p>
        </div>
        <div className={calloutClass}>
          Related tools:{' '}
          <Link
            href="/tools/azimuth-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Azimuth Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/antipode-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Antipode Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/distance-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Distance Converter
          </Link>
          .
        </div>
      </section>

      <section id="ll-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...LL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
