import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SF_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-5 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

export function SquareFootageGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="sf-reference" className={h2}>
        Reference
      </h2>
      <ul className={ul}>
        <li>1 acre = 43,560 square feet</li>
        <li>1 square yard = 9 square feet</li>
        <li>1 square meter ≈ 10.76 square feet</li>
        <li>1 square inch = 0.00694444… square feet</li>
        <li>1 square centimeter ≈ 0.00107639 square feet</li>
      </ul>

      <h2 id="sf-cost" className={h2}>
        Calculating Cost Per Square Foot
      </h2>
      <p className={p}>
        When painting a house, installing flooring, or building a home, square
        footage is often used to estimate material quantities and cost.
      </p>

      <h3 className={h3}>Painting a house</h3>
      <p className={p}>
        Painters often price from wall and ceiling surface area, coats, coverage
        rates, primer, and labor—not floor area alone. Surface prep and openings
        change the usable painted area.
      </p>

      <h3 className={h3}>Flooring installation</h3>
      <p className={p}>
        Floor plans use room square footage plus waste. Common materials:
      </p>
      <ul className={ul}>
        <li>
          <strong className="text-accent">Wood flooring.</strong> Hardwood or
          engineered boards; durability and acclimation matter.
        </li>
        <li>
          <strong className="text-accent">Laminate flooring.</strong> Layered
          product that mimics wood; usually lower cost and easier maintenance.
        </li>
        <li>
          <strong className="text-accent">Tile flooring.</strong> Ceramic or
          porcelain with grout; allow for cuts and layout waste.
        </li>
      </ul>

      <h3 className={h3}>Building a home</h3>
      <p className={p}>
        Builders use floor area in plans to size materials and labor. Regional
        costs, finishes, and features shift price per square foot; treat published
        averages as rough guidance only.
      </p>

      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/wall-square-footage-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Wall Square Footage Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/tile-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Tile Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/square-meter-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Square Meter Calculator
        </Link>
      </div>

      <h2 id="sf-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...SF_FAQS]} />
      </div>
    </article>
  );
}
