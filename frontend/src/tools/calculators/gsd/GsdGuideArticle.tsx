import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { generateGsdResult } from './calculation';
import { GSD_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const demo = generateGsdResult({
  altitudeM: 100,
  sensorM: 0.013,
  focalM: 0.01,
  imageWidthPx: 5000,
});

function GsdDiagram() {
  return (
    <figure className="mt-4">
      <svg
        viewBox="0 0 360 200"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label="Drone altitude, field of view, and ground image footprint"
      >
        <rect x="20" y="160" width="320" height="8" fill="#94a3b8" />
        <text x="180" y="190" textAnchor="middle" fontSize="11" fill="#64748b">
          Ground surface
        </text>
        {/* FOV cone */}
        <path
          d="M180 40 L60 160 L300 160 Z"
          fill="#0ea5e933"
          stroke="#0ea5e9"
          strokeWidth="1.5"
        />
        {/* Drone body */}
        <rect x="160" y="22" width="40" height="16" rx="3" fill="#1e293b" />
        <line
          x1="180"
          y1="38"
          x2="180"
          y2="160"
          stroke="#c0392b"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <text x="188" y="100" fontSize="11" fill="#c0392b">
          A
        </text>
        <text x="180" y="14" textAnchor="middle" fontSize="11" fill="#334155">
          Camera / drone
        </text>
        <text x="180" y="152" textAnchor="middle" fontSize="10" fill="#0f172a">
          Image footprint ≈ GSD × I
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
        Nadir view: altitude A above ground, FOV spanning the image footprint.
        One pixel spans approximately GSD on the ground.
      </figcaption>
    </figure>
  );
}

export function GsdGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Ground sample distance (GSD) is the physical ground distance
          represented by one pixel in an aerial or drone image. It depends on
          flight altitude, focal length, sensor width, and image width—key
          inputs for survey planning and spatial resolution.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/drone-flight-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Drone Flight Time Calculator
          </Link>
          .
        </div>
      </section>

      <section id="gsd-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Ground sample distance
        </h2>
        <p className="mt-3 text-muted-foreground">
          Lower GSD means finer ground detail per pixel. Higher altitude or a
          wider sensor (with other factors fixed) increases GSD; longer focal
          length or more pixels across the frame decreases it.
        </p>
        <div className={formulaBox}>
          <p className="font-medium">GSD = (A × S) / (f × I)</p>
          <p>
            A = altitude · S = sensor width · f = focal length · I = image
            width (pixels). Convert A, S, and f to the same length unit first.
          </p>
        </div>
        <GsdDiagram />
      </section>

      <section id="gsd-using" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using the GSD calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter camera altitude and unit.</li>
          <li>Enter focal length and unit.</li>
          <li>Enter image width in pixels.</li>
          <li>Enter sensor width and unit.</li>
          <li>Read GSD in cm/pixel (plus m/pixel, mm/pixel) and coverage width.</li>
        </ol>
        <h3 className="mt-6 text-lg font-semibold text-accent">
          Worked example
        </h3>
        <div className={formulaBox}>
          <p>Altitude 100 m · focal 10 mm · image 5000 px · sensor 13 mm</p>
          <p>S = 0.013 m · f = 0.01 m</p>
          <p>
            GSD = (100 × 0.013) / (0.01 × 5000) ={' '}
            <strong>{demo.displayGsdM}</strong> ={' '}
            <strong>{demo.displayGsdCm}</strong>
          </p>
          <p>
            Ground coverage width = GSD × I ={' '}
            <strong>{demo.displayCoverage}</strong>
          </p>
        </div>
        <div className={calloutClass}>
          Factors such as camera tilt, lens distortion, processing, and uneven
          terrain can change actual sampling. Nominal GSD is a planning
          estimate—not a guarantee of survey accuracy.
        </div>
      </section>

      <section id="gsd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...GSD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
