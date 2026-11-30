import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PERIOD_PRODUCTS_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function PeriodProductsCostGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Period Products Cost Calculator?
      </h2>
      <p className={p}>
        Estimate menstrual product spending per period, month, year, and multi-year
        horizon for disposable and reusable options. It is a budgeting tool—not
        medical advice, cycle prediction, or a diagnosis.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Do Period Products Cost?
      </h2>
      <p className={p}>
        Costs vary by product type, brand, taxes, discounts, and how many units
        you use. Enter local prices in your chosen currency denomination.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate the Cost of Menstrual Products
      </h2>
      <p className={p}>
        For disposables: unit cost = package price ÷ units per package; cost per
        period = unit cost × units used; annual = cost per period × (365.2425 ÷
        cycle days).
      </p>

      <h2 id="products" className={h2}>
        Menstrual Products and Their Costs
      </h2>
      <p className={p}>
        Tampons and pads are typically bought repeatedly. Cups, reusable pads,
        discs, and period underwear trade higher upfront cost for multi-year use.
      </p>

      <h2 id="disp-vs-reu" className={h2}>
        Disposable vs Reusable Period Products
      </h2>
      <p className={p}>
        Compare annualized averages and cash paid over a horizon. Replacements
        are counted at lifespan boundaries strictly before the horizon end.
      </p>

      <h2 id="tampons-year" className={h2}>
        How Much Do Tampons Cost Per Year?
      </h2>
      <p className={p}>
        Example: $8 for 20 tampons, 15 per period, 28-day cycle → $0.40/unit,
        $6/period, ≈ $78.27/year.
      </p>

      <h2 id="pads-year" className={h2}>
        How Much Do Pads Cost Per Year?
      </h2>
      <p className={p}>
        Same formulas with pad package size, price, and usage. Shorter cycles
        raise annual spend for the same per-period usage.
      </p>

      <h2 id="cup-cost" className={h2}>
        How Much Does a Menstrual Cup Cost?
      </h2>
      <p className={p}>
        Upfront purchase plus optional cleaning supplies. Annualized cost =
        initial set ÷ lifespan years, plus maintenance.
      </p>

      <h2 id="underwear" className={h2}>
        How Much Does Period Underwear Cost?
      </h2>
      <p className={p}>
        Multiply quantity by unit price for initial cash, then annualize over
        expected lifespan and add any backup liners you still buy.
      </p>

      <h2 id="usage" className={h2}>
        How Many Period Products Are Used Each Cycle?
      </h2>
      <p className={p}>
        There is no single correct number. Track a few cycles and enter your
        average; optional waste allowance covers unused units you still buy.
      </p>

      <h2 id="cycle-spend" className={h2}>
        How Menstrual Cycle Length Affects Spending
      </h2>
      <p className={p}>
        Periods per year = 365.2425 ÷ cycle length. A 24-day cycle has more
        periods—and usually higher disposable spend—than a 35-day cycle.
      </p>

      <h2 id="lifetime" className={h2}>
        How Much Do Period Products Cost Over a Lifetime?
      </h2>
      <p className={p}>
        Choose a horizon (1–40 years or custom). Totals are scenario projections
        from your assumptions, not a forecast of anyone’s exact future cycles.
      </p>

      <h2 id="poverty" className={h2}>
        Period Poverty Around the World
      </h2>
      <p className={p}>
        Access to products, water, sanitation, and education differs widely by
        place and income. Use credible, dated sources when citing statistics;
        this guide does not invent prevalence figures.
      </p>

      <h2 id="what-poverty" className={h2}>
        What Is Period Poverty?
      </h2>
      <p className={p}>
        Period poverty describes lacking reliable access to menstrual products or
        supporting facilities. It is an economic and dignity issue, not a
        personal failing.
      </p>

      <h2 id="shopping" className={h2}>
        Shopping Inequalities
      </h2>
      <p className={p}>
        Prices, store access, and product choice vary by neighborhood and
        country. Unit-price comparison helps stretch limited budgets.
      </p>

      <h2 id="pink-tax" className={h2}>
        Period Products and the Pink Tax
      </h2>
      <p className={p}>
        Some markets show higher prices for products marketed toward women.
        Check shelf unit prices rather than assuming every item carries a pink
        tax.
      </p>

      <h2 id="taxes" className={h2}>
        Menstrual Product Taxes and Regional Differences
      </h2>
      <p className={p}>
        Tax treatment changes by jurisdiction. Add optional VAT/sales tax only
        when your typed prices exclude it.
      </p>

      <h2 id="sustainable" className={h2}>
        Sustainable Menstrual Products
      </h2>
      <p className={p}>
        Reusables can reduce single-use waste. Sustainability also depends on
        manufacturing, washing, and disposal—outside this money calculator.
      </p>

      <h2 id="eco" className={h2}>
        Eco-Friendly Menstruation
      </h2>
      <p className={p}>
        Practical steps include choosing durable products you will actually use,
        washing efficiently, and avoiding unused bulk that expires.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Menstrual Product Expenses
      </h2>
      <p className={p}>
        Match purchases to real usage, compare unit costs, consider reusables if
        suitable, and include only backup products you truly buy.
      </p>

      <h2 id="budget" className={h2}>
        Period Product Budgeting Tips
      </h2>
      <p className={p}>
        Plan monthly averages for cash flow, keep a small emergency buffer, and
        revisit prices yearly if you model inflation.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Period Products Cost Calculator
      </h2>
      <p className={p}>
        Set cycle length, choose a product, enter usage and prices, pick a
        horizon, optionally compare a second product, then copy or share the
        summary if you want.
      </p>

      <h2 id="examples" className={h2}>
        Worked Calculation Examples
      </h2>
      <p className={p}>
        Disposable: $8/20 units, 15 used, 28-day cycle → $6/period ≈ $78.27/year.
        Reusable: 2 × $15 with 3-year life → $30 initial, $10/year annualized
        before maintenance.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Calculation Mistakes
      </h2>
      <p className={p}>
        Confusing packages bought with units used, applying inflation twice,
        counting a replacement exactly at horizon end, or treating lifetime
        totals as medical forecasts.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Long-Term Cost Estimates
      </h2>
      <p className={p}>
        Prices, taxes, cycle regularity, and product lifespan change. Results
        update only from the numbers you enter in this session.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-accent sm:text-base">
        <li>
          <Link
            href="/tools/electricity-cost-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Electricity Cost Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/house-cleaning-cost-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            House Cleaning Cost Calculator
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

      <h2 id="ppc-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...PERIOD_PRODUCTS_FAQS]} />
      </div>
    </article>
  );
}
