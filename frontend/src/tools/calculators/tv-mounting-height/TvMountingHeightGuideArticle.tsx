import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TvMountingDiagram } from './TvMountingDiagram';
import { EXAMPLES, TVH_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'screen-size-calculator', label: 'Screen Size Calculator' },
  { slug: 'projector-calculator', label: 'Projector Calculator' },
  {
    slug: 'resolution-scale-calculator',
    label: 'Resolution Scale Calculator',
  },
  {
    slug: 'ppi-calculator-pixels-per-inch',
    label: 'PPI Calculator',
  },
  {
    slug: 'aspect-ratio-calculator',
    label: 'Aspect Ratio Calculator',
  },
] as const;

export function TvMountingHeightGuideArticle() {
  const {
    widthCm,
    heightCm,
    distanceCm,
    tvhCm,
    bottomCm,
  } = EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="tvh-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How high to mount a TV with the ideal TV height formula?
        </h2>
        <p className="mt-3">
          Ideal mounting height places the screen center so your seated eyes
          look along a chosen vertical angle at your watching distance. Eye
          height (WH), distance (D), screen size, and optional tilt all matter —
          there is no single “correct” height for every room.
        </p>
        <div className={formulaClass}>
          TVH = WH + D × tan(θ)
          <br />
          TV_bottom = TVH − Hv/2 ··· Hv = H × cos(β)
        </div>
        <p className="mt-3">
          θ is the viewing angle used with distance; β is physical screen tilt.
          For 16:9 panels, width and height follow from the diagonal.
        </p>
        <TvMountingDiagram />
        <div className={calloutClass}>
          Comfortable angles are personal. Use the calculator as a plan, then
          check the view from your normal seat before drilling.
        </div>
      </section>

      <section id="tvh-best" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find the best height for TV
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Sit in your usual spot and measure eye height above the floor.</li>
          <li>Note the TV diagonal (and confirm 16:9 unless you know otherwise).</li>
          <li>Measure or choose watching distance (sofa to wall).</li>
          <li>Pick a viewing angle and any mount tilt.</li>
          <li>Read TV center and bottom-edge heights; dry-fit before drilling.</li>
        </ol>
        <p className="mt-3">
          Living rooms often prioritize the main sofa; bedrooms may sit higher
          relative to a pillow; tilt mounts help when the panel must sit above
          a fireplace or cabinet. Always leave cable and ventilation clearance.
        </p>
      </section>

      <section id="tvh-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use our TV mounting height calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Enter screen size (default 55 in).</li>
          <li>Enter watching eye height (default 100 cm).</li>
          <li>Set viewing angle (default 30°) and tilt (default 0°).</li>
          <li>Choose optimal distance or enter a custom distance.</li>
          <li>Read TVH, bottom edge, top edge, and the distance used.</li>
        </ol>
        <p className="mt-3 font-medium">Worked example — 55″ · 100 cm · 30° · tilt 0°</p>
        <div className={formulaClass}>
          W ≈ {widthCm.toFixed(1)} cm · H ≈ {heightCm.toFixed(1)} cm
          <br />
          D = W / (2 tan(15°)) ≈ {distanceCm.toFixed(1)} cm
          <br />
          TVH = 100 + D·tan(30°) ≈ {tvhCm.toFixed(1)} cm
          <br />
          Bottom ≈ {bottomCm.toFixed(1)} cm
        </div>
        <p className="mt-3">
          Optimal distance uses D = W / (2 tan(θ/2)). Screen width/height use
          W = S·16/√337 and H = S·9/√337 for 16:9.
        </p>
      </section>

      <section id="tvh-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TVH_FAQS]} />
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
                className="font-medium text-primary underline-offset-2 hover:underline"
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
