import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LensRayDiagram } from './LensRayDiagram';
import { EXAMPLES, ML_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'focal-length-calculator', label: 'Focal Length Calculator' },
  { slug: 'depth-of-field-calculator', label: 'Depth of Field Calculator' },
  {
    slug: 'hyperfocal-distance-calculator',
    label: 'Hyperfocal Distance Calculator',
  },
  { slug: 'crop-factor-calculator', label: 'Crop Factor Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
] as const;

export function MagnificationOfALensGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ml-optics" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Optics 101
        </h2>
        <p className="mt-3">
          Optics studies how light reflects, refracts, and forms images. A lens
          bends rays so that light from an object can converge (or appear to
          diverge) to form an image. Converging lenses have positive focal
          length; diverging lenses have negative focal length in the
          real-is-positive convention used here.
        </p>
        <p className="mt-3">
          Object distance u and image distance v sit along the optical axis
          relative to the lens. Focal length f sets how strongly the lens bends
          rays. Magnification compares image size to object size and also
          encodes whether the image is upright or inverted.
        </p>
        <div className="mt-4">
          <LensRayDiagram />
        </div>
      </section>

      <section id="ml-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is magnification?
        </h2>
        <p className="mt-3">
          Transverse magnification is the ratio of image height to object
          height:
        </p>
        <div className={formulaClass}>m = hᵢ / hₒ</div>
        <p className="mt-3">
          With the real-is-positive distance convention it also equals:
        </p>
        <div className={formulaClass}>m = −v / u</div>
        <p className="mt-3">
          The thin lens equation links focal length to the distances:
        </p>
        <div className={formulaClass}>1/f = 1/v + 1/u</div>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>|m| &gt; 1 — enlarged image</li>
          <li>|m| = 1 — same-size image</li>
          <li>|m| &lt; 1 — reduced image</li>
          <li>m &gt; 0 — upright</li>
          <li>m &lt; 0 — inverted</li>
        </ul>
        <div className={calloutClass}>
          Image type (real vs virtual) comes from the sign of v, not from |m|
          alone. Real images have v &gt; 0; virtual images have v &lt; 0.
        </div>
      </section>

      <section id="ml-photo" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Magnification in photographic lenses — using our magnification of a
          lens calculator
        </h2>
        <p className="mt-3">
          In photography, optical magnification describes how large the image
          is on the sensor relative to the subject. Closer subject distances
          raise |m|; longer focal lengths also change framing and can increase
          magnification for nearby subjects. Digital zoom is not the same —
          it crops or enlarges pixels after capture.
        </p>
        <p className="mt-3 font-medium">Example</p>
        <p className="mt-2">
          Focal length f = {EXAMPLES.f} mm, object distance u = {EXAMPLES.u}{' '}
          mm:
        </p>
        <div className={formulaClass}>
          v = f·u / (u − f) = {EXAMPLES.f}×{EXAMPLES.u} / ({EXAMPLES.u} −{' '}
          {EXAMPLES.f}) = {EXAMPLES.v} mm
          <br />
          m = −v/u = −{EXAMPLES.v}/{EXAMPLES.u} = {EXAMPLES.m}
        </div>
        <p className="mt-3">
          The image is real and inverted, with half the object height when
          |m| = 0.5.
        </p>
      </section>

      <section id="ml-glass" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Magnifying glasses: testing the lens magnification formula
        </h2>
        <p className="mt-3">
          A magnifying glass is a converging lens used with the object inside
          the focal length. Then v is negative (virtual image), m is positive
          (upright), and |m| is often greater than 1 (enlarged). That matches
          everyday experience: the print looks larger and right-side up.
        </p>
        <div className={formulaClass}>
          Example: f = 50 mm, u = 25 mm → v = −50 mm, m = +2
        </div>
      </section>

      <section id="ml-tubes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Extension tubes
        </h2>
        <p className="mt-3">
          Extension tubes are spacers between a camera body and lens. They
          increase the lens-to-sensor distance so the lens can focus closer,
          which raises macro magnification. They do not change the lens&apos;s
          marked focal length by themselves; they change the focusing geometry
          and working distance.
        </p>
        <div className={calloutClass}>
          Extension-based magnification differs from optical zoom. Zoom
          changes focal length (or framing); tubes primarily enable closer
          focus for higher |m|.
        </div>
      </section>

      <section id="ml-zoom" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Magnification vs. zoom
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Feature</th>
                <th className="px-3 py-2 font-medium">Magnification</th>
                <th className="px-3 py-2 font-medium">Zoom</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Meaning</td>
                <td className="px-3 py-2">Image-to-object size relationship</td>
                <td className="px-3 py-2">Change in framing or apparent size</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Measurement</td>
                <td className="px-3 py-2">Magnification ratio m</td>
                <td className="px-3 py-2">Zoom factor</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Application</td>
                <td className="px-3 py-2">Macro and microscopy</td>
                <td className="px-3 py-2">Photography and video</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Digital processing</td>
                <td className="px-3 py-2">Not required</td>
                <td className="px-3 py-2">May involve cropping</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="mt-4 list-disc space-y-1 pl-5">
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

      <section id="ml-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ML_FAQS]} />
        </div>
      </section>
    </div>
  );
}
