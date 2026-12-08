import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, PROJECTOR_FAQS } from './content';
import { ProjectorSetupDiagram } from './ProjectorSetupDiagram';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
  { slug: 'ppi-calculator', label: 'PPI Calculator' },
  {
    slug: 'pixels-to-print-size-calculator',
    label: 'Pixels to Print Size Calculator',
  },
  { slug: 'image-ratio-calculator', label: 'Image Ratio Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
] as const;

export function ProjectorGuideArticle() {
  const { w100, h100, areaFt2, fl, cd, throwIn, d30, d36, offset } = EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pj-screen" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Setting up your screen
        </h2>
        <p className="mt-3">
          Start with aspect ratio and diagonal (or one side). Common home
          theater ratios include 16:9 HDTV, 16:10, 4:3, ultrawide 21:9, and
          CinemaScope-style 2.35:1 / 2.40:1. Resolution presets (720p through
          8K) label the pixel grid; they do not replace physical size math.
        </p>
        <div className={formulaClass}>
          W = D × a / √(a² + b²)
          <br />
          H = D × b / √(a² + b²)
          <br />
          D = √(W² + H²)
        </div>
        <p className="mt-3">
          Example: 100-inch diagonal at 16:9 → width ≈ {w100.toFixed(2)} in,
          height ≈ {h100.toFixed(2)} in. Seat distance and throw both use
          width, so pick size and seating together — a huge screen in a short
          room forces either a short-throw lens or an oversized FOV.
        </p>
        <div className={calloutClass}>
          Enter either diagonal or a side; the calculator keeps the selected
          aspect ratio and fills the remaining dimensions.
        </div>
      </section>

      <section id="pj-brightness" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Determining the screen brightness
        </h2>
        <p className="mt-3">
          ANSI lumens describe projector light output under a test method.
          Screen gain scales how much light the surface reflects toward the
          audience. Foot-lamberts (fL) estimate luminance after spreading that
          light over the screen area.
        </p>
        <div className={formulaClass}>
          Area (ft²) = (W_in × H_in) / 144
          <br />
          fL = (Lumens × Gain) / Area_ft²
          <br />
          1 fL ≈ 3.426 cd/m²
          <br />
          Lumens ≈ (Target_fL × Area_ft²) / Gain
        </div>
        <p className="mt-3">
          Worked example: 2000 ANSI lm, gain 1.0, 100-inch 16:9 screen.
        </p>
        <div className={formulaClass}>
          W ≈ {w100.toFixed(2)} in, H ≈ {h100.toFixed(2)} in
          <br />
          Area ≈ {areaFt2.toFixed(2)} ft²
          <br />
          fL ≈ 2000 × 1 / {areaFt2.toFixed(2)} ≈ {fl.toFixed(2)} fL
          <br />
          ≈ {cd.toFixed(1)} cd/m²
        </div>
        <p className="mt-3">
          Ambient light raises the brightness you need. Dark rooms can look
          cinematic at lower fL; living rooms with windows need more output or
          higher gain. Lamp/laser modes, zoom position, filters, and screen
          texture all move real results away from the simple formula.
        </p>
      </section>

      <section id="pj-setup" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Setting up the projector
        </h2>
        <p className="mt-3">
          Place the projector so the lens hits the intended image size at a
          distance the optics support. Ceiling mounts, tables, and rear
          projection change cable runs and offset, but the throw relationship
          stays the same. Prefer optical lens shift over digital keystone —
          keystone crops/warps pixels and softens edges.
        </p>
        <div className="mt-4">
          <ProjectorSetupDiagram />
        </div>
      </section>

      <section id="pj-throw" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Projector throw ratio and distance
        </h2>
        <div className={formulaClass}>
          Throw ratio = Throw distance / Image width
          <br />
          Throw distance = Throw ratio × Image width
          <br />
          Image width = Throw distance / Throw ratio
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Class (illustrative)</th>
                <th className="py-2 pr-3 font-semibold">Typical ratio</th>
                <th className="py-2 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Ultra-short</td>
                <td className="py-2 pr-3 tabular-nums">&lt; 0.4</td>
                <td className="py-2">Very close to the wall</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Short</td>
                <td className="py-2 pr-3 tabular-nums">0.4 – 1.0</td>
                <td className="py-2">Common in living rooms</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Standard</td>
                <td className="py-2 pr-3 tabular-nums">1.0 – 2.0</td>
                <td className="py-2">Classic front projection</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Long</td>
                <td className="py-2 pr-3 tabular-nums">&gt; 2.0</td>
                <td className="py-2">Larger rooms / booths</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Always verify the projector’s zoom range and throw chart. Class
          labels here are educational, not a substitute for the model’s
          specification sheet.
        </div>
      </section>

      <section id="pj-viewing" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Viewing distance recommendations
        </h2>
        <p className="mt-3">
          Horizontal field of view links screen width to seat distance:
        </p>
        <div className={formulaClass}>
          Distance = W / (2 tan(θ/2))
          <br />
          θ = 2 arctan(W / (2D))
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Reference</th>
                <th className="py-2 pr-3 font-semibold">HFOV</th>
                <th className="py-2 font-semibold">
                  Distance for {w100.toFixed(1)}&quot; width
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Closer reference</td>
                <td className="py-2 pr-3">~40°</td>
                <td className="py-2 tabular-nums">
                  {(w100 / (2 * Math.tan(((40 * Math.PI) / 180) / 2))).toFixed(1)}{' '}
                  in
                </td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">THX-style</td>
                <td className="py-2 pr-3">~36°</td>
                <td className="py-2 tabular-nums">{d36.toFixed(1)} in</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">SMPTE-style</td>
                <td className="py-2 pr-3">~30°</td>
                <td className="py-2 tabular-nums">{d30.toFixed(1)} in</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Farther reference</td>
                <td className="py-2 pr-3">~20°</td>
                <td className="py-2 tabular-nums">
                  {(w100 / (2 * Math.tan(((20 * Math.PI) / 180) / 2))).toFixed(1)}{' '}
                  in
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3">
          Higher resolution can support sitting closer before individual
          pixels become noticeable. These angles are planning aids, not
          guaranteed manufacturer requirements.
        </p>
      </section>

      <section id="pj-offset" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Projector offset
        </h2>
        <p className="mt-3">
          Offset describes how high or low the lens sits relative to the
          projected image, often as a percentage of image height:
        </p>
        <div className={formulaClass}>
          Offset distance = (Offset % / 100) × Screen height
        </div>
        <p className="mt-3">
          Example: 10% of {h100.toFixed(2)} in height ≈ {offset.toFixed(2)} in.
          Some brands measure from the bottom edge; others from image center.
          Lens shift adds adjustable optical travel on top of fixed offset.
          Ceiling mounts flip geometry — read the model diagram before
          fastening hardware.
        </p>
      </section>

      <section id="pj-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Home theater setup example
        </h2>
        <p className="mt-3">
          Assume a 100-inch 16:9 screen, 2000 ANSI lm projector, gain 1.0, and
          throw ratio 1.5.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>
            Width ≈ <strong className="font-semibold">{w100.toFixed(2)} in</strong>
          </li>
          <li>
            Height ≈ <strong className="font-semibold">{h100.toFixed(2)} in</strong>
          </li>
          <li>
            Area ≈ <strong className="font-semibold">{areaFt2.toFixed(2)} ft²</strong>
          </li>
          <li>
            Throw distance ≈{' '}
            <strong className="font-semibold">{throwIn.toFixed(2)} in</strong> (
            {(throwIn / 12).toFixed(2)} ft)
          </li>
          <li>
            Seat at 30° ≈{' '}
            <strong className="font-semibold">{d30.toFixed(1)} in</strong>
          </li>
          <li>
            Seat at 36° ≈{' '}
            <strong className="font-semibold">{d36.toFixed(1)} in</strong>
          </li>
          <li>
            Brightness ≈{' '}
            <strong className="font-semibold">
              {fl.toFixed(1)} fL ({cd.toFixed(0)} cd/m²)
            </strong>
          </li>
        </ol>
        <p className="mt-3">
          In plain language: a roughly 7.3 × 4.1 ft image, projector about
          10.9 ft back at ratio 1.5, seating around 11–13.5 ft depending on
          whether you favor a 36° or 30° horizontal view, and theoretical
          screen luminance near {fl.toFixed(0)} fL in a dark room with gain 1.0
          — before real optical losses.
        </p>
      </section>

      <section id="pj-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...PROJECTOR_FAQS]} />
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
