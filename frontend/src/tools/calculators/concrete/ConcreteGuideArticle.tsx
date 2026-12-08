import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CONCRETE_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-5 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm';

export function ConcreteGuideArticle() {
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
      </div>

      <h2 id="concrete-understanding" className={h2}>
        Understanding concrete
      </h2>
      <p className={p}>
        Concrete is a material comprised of a number of coarse aggregates
        (particulate materials such as sand, gravel, crushed stone, and slag)
        bonded with cement. Fine aggregates, cement, and water combine into a
        workable mixture that hardens into a durable structural material.
      </p>
      <p className={p}>
        Portland cement is commonly used in concrete, mortar, and plaster.
        Mix designs vary by strength, exposure, and placement method.
      </p>

      <h2 id="concrete-purchasing" className={h2}>
        Concrete purchasing
      </h2>
      <p className={p}>
        Concrete is available in bags for smaller projects, as ready-mix from a
        plant, or via specialized mixer truck deliveries for larger pours.
        Selecting the right quantity helps avoid insufficient material during
        placement.
      </p>
      <p className={p}>
        Concrete production is time-sensitive—place and finish the mixture
        before it hardens beyond workable limits.
      </p>

      <h2 id="concrete-curing" className={h2}>
        Concrete hardening and curing
      </h2>
      <p className={p}>
        Hardening and curing is a gradual process. Setting begins after
        placement; strength develops over days and weeks as hydration continues.
        Proper curing retains moisture so the cement can hydrate fully.
      </p>
      <h3 className={h3}>Curing practices</h3>
      <ul className={ul}>
        <li>Spraying or misting the surface with water.</li>
        <li>Ponding water on flat slabs where practical.</li>
        <li>Covering with plastic sheeting to reduce evaporation.</li>
      </ul>
      <p className={p}>
        Proper curing improves strength and durability compared with allowing
        the surface to dry out too early.
      </p>

      <h2 id="concrete-related" className={h2}>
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
      </ul>

      <h2 id="concrete-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...CONCRETE_FAQS]} />
      </div>
    </article>
  );
}
