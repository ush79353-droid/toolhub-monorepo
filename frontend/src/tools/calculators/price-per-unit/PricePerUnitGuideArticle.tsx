import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PPU_FAQS } from './content';

const formulaCard =
  'mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 font-mono text-sm text-accent';

const warnCard =
  'mt-4 rounded-xl border border-amber-300 bg-amber-50/80 px-4 py-3 text-sm text-accent';

export function PricePerUnitGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section className="scroll-mt-28">
        <p className="text-muted-foreground">
          The Price Per Unit Calculator helps determine the cost of a product by
          its weight, volume, number of items, length, or area. Total package
          price alone can be misleading when sizes differ—unit pricing shows
          which option offers better value.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Find price per unit weight</li>
          <li>Determine price per unit volume</li>
          <li>Calculate price per item</li>
          <li>Find price per unit length</li>
          <li>Calculate price per unit area</li>
          <li>Compare prices across different package sizes</li>
        </ul>
      </section>

      <section id="calculating" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculating cost per unit
        </h2>
        <div className={formulaCard}>
          CostPerUnit = TotalCost ÷ TotalQuantity
        </div>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Example — price per pound
        </h3>
        <p className="mt-2 text-muted-foreground">
          Total cost $8.40, total weight 10 lb.
        </p>
        <div className={formulaCard}>8.40 ÷ 10 = $0.84 per pound</div>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Example — cost per unit volume
        </h3>
        <p className="mt-2 text-muted-foreground">
          Total cost $3.50, total volume 128 fl oz.
        </p>
        <div className={formulaCard}>
          3.50 ÷ 128 ≈ $0.0273 per fluid ounce
        </div>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Example — cost per item
        </h3>
        <p className="mt-2 text-muted-foreground">
          Total cost $48, total quantity 12 items.
        </p>
        <div className={formulaCard}>48 ÷ 12 = $4 per item</div>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Example — cost per egg
        </h3>
        <p className="mt-2 text-muted-foreground">
          Total cost $4.80, total eggs 18.
        </p>
        <div className={formulaCard}>4.80 ÷ 18 ≈ $0.27 per egg</div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this price per unit calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the calculation type (Weight, Volume, Item, Length, or Area).</li>
          <li>Enter Option A quantity and select its unit.</li>
          <li>Enter Option A total cost and currency.</li>
          <li>Repeat for Option B (same currency and type).</li>
          <li>Review the automatically calculated unit prices.</li>
          <li>Check Which one is cheaper for savings and percentage difference.</li>
        </ol>
        <div className={warnCard}>
          If the two items have different measurement types, you must compare
          compatible quantities before calculating unit price.
        </div>
      </section>

      <section id="similar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Similar tools</h2>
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
              href="/tools/price-per-square-inch-calculator"
              className="text-primary hover:underline"
            >
              Price Per Square Inch Calculator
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

      <section id="ppu-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PPU_FAQS]} />
        </div>
      </section>
    </article>
  );
}
