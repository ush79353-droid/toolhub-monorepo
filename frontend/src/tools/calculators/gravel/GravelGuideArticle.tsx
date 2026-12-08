import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GRAVEL_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-5 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm';

export function GravelGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/hole-volume-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Volume Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/square-footage-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Square Footage Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/area-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Area Calculator
        </Link>
      </div>

      <h2 id="gravel-understanding" className={h2}>
        Understanding gravel
      </h2>
      <p className={p}>
        Gravel is a loose mixture of rock fragments formed as a result of
        erosion. Gravel, along with other types of rock fragments such as sand
        and crushed stone, is commonly used for construction purposes, though it
        has other uses as well.
      </p>
      <p className={p}>
        Classification depends on particle size and grading. Natural deposits
        and mechanically crushed rock both supply aggregates used as fill,
        drainage media, and decorative surfaces.
      </p>

      <h2 id="gravel-how-much" className={h2}>
        How much gravel do I need?
      </h2>
      <p className={p}>
        Required amount depends on total coverage area, desired depth, gravel
        type, material density, ground conditions, and intended application.
      </p>
      <ol className={`${ul} list-decimal`}>
        <li>Determine the area (total, rectangle, or circle).</li>
        <li>Choose gravel depth and convert to meters.</li>
        <li>Calculate volume = area × depth.</li>
        <li>Select a density profile (or enter a custom kg/m³).</li>
        <li>Estimate weight = volume × density.</li>
        <li>Optionally multiply by unit price for purchase cost.</li>
      </ol>
      <p className={p}>
        Results are estimates. Compaction, moisture, and grading can change
        delivered tonnage.
      </p>

      <h2 id="gravel-uses" className={h2}>
        What is gravel used for?
      </h2>
      <h3 className={h3}>Construction</h3>
      <p className={p}>
        Gravel serves as concrete aggregate, road base, driveways, walkways,
        foundations, drainage layers, and general construction fill.
      </p>
      <h3 className={h3}>Landscaping and decoration</h3>
      <p className={p}>
        Garden paths, decorative beds, driveway accents, and outdoor designs
        often use rounded or colored gravel. Unlike organic mulch, gravel does
        not break down into soil organic matter.
      </p>
      <h3 className={h3}>Water treatment and agricultural uses</h3>
      <p className={p}>
        Properly graded filter gravel appears in filtration systems and some
        agricultural applications. Filter media must meet specified grading and
        cleanliness requirements.
      </p>

      <h2 id="gravel-types" className={h2}>
        Types of gravel
      </h2>
      <h3 className={h3}>Bank gravel</h3>
      <p className={p}>
        Naturally deposited mix of sand, clay, and rock fragments. Useful for
        filling and landscaping; construction suitability depends on grading.
      </p>
      <h3 className={h3}>River stone</h3>
      <p className={p}>
        Naturally rounded by water erosion. Common in decorative landscaping and
        drainage where rounded particles are preferred.
      </p>
      <h3 className={h3}>Pea gravel</h3>
      <p className={p}>
        Small, smooth, rounded particles used on garden paths, decorative beds,
        drainage layers, and some concrete mixes where appropriate.
      </p>
      <h3 className={h3}>Crushed stone</h3>
      <p className={p}>
        Mechanically crushed angular rock for concrete aggregate, road base, and
        driveway surfaces that lock together under load.
      </p>
      <h3 className={h3}>Pay gravel</h3>
      <p className={p}>
        Geological deposits that may contain valuable minerals; discussed mainly
        in mining contexts rather than everyday landscaping takeoffs.
      </p>

      <h2 id="gravel-related" className={h2}>
        Related calculators
      </h2>
      <ul className={ul}>
        <li>
          <Link
            href="/tools/hole-volume-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Volume Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/square-footage-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Square Footage Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/area-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Area Calculator
          </Link>
        </li>
      </ul>

      <h2 id="gravel-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...GRAVEL_FAQS]} />
      </div>
    </article>
  );
}
