import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AOI_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function AngleOfImpactGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Use the Angle of Impact Calculator to estimate the angle at which a
          blood droplet struck a surface from the width and length of an
          elliptical stain: α = arcsin(w / l). This is educational forensic
          mathematics—not proof of a crime-scene reconstruction. Related:{' '}
          <Link
            href="/tools/degrees-to-radians-converter"
            className="text-primary hover:underline"
          >
            Degrees to Radians Converter
          </Link>
          {' · '}
          <Link
            href="/tools/radians-to-degrees-converter"
            className="text-primary hover:underline"
          >
            Radians to Degrees Converter
          </Link>
          .
        </p>
      </section>

      <section id="forensics-science" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Forensics: The Science in Crime Scenes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Forensic science interprets physical evidence, including bloodstain
          pattern analysis. Stain shape and estimated impact angle can inform
          discussions about how an event may have unfolded—but interpretation
          needs training, context, and other evidence. A single measurement
          cannot reconstruct an entire scene.
        </p>
      </section>

      <section id="what-we-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Do We Calculate With the Angle of Impact of Blood Droplets?
        </h2>
        <p className="mt-3 text-muted-foreground">
          From a reasonably elliptical stain, analysts estimate impact angle
          from stain length, width, the width-to-length ratio, and the inverse
          sine of that ratio (in degrees). The estimate may be unreliable for
          irregular or distorted stains.
        </p>
      </section>

      <section id="what-is-angle" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is the Angle of Impact of a Blood Spatter?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The angle of impact is the angle between the droplet’s direction of
          travel and the surface at impact. Near-perpendicular impacts tend
          toward more circular stains; shallower angles tend toward more
          elongated ellipses under this idealized model.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate the Angle of Impact of Blood Spatter
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">α = arcsin(w / l)</p>
          <p>α = angle of impact · w = width · l = length</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: length = 10 cm, width = 5 cm.
        </p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Divide width by length: 5 / 10 = 0.5.</li>
          <li>Take the inverse sine: arcsin(0.5) = 30°.</li>
          <li>Interpret: estimated impact angle ≈ 30° relative to the surface.</li>
        </ol>
      </section>

      <section id="pulling-strings" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Pulling the Right Strings: How to Use the Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure the length of the elliptical stain.</li>
          <li>Measure its width at the widest point.</li>
          <li>Select compatible measurement units.</li>
          <li>Enter length (l) and width (w).</li>
          <li>Review the calculated angle and formula breakdown.</li>
        </ol>
        <div className={calloutClass}>
          Both measurements must refer to the same stain. Width must not exceed
          length under this elliptical model.
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use Our Angle of Impact Calculator
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">Example</th>
                <th className="py-2 pr-3 font-semibold text-accent">Length</th>
                <th className="py-2 pr-3 font-semibold text-accent">Width</th>
                <th className="py-2 font-semibold text-accent">Angle</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="py-2 pr-3">A</td>
                <td className="py-2 pr-3">12 cm</td>
                <td className="py-2 pr-3">6 cm</td>
                <td className="py-2">30°</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">B</td>
                <td className="py-2 pr-3">10 cm</td>
                <td className="py-2 pr-3">≈7.07 cm</td>
                <td className="py-2">≈45°</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">C</td>
                <td className="py-2 pr-3">8 cm</td>
                <td className="py-2 pr-3">8 cm</td>
                <td className="py-2">90°</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          Equal width and length → 90° (circular ideal). Half width → 30°. A
          ratio near 0.707 → about 45°.
        </p>
      </section>

      <section id="diy-forensics" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          DIY Forensics: Home&apos;s Holmes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Careful measurement matters: stain boundaries, surface texture,
          distortion, and uncertainty all affect results. Multiple observations
          beat a single rushed reading. Educational calculations are not a
          substitute for professional forensic examination.
        </p>
      </section>

      <section id="the-verdict" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">The Verdict</h2>
        <p className="mt-3 text-muted-foreground">
          Width-to-length geometry and arcsin give a useful estimate of impact
          angle under a simplified elliptical-stain model. Treat that angle as
          one piece of information—not a complete reconstruction of events.
        </p>
      </section>

      <section id="angle-impact-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...AOI_FAQS]} />
        </div>
      </section>
    </article>
  );
}
