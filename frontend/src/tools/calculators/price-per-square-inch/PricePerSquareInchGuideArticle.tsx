import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PSI_FAQS } from './content';

const formulaCard =
  'mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 font-mono text-sm text-accent';

export function PricePerSquareInchGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section className="scroll-mt-28">
        <p className="text-muted-foreground">
          A price per square inch calculator divides total cost by flat surface
          area so you can compare flooring, tiles, wall coverings, fabrics,
          sheet materials, construction surfaces, and property sizes fairly—even
          when areas use different units.
        </p>
      </section>

      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is price per square inch?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Price per square inch is a unit-price metric that evaluates cost
          efficiency of a flat or surface-based product by comparing total cost
          with total area. Total cost alone is not enough when sizes differ;
          normalizing to square inches enables fair comparisons across packages
          and units.
        </p>
      </section>

      <section id="how-to-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate cost per square inch
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example: flat price $800,000, flat area 129,600 square inches.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Determine the flat area in square inches.</li>
          <li>Determine the total purchase cost.</li>
          <li>Divide total cost by area.</li>
        </ol>
        <div className={formulaCard}>
          Price per square inch = Flat price / Flat area
        </div>
        <div className={formulaCard}>
          800,000 ÷ 129,600 ≈ $6.17 per square inch
        </div>
      </section>

      <section id="similar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Here are some similar calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/unit-price-calculator"
              className="text-primary hover:underline"
            >
              Unit Price Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-ounce-calculator"
              className="text-primary hover:underline"
            >
              Price per Ounce Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-pound-calculator"
              className="text-primary hover:underline"
            >
              Price per Pound Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-round-calculator"
              className="text-primary hover:underline"
            >
              Price per Round Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-acre-calculator"
              className="text-primary hover:underline"
            >
              Price per Acre Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-linear-foot-calculator"
              className="text-primary hover:underline"
            >
              Price Per Linear Foot Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/cost-per-mile-calculator"
              className="text-primary hover:underline"
            >
              Cost per Mile Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/cost-per-minute-calculator"
              className="text-primary hover:underline"
            >
              Cost per Minute Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="psi-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PSI_FAQS]} />
        </div>
      </section>
    </article>
  );
}
