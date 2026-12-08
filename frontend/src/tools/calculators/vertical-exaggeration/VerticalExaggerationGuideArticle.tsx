import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  MapScaleLegendDiagram,
  TerrainExaggerationDiagram,
  VeComparisonDiagram,
} from './VeDiagrams';
import { EXAMPLES, VE_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: 'aspect-ratio-calculator',
    label: 'Aspect Ratio Calculator',
  },
  {
    slug: 'resolution-scale-calculator',
    label: 'Resolution Scale Calculator',
  },
  { slug: 'screen-size-calculator', label: 'Screen Size Calculator' },
  {
    slug: 'tv-size-calculator',
    label: 'TV Size Calculator',
  },
] as const;

export function VerticalExaggerationGuideArticle() {
  const { vs, hs, ve, equal, compress, decimal } = EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ve-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a vertical exaggeration?
        </h2>
        <p className="mt-3">
          Vertical exaggeration is how much elevation is stretched (or
          compressed) relative to horizontal distance on a map, cross-section,
          or 3D terrain view. Cartographers use it so subtle relief stays
          readable when the horizontal scale is small.
        </p>
        <p className="mt-3">
          A large VE makes mountains look steeper than reality; VE = 1 keeps
          proportions; VE &lt; 1 flattens relief. Always state VE when you
          publish exaggerated figures.
        </p>
        <TerrainExaggerationDiagram />
        <VeComparisonDiagram />
        <div className={calloutClass}>
          Exaggeration is a communication tool — not a claim that the landscape
          is actually that steep.
        </div>
      </section>

      <section id="ve-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the vertical exaggeration formula?
        </h2>
        <div className={formulaClass}>VE = VS / HS</div>
        <p className="mt-3">
          VS and HS are representative fractions in decimal form (map distance ÷
          ground distance). Example: VS = 1/200 = 0.005, HS = 1/4000 = 0.00025
          → VE = 20.
        </p>
        <div className={formulaClass}>
          VE = (1/200) / (1/4000) = 4000/200 = {ve}
        </div>
        <MapScaleLegendDiagram />
        <p className="mt-3">
          A legend like 1:250,000 means one unit on the map equals 250,000 of
          the same units on the ground. Normalize both axes the same way before
          dividing.
        </p>
      </section>

      <section id="ve-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate vertical exaggeration?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Identify the vertical scale (e.g. 1/200).</li>
          <li>Identify the horizontal scale (e.g. 1/4000).</li>
          <li>Convert each to a decimal (0.005 and 0.00025).</li>
          <li>Divide VS by HS.</li>
          <li>
            Interpret: &gt;1 exaggeration, =1 equal, &lt;1 compression.
          </li>
        </ol>
        <p className="mt-3 font-medium">Worked examples</p>
        <div className={formulaClass}>
          1/200 ÷ 1/4000 → {ve}× exaggeration
          <br />
          1/1000 ÷ 1/1000 → {equal}× equal
          <br />
          1/2000 ÷ 1/1000 → {compress}× compression
          <br />
          0.005 ÷ 0.001 → {decimal}× exaggeration
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Calculator demo: VS {vs.raw}, HS {hs.raw} → {ve}×.
        </p>
      </section>

      <section id="ve-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...VE_FAQS]} />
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
