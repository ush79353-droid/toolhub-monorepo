import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MULCH_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-5 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm';

export function MulchGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <div className={callout}>
        Related:{' '}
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

      <h2 id="mulch-understanding" className={h2}>
        Understanding mulch
      </h2>
      <p className={p}>
        Mulch is a layer of material applied to the soil surface. Organic and
        synthetic options each have benefits and drawbacks for soil protection,
        moisture, temperature, weeds, plant health, and appearance.
      </p>

      <h2 id="mulch-how-much" className={h2}>
        How much mulch do I need?
      </h2>
      <p className={p}>
        Required volume depends on the area to cover, desired depth, material
        type, existing ground conditions, and how you apply it. Common depths
        vary by product; excessive mulch can harm plant health, so match depth
        to the material and bed.
      </p>

      <h2 id="mulch-benefits" className={h2}>
        The benefits of mulch
      </h2>
      <h3 className={h3}>
        Mulch regulates soil temperature and protects against weather
      </h3>
      <p className={p}>
        A mulch layer insulates soil, helping moderate temperature swings and
        protect roots from heat and cold extremes.
      </p>
      <h3 className={h3}>Mulch can increase moisture retention</h3>
      <p className={p}>
        Covering bare soil reduces evaporation so beds often need less frequent
        watering when mulched appropriately.
      </p>
      <h3 className={h3}>
        Mulch reduces weed growth and the possibility of plant diseases
      </h3>
      <p className={p}>
        Blocking light can suppress many weeds. Clean, well-applied mulch may
        also reduce some soil splash onto foliage. It does not guarantee
        weed-free or disease-free beds.
      </p>

      <h2 id="mulch-types" className={h2}>
        Types of mulch
      </h2>
      <h3 className={h3}>Organic mulches</h3>
      <p className={p}>
        Organic mulches break down over time and can add organic matter to soil.
      </p>
      <ul className={ul}>
        <li>
          <strong className="text-accent">Leaves</strong> — shredded leaves
          protect soil and decompose into organic material.
        </li>
        <li>
          <strong className="text-accent">Wood mulch</strong> — bark chips, wood
          chips, hardwood, pine bark, and shavings; refresh as they break down.
        </li>
        <li>
          <strong className="text-accent">Grass</strong> — thin layers of
          prepared clippings; avoid thick wet mats that can mat and smell.
        </li>
      </ul>
      <h3 className={h3}>Synthetic mulches</h3>
      <p className={p}>
        Synthetic options often last longer and do not feed soil the same way
        organic mulches do.
      </p>
      <ul className={ul}>
        <li>
          <strong className="text-accent">Rubber mulches</strong> — durable
          recycled rubber; consider heat retention and site suitability.
        </li>
        <li>
          <strong className="text-accent">Plastic mulches</strong> — sheets for
          weed and moisture management; plan for disposal and soil access.
        </li>
        <li>
          <strong className="text-accent">Dyed mulches</strong> — colored
          products for appearance; quality and intended use vary.
        </li>
      </ul>

      <h2 id="mulch-related" className={h2}>
        Related calculators
      </h2>
      <div className={callout}>
        Related:{' '}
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

      <h2 id="mulch-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...MULCH_FAQS]} />
      </div>
    </article>
  );
}
