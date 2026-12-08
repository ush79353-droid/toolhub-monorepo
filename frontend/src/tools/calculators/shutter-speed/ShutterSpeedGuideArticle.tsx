import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { formatShutterSeconds } from './calculation';
import { EXAMPLES, SH_FAQS, SHUTTER_TABLE } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'exposure-calculator', label: 'Exposure Calculator' },
  {
    slug: 'depth-of-field-calculator',
    label: 'Depth of Field Calculator',
  },
  {
    slug: 'hyperfocal-distance-calculator',
    label: 'Hyperfocal Distance Calculator',
  },
  { slug: 'focal-length-calculator', label: 'Focal Length Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
] as const;

function MotionIllustration() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 420 120"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Fast shutter freezes a subject; slow shutter shows motion blur"
      >
        <text x="40" y="22" className="fill-current text-[11px]">
          Fast shutter — freeze
        </text>
        <circle cx="70" cy="70" r="14" className="fill-primary/80" />
        <text x="200" y="22" className="fill-current text-[11px]">
          Slow shutter — blur
        </text>
        <ellipse
          cx="280"
          cy="70"
          rx="48"
          ry="14"
          className="fill-sky-300/80"
        />
        <circle cx="310" cy="70" r="12" className="fill-primary/50" />
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Short exposures freeze action; long exposures streak moving subjects or
        lights.
      </figcaption>
    </figure>
  );
}

export function ShutterSpeedGuideArticle() {
  const { tDaylight, tDaylightLabel, sunny16 } = EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="sh-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is shutter speed?
        </h2>
        <p className="mt-3">
          Shutter speed is the exposure duration — how long the shutter (or
          electronic equivalent) lets light reach the sensor. Fast speeds are
          fractions of a second (1/1000 s); long exposures are measured in whole
          seconds. Together with aperture and ISO it sets image brightness.
        </p>
      </section>

      <section id="sh-does" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What does shutter speed do?
        </h2>
        <p className="mt-3">
          Faster shutters freeze sports, wildlife, and handheld shake; slower
          shutters brighten dim scenes and can create intentional blur, light
          trails, or silky water. Landscapes and night work often need a tripod
          when times stretch beyond handholding limits.
        </p>
        <MotionIllustration />
      </section>

      <section id="sh-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use our shutter speed calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Choose a lighting estimate or enter custom EV₁₀₀.</li>
          <li>Set aperture and ISO (or switch mode to solve those instead).</li>
          <li>Optional: apply exposure compensation.</li>
          <li>Read the exact duration and nearest standard shutter marking.</li>
          <li>Explore other combinations on the exposure triangle.</li>
        </ol>
        <div className={calloutClass}>
          Lighting presets approximate scene EV at ISO 100. They are planning
          aids — a meter or histogram still wins on location.
        </div>
      </section>

      <section id="sh-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate shutter speed?
        </h2>
        <div className={formulaClass}>
          t = (N² × 100) / (ISO × 2^(EV − compensation))
          <br />
          EV₁₀₀ = log₂(N² / t)
        </div>
        <p className="mt-3">
          N is the f-number, ISO is sensitivity, and EV is scene brightness at
          ISO 100. Raising ISO or opening aperture shortens t; stopping down or
          lowering ISO lengthens it. Doubling t is +1 stop of light.
        </p>
      </section>

      <section id="sh-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Calculation of a shutter speed example
        </h2>
        <p className="mt-3">
          Bright daylight (EV₁₀₀ = 15), aperture f/2.8, ISO 400:
        </p>
        <div className={formulaClass}>
          t = (2.8² × 100) / (400 × 2¹⁵)
          <br />
          = 784 / (400 × 32768)
          <br />
          ≈ {tDaylight.toPrecision(4)} s ≈ {tDaylightLabel}
        </div>
        <p className="mt-3">
          The exact value is kept for math; cameras jump to the nearest marked
          speed (often 1/16000 or 1/8000 class depending on body). Sunny 16 at
          f/16 · ISO 100 · EV 15 gives ≈ {formatShutterSeconds(sunny16)}.
        </p>
      </section>

      <section id="sh-triangle" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How aperture, ISO and shutter speed work together
        </h2>
        <p className="mt-3">
          Aperture meters light through the lens (and depth of field). Shutter
          sets time. ISO sets gain/sensitivity. Change one stop on any side and
          compensate with another to keep equivalent exposure — the calculator’s
          solve modes explore those trade-offs for a fixed scene EV.
        </p>
      </section>

      <section id="sh-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Shutter speed reference table
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Shutter speed</th>
                <th className="py-2 font-semibold">Typical application</th>
              </tr>
            </thead>
            <tbody>
              {SHUTTER_TABLE.map((row) => (
                <tr key={row.speed} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.speed}</td>
                  <td className="py-2">{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Focal length, stabilization, and subject motion still override any
          table “rule of thumb.”
        </p>
      </section>

      <section id="sh-scenarios" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Practical photography scenarios
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong className="font-semibold">Portraits:</strong> ~1/125–1/250 s;
            faster for restless subjects.
          </li>
          <li>
            <strong className="font-semibold">Sports / wildlife / birds:</strong>{' '}
            often 1/1000 s and up.
          </li>
          <li>
            <strong className="font-semibold">Landscapes / street:</strong>{' '}
            balance handholding with depth of field; raise ISO before blur.
          </li>
          <li>
            <strong className="font-semibold">Night / astro / light painting:</strong>{' '}
            seconds to tens of seconds on a solid support.
          </li>
          <li>
            <strong className="font-semibold">Waterfalls:</strong> 1/4–2 s (or
            longer) with ND filters for smooth water.
          </li>
        </ul>
      </section>

      <section id="sh-motion" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Motion blur and camera shake
        </h2>
        <p className="mt-3">
          Subject blur comes from motion during the exposure; camera shake comes
          from you. Image stabilization and shorter focal lengths help handheld
          work; tripods remove shake so you can choose blur deliberately.
        </p>
      </section>

      <section id="sh-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...SH_FAQS]} />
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
                className="text-primary underline-offset-2 hover:underline"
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
