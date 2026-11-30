import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { UNIT_PRICE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function UnitPriceGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is Unit Price?
      </h2>
      <p className={p}>
        Unit price is the cost of one standardized amount of a product—such as
        per kilogram, liter, or piece—so packages of different sizes can be
        compared fairly.
      </p>

      <h2 id="calculator" className={h2}>
        What Is a Unit Price Calculator?
      </h2>
      <p className={p}>
        A tool that normalizes two options to a shared measurement base,
        applies optional discounts/tax/fees, and shows which is cheaper per
        reference unit.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Unit Price
      </h2>
      <p className={p}>
        Convert quantity to a base unit, compute effective cost, then divide:
        Unit Price = Effective Cost ÷ Quantity.
      </p>

      <h2 id="formula" className={h2}>
        Unit Price Formula Explained
      </h2>
      <p className={p}>
        Price_reference = (Cost / Quantity_base) × ReferenceQuantity_base. Both
        quantities must share the same physical category.
      </p>

      <h2 id="vs-total" className={h2}>
        Price Per Unit vs Total Price
      </h2>
      <p className={p}>
        Total (retail) price is what you pay at checkout for the package; unit
        price reveals value after size differences.
      </p>

      <h2 id="compare-two" className={h2}>
        How to Compare Two Products
      </h2>
      <p className={p}>
        Enter Option A and Option B with the same measurement type and
        currency, pick a comparison unit, then read the cheaper option and
        savings.
      </p>

      <h2 id="packages" className={h2}>
        How to Compare Different Package Sizes
      </h2>
      <p className={p}>
        Normalize grams vs kilograms (or mL vs L) before dividing. Example:
        690 for 1500 g → 460/kg vs 500 for 1 kg.
      </p>

      <h2 id="per-kg" className={h2}>
        How to Calculate Price Per Kilogram
      </h2>
      <p className={p}>
        Price_per_kg = Cost / mass_in_kg. 750 ÷ 1.5 = 500/kg.
      </p>

      <h2 id="per-g" className={h2}>
        How to Calculate Price Per Gram
      </h2>
      <p className={p}>
        Convert to grams or take price per kg ÷ 1000.
      </p>

      <h2 id="per-l" className={h2}>
        How to Calculate Price Per Liter
      </h2>
      <p className={p}>
        Convert volume to liters first. 750 mL at 300 → 400/L; 1.5 L at 540 →
        360/L.
      </p>

      <h2 id="per-item" className={h2}>
        How to Calculate Price Per Item
      </h2>
      <p className={p}>
        Divide by countable pieces. Six items for 900 → 150/item; ten for 1300
        → 130/item.
      </p>

      <h2 id="diff-units" className={h2}>
        Comparing Products Sold in Different Units
      </h2>
      <p className={p}>
        Compatible units within weight, volume, length, area, or items can be
        converted. Kilograms and liters are not comparable without density.
      </p>

      <h2 id="bulk" className={h2}>
        How to Compare Bulk Purchases
      </h2>
      <p className={p}>
        TotalQuantity = QuantityPerPackage × PackageCount. UnitPrice =
        BundlePrice / TotalQuantity.
      </p>

      <h2 id="when-bulk" className={h2}>
        When Is Buying in Bulk Cheaper?
      </h2>
      <p className={p}>
        Only when the bulk unit price (after fees) is lower—and you will use
        the product before waste offsets savings.
      </p>

      <h2 id="discount" className={h2}>
        How to Calculate Unit Price After a Discount
      </h2>
      <p className={p}>
        Apply percent or fixed discounts (or BOGO paid-package rules) to get
        effective cost, then divide by quantity received.
      </p>

      <h2 id="tax" className={h2}>
        How Taxes Affect Unit Price
      </h2>
      <p className={p}>
        Tax-excluded: multiply by (1 + T/100). Tax-included: do not add tax
        again. Never compare unlabeled inclusive vs exclusive prices.
      </p>

      <h2 id="shipping" className={h2}>
        How Shipping Costs Affect Unit Price
      </h2>
      <p className={p}>
        EffectiveCost = DiscountedPrice + ApplicableTax + Shipping + Fees.
        Shipping raises unit price unless allocated carefully across units.
      </p>

      <h2 id="pct" className={h2}>
        How to Calculate Percentage Savings
      </h2>
      <p className={p}>
        (UP_expensive − UP_cheap) / UP_expensive × 100. Example: (500 − 460) /
        500 = 8%.
      </p>

      <h2 id="multipack" className={h2}>
        How to Compare Multi-Pack Items
      </h2>
      <p className={p}>
        12 × 330 mL = 3.96 L. At 1800, ≈454.55/L and 150 per can.
      </p>

      <h2 id="grocery" className={h2}>
        Grocery Shopping Examples
      </h2>
      <p className={p}>
        Rice: 500/kg vs 690 for 1.5 kg (460/kg) → choose the second for 40/kg
        savings (example figures only).
      </p>

      <h2 id="household" className={h2}>
        Unit Pricing for Household Products
      </h2>
      <p className={p}>
        Detergent, paper, and cleaners often mix weight, volume, and count—pick
        one measurement category at a time.
      </p>

      <h2 id="construction" className={h2}>
        Unit Pricing for Construction Materials
      </h2>
      <p className={p}>
        Flooring and fabric comparisons use area (m²/ft²) or length. Convert
        before comparing.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Unit Price Calculation Mistakes
      </h2>
      <p className={p}>
        Mixing kg with L, forgetting package count, double-counting tax, or
        comparing different currencies without FX.
      </p>

      <h2 id="tips" className={h2}>
        Tips for Smarter Price Comparisons
      </h2>
      <p className={p}>
        Match measurement types, include landed costs, and check waste risk for
        oversized packs.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-accent sm:text-base">
        <li>
          <Link
            href="/tools/period-products-cost-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Period Products Cost Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/quit-smoking-and-save-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Quit Smoking and Save Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/led-savings-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            LED Savings Calculator
          </Link>
        </li>
      </ul>

      <h2 id="up-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...UNIT_PRICE_FAQS]} />
      </div>
    </article>
  );
}
