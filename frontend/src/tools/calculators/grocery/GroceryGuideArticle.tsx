import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GROCERY_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function GroceryGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Grocery Calculator?
      </h2>
      <p className={p}>
        A grocery calculator helps you plan food spending from household size
        and income, and totals a shopping list with quantities, discounts, and
        optional tax—so budget targets and cart costs stay comparable.
      </p>

      <h2 id="why-budget" className={h2}>
        Why You Should Create a Grocery Budget
      </h2>
      <p className={p}>
        Food is a major flexible expense. A written budget reduces impulse
        overspending and makes trade-offs (quality, convenience, savings)
        intentional.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Should You Spend on Groceries?
      </h2>
      <p className={p}>
        Amounts vary by country, city, diet, and prices. Prefer your tracked
        spending or an income percentage you choose—not a single global
        “should.”
      </p>

      <h2 id="one" className={h2}>
        Grocery Budget for One Person
      </h2>
      <p className={p}>
        Individuals often pay more per person than larger households. Start with
        household type Individual, enter income or spending, and review monthly
        and per-person figures.
      </p>

      <h2 id="couple" className={h2}>
        Grocery Budget for Couples
      </h2>
      <p className={p}>
        Couples can share staples and reduce waste. Model two adults and compare
        actual spending with your income-based target.
      </p>

      <h2 id="family" className={h2}>
        Grocery Budget for Families
      </h2>
      <p className={p}>
        Children and teens change needs. Enter adults and children separately;
        do not assume equal food costs for every member.
      </p>

      <h2 id="household" className={h2}>
        How Household Size Affects Grocery Spending
      </h2>
      <p className={p}>
        Larger households usually raise totals but can lower per-person cost.
        Household size = adults + children (at least one person).
      </p>

      <h2 id="monthly" className={h2}>
        How to Calculate Monthly Grocery Costs
      </h2>
      <p className={p}>
        Convert other periods with average-year factors (daily × 365.2425/12,
        weekly × 52.1775/12, biweekly × 26.08875/12, yearly ÷ 12).
      </p>

      <h2 id="weekly" className={h2}>
        How to Calculate Weekly Grocery Costs
      </h2>
      <p className={p}>
        From monthly: weekly ≈ monthly ÷ (52.1775/12). Track a typical week of
        receipts for a reality check.
      </p>

      <h2 id="percent" className={h2}>
        Grocery Spending as a Percentage of Income
      </h2>
      <p className={p}>
        Percentage = monthly grocery ÷ monthly income × 100 when income &gt; 0.
        The default 15% target is editable, not an official rule.
      </p>

      <h2 id="build" className={h2}>
        How to Build a Grocery Budget
      </h2>
      <p className={p}>
        Pick a target (income % or fixed amount), convert periods consistently,
        then use shopping lists to stay inside trip or monthly limits.
      </p>

      <h2 id="item-cost" className={h2}>
        How to Calculate Grocery Item Costs
      </h2>
      <p className={p}>
        Item subtotal = quantity × unit price. Discount (percent or fixed, capped
        at subtotal) applies first; tax applies to the discounted amount in this
        calculator’s default order.
      </p>

      <h2 id="compare" className={h2}>
        How to Compare Grocery Prices
      </h2>
      <p className={p}>
        Unit cost = package price ÷ package quantity. Only compare when units
        are compatible (e.g., both kilograms)—pieces cannot convert to mass
        automatically.
      </p>

      <h2 id="discounts" className={h2}>
        How to Calculate Grocery Discounts
      </h2>
      <p className={p}>
        Percent discounts scale with subtotal; fixed discounts subtract a set
        amount without going below zero remaining subtotal.
      </p>

      <h2 id="taxes" className={h2}>
        How to Estimate Grocery Taxes
      </h2>
      <p className={p}>
        Tax ≈ discounted subtotal × tax rate. Local rules for which foods are
        taxable differ—treat rates as user-configured estimates, not legal
        advice.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Grocery Spending
      </h2>
      <p className={p}>
        Plan meals, shop lists, compare unit prices, and cut high-waste
        categories. Use the savings comparison to quantify monthly and yearly
        impact.
      </p>

      <h2 id="meals" className={h2}>
        Meal Planning and Grocery Budgets
      </h2>
      <p className={p}>
        Average meal allocation = monthly budget ÷ (people × meals/day × days).
        It is a planning average, not the true cost of each cooked meal.
      </p>

      <h2 id="list" className={h2}>
        Grocery Shopping List Strategies
      </h2>
      <p className={p}>
        Organize by category, set quantities before prices tempt upgrades, and
        check remaining budget as you add items.
      </p>

      <h2 id="overspend" className={h2}>
        How to Avoid Grocery Overspending
      </h2>
      <p className={p}>
        Cap the trip budget, avoid shopping hungry, and review category bars to
        spot snacks or beverages crowding essentials.
      </p>

      <h2 id="track" className={h2}>
        How to Track Grocery Expenses
      </h2>
      <p className={p}>
        Log items with prices and categories, convert irregular trips to monthly
        totals, and compare against your target each month.
      </p>

      <h2 id="per-person" className={h2}>
        Grocery Cost Per Person
      </h2>
      <p className={p}>
        Per person = monthly spending ÷ household size. Useful for comparing
        households of different sizes—not a quality score.
      </p>

      <h2 id="vs-actual" className={h2}>
        Grocery Budget vs Actual Grocery Spending
      </h2>
      <p className={p}>
        Difference = actual − target. Positive means over budget; annualize the
        gap to see yearly impact if the pattern continues.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Grocery Budgeting Mistakes
      </h2>
      <p className={p}>
        Mixing dining-out with groceries, ignoring tax/discounts, comparing
        incompatible package sizes, and treating generic averages as your budget.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Grocery Calculator
      </h2>
      <p className={p}>
        Choose Budget Planner or Shopping Cost. Set household, income,
        percentage, and spending—or build a categorized list with discounts and
        tax. Optionally compare stores or estimate meal allocations. Reload
        restores defaults.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc space-y-1 pl-5`}>
        <li>
          <Link href="/tools/discount-calculator" className="text-primary underline">
            Discount Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/sales-tax-calculator" className="text-primary underline">
            Sales Tax Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/vat-calculator" className="text-primary underline">
            VAT Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/budget-calculator" className="text-primary underline">
            Budget Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/savings-calculator" className="text-primary underline">
            Savings Calculator
          </Link>
        </li>
      </ul>

      <h2 id="grocery-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...GROCERY_FAQS]} />
      </div>
    </article>
  );
}
