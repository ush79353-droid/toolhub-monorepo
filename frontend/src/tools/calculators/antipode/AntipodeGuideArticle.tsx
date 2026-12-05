import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AP_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

function LatLonDiagram() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-4">
      <svg
        viewBox="0 0 320 180"
        className="mx-auto h-auto w-full max-w-md text-accent"
        role="img"
        aria-label="Globe diagram showing latitude parallels and longitude meridians"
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
        <circle cx="210" cy="55" r="4" fill="currentColor" />
        <text x="218" y="52" fontSize="11" fill="currentColor">
          Point
        </text>
        <circle cx="110" cy="125" r="4" fill="currentColor" opacity="0.7" />
        <text x="40" y="140" fontSize="11" fill="currentColor" opacity="0.85">
          Antipode
        </text>
        <text x="148" y="84" fontSize="10" fill="currentColor" opacity="0.7">
          Equator
        </text>
        <text x="6" y="94" fontSize="10" fill="currentColor" opacity="0.7">
          Lon
        </text>
        <text x="162" y="28" fontSize="10" fill="currentColor" opacity="0.7">
          Lat
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
        Latitude runs north–south; longitude east–west. The antipode sits
        opposite through Earth&apos;s center.
      </figcaption>
    </figure>
  );
}

export function AntipodeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          An antipode is the location directly opposite a given point on
          Earth&apos;s surface. Latitude and longitude identify a place; the
          antipode uses the opposite latitude sign and a longitude shifted by
          180°. This calculator finds those antipodal coordinates from any valid
          decimal-degree pair.
        </p>
        <div className={calloutClass}>
          Enter two coordinates—latitude and longitude—and the calculator
          returns the antipodal coordinates automatically.
        </div>
      </section>

      <section id="ap-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is an antipode?
        </h2>
        <p className="mt-3 text-muted-foreground">
          An antipode is the diametrically opposite point of a given location on
          a sphere. On Earth that means the far side through the planet&apos;s
          center: the opposite hemisphere in latitude (sign flip) and a
          longitude 180° away. Opposite points stay fixed relative to each other
          on the globe even as maps use different projections.
        </p>
        <LatLonDiagram />
      </section>

      <section id="ap-how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the antipode of any point
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong>Latitude</strong> is the north–south position from −90° to
          +90°. Positive values are Northern Hemisphere; negative are Southern.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong>Longitude</strong> is the east–west position from −180° to
          +180°. Positive values are east of Greenwich; negative are west.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>φ′ = −φ</strong>
          </p>
          <p>
            <strong>
              λ′ = ((λ + 180 + 360) mod 360) − 180
            </strong>{' '}
            <span className="text-amber-900/80">
              (equivalent case form: λ ≥ 0 → λ − 180; λ &lt; 0 → λ + 180)
            </span>
          </p>
          <p>
            Example: 40° N, 30° E → antipode 40° S, 150° W (−40°, −150°).
          </p>
        </div>
      </section>

      <section id="ap-facts" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Some facts about antipodes
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Most land locations have antipodes in oceans because oceans cover
            most of Earth&apos;s surface.
          </li>
          <li>
            Antipodal locations can sit in different hemispheres (north vs south
            and east vs west).
          </li>
          <li>
            Some antipodal pairs are geographically interesting when both ends
            fall near land.
          </li>
          <li>
            Earth&apos;s land and ocean distribution shapes where everyday
            antipodes land.
          </li>
          <li>
            Antipodal points are exactly opposite each other on the globe—through
            the center, not along the surface.
          </li>
        </ul>
      </section>

      <section id="ap-how-tool" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does our antipode calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the latitude of the original location.</li>
          <li>Enter the longitude of the original location.</li>
          <li>The calculator reverses the latitude sign.</li>
          <li>The calculator shifts longitude by 180 degrees.</li>
          <li>The longitude is kept in the valid range.</li>
          <li>The antipodal coordinates are displayed.</li>
        </ol>
        <div className={formulaBox}>
          <p>Decimal example: latitude 12.345°, longitude 67.890°.</p>
          <p>
            Result: latitude −12.345°, longitude −112.110°.
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          The calculation uses geographic coordinate mathematics on a sphere—not
          a map estimate.
        </p>
      </section>

      <section id="ap-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
