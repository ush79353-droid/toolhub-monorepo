import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, FOV_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
  {
    slug: 'blink-free-photo-calculator',
    label: 'Blink-free Photo Calculator',
  },
  {
    slug: 'pixel-aspect-ratio-calculator',
    label: 'Pixel Aspect Ratio Calculator',
  },
  { slug: '3d-render-calculator', label: '3D Render Calculator' },
] as const;

export function CameraFovGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Camera Field of View Calculator turns sensor size, lens focal
          length, and subject distance into angle of view and physical coverage.
          Photographers, videographers, and installers use it to compare lenses,
          plan framing, and estimate how much of a scene fits at a given camera
          position.
        </p>
      </section>

      <section id="fov-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is camera field of view?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Field of view (FOV) is the physical width, height, or diagonal of the
          scene captured at a chosen distance. It depends on sensor dimensions,
          focal length, and how far the camera sits from the subject plane.
          Wider FOV shows more of the environment; narrower FOV isolates a
          smaller region.
        </p>
        <div className={calloutClass}>
          A wider field of view captures more of the scene; a narrower field of
          view captures a smaller area at the same distance.
        </div>
      </section>

      <section id="fov-aov" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">The angle of view</h2>
        <p className="mt-3 text-muted-foreground">
          Angle of view (AOV) measures the same cone of rays in degrees. It does
          not grow with subject distance — only sensor size and focal length
          change it. Horizontal, vertical, and diagonal angles correspond to the
          three sensor measures.
        </p>
      </section>

      <section id="fov-aov-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the angle of view of a camera
        </h2>
        <div className={formulaClass}>
          AOV = 2 · arctan(S / (2 · f))
        </div>
        <p className="mt-3 text-muted-foreground">
          S is the sensor dimension (width, height, or diagonal) and f is focal
          length in the same length unit. Convert the result from radians to
          degrees for display.
        </p>
        <p className="mt-3 text-muted-foreground">
          Example — full-frame 36×24 mm with a 50 mm lens: horizontal AOV ≈{' '}
          {EXAMPLES.aovHLabel}, vertical ≈ {EXAMPLES.aovVLabel}, diagonal ≈{' '}
          {EXAMPLES.aovDLabel}.
        </p>
      </section>

      <section id="fov-fov" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">The field of view</h2>
        <p className="mt-3 text-muted-foreground">
          Once you know AOV, stop the rays at distance D and measure the
          rectangle on that plane. The same lens can frame the Moon or a nearby
          person because FOV scales with distance while AOV stays fixed.
        </p>
      </section>

      <section id="fov-fov-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the camera field of view
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter sensor width and height (or pick a preset).</li>
          <li>Enter lens focal length.</li>
          <li>Enter camera-to-subject distance.</li>
          <li>Keep units consistent (the calculator converts for you).</li>
          <li>Read horizontal, vertical, and diagonal FOV.</li>
        </ol>
        <div className={formulaClass}>
          FOV_H = D · S_W / f
          <br />
          FOV_V = D · S_H / f
          <br />
          FOV_i = 2 · D · tan(AOV_i / 2)
        </div>
        <p className="mt-3 text-muted-foreground">
          Example — 50 mm on full-frame at 5 m: FOV ≈ {EXAMPLES.fovH_m} m ×{' '}
          {EXAMPLES.fovV_m} m. The two FOV formulas above are mathematically
          equivalent for this rectilinear model.
        </p>
      </section>

      <section id="fov-compare" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          A quick summary of angle of view vs. field of view
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Feature</th>
                <th className="px-3 py-2 font-semibold">Angle of View</th>
                <th className="px-3 py-2 font-semibold">Field of View</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-t border-border">
                <td className="px-3 py-2">Measurement</td>
                <td className="px-3 py-2">Degrees</td>
                <td className="px-3 py-2">Physical distance</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Depends on</td>
                <td className="px-3 py-2">Sensor size and focal length</td>
                <td className="px-3 py-2">
                  Sensor, focal length, and distance
                </td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Describes</td>
                <td className="px-3 py-2">Angular coverage</td>
                <td className="px-3 py-2">Physical scene coverage</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Common use</td>
                <td className="px-3 py-2">Lens comparison</td>
                <td className="px-3 py-2">Framing and camera placement</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="fov-sensors" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Camera sensor and lens comparison
        </h2>
        <p className="mt-3 text-muted-foreground">
          Full-frame (≈36×24 mm), APS-C, Micro Four Thirds, and 1″-type sensors
          all change AOV for the same labeled focal length. Crop factor relative
          to full-frame is a shorthand for diagonal equivalence — always compute
          FOV from the actual sensor rectangle when precision matters. Wide
          lenses increase AOV; telephotos decrease it.
        </p>
      </section>

      <section id="fov-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Practical camera applications
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use FOV planning for stills and cinema framing, security/surveillance
          coverage maps, wildlife and landscape working distances, and
          architectural interiors where you must decide whether to step back or
          change lenses. The inverse modes solve for required distance or focal
          length when coverage is fixed.
        </p>
      </section>

      <section id="fov-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...FOV_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="text-primary underline-offset-2 hover:underline"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
