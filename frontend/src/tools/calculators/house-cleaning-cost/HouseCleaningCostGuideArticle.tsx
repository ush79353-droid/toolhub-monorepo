import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HOUSE_CLEANING_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function HouseCleaningCostGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a House Cleaning Cost Calculator?
      </h2>
      <p className={p}>
        A house cleaning cost calculator turns your rates, hours, property size,
        or room prices into a clear estimate. Omega Calculators lets you model
        hourly labor, area-based pricing, or room menus, then layer extras,
        supplies, fees, discounts, tax, and recurring schedules—without inventing
        local market prices.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Does House Cleaning Cost?
      </h2>
      <p className={p}>
        Prices depend on city, crew size, soil level, and what is included.
        Prefer quotes you already have. Use this tool to structure those numbers
        into a total you can compare across providers.
      </p>

      <h2 id="by-hours" className={h2}>
        How to Estimate Cleaning Cost by Hours
      </h2>
      <p className={p}>
        For per-cleaner pricing: cleaning cost = hourly rate × hours × cleaners.
        Example: 25 × 4 × 2 = 200. Track elapsed time separately from person-hours
        (cleaners × hours).
      </p>

      <h2 id="by-area" className={h2}>
        How to Calculate Cleaning Cost by Square Footage
      </h2>
      <p className={p}>
        Cost = area × price per unit area after normalizing units once. Example:
        2,000 sq ft × 0.15 / sq ft = 300. Conversions use 1 m² ≈ 10.7639104167
        ft² and 1 sq yd = 9 ft².
      </p>

      <h2 id="by-room" className={h2}>
        How to Calculate Cleaning Cost by Room
      </h2>
      <p className={p}>
        Sum quantity × price for each room type. Example: 3×25 + 2×35 + 1×50 +
        1×30 = 225. Average cost per room divides the final total by room count
        and is labeled as an average, not each room’s true price.
      </p>

      <h2 id="hourly-rates" className={h2}>
        Hourly Cleaning Rates Explained
      </h2>
      <p className={p}>
        An hourly figure may be what one cleaner earns on the invoice, or a flat
        team rate for the whole crew. Choose the matching rate type so headcount
        is not double-counted.
      </p>

      <h2 id="per-cleaner" className={h2}>
        Price per Cleaner vs Price per Team
      </h2>
      <p className={p}>
        Per cleaner multiplies rate by hours and cleaners. Team rate multiplies
        only by hours; cleaner count still informs person-hours for labor
        planning.
      </p>

      <h2 id="standard-vs-deep" className={h2}>
        Standard Cleaning vs Deep Cleaning
      </h2>
      <p className={p}>
        Deep cleans usually need more time or a surcharge. This calculator never
        applies a hidden multiplier—enter your own percentage or fixed surcharge
        when the quote includes one.
      </p>

      <h2 id="move-in-out" className={h2}>
        Move-In and Move-Out Cleaning
      </h2>
      <p className={p}>
        Vacant-home cleans often add ovens, refrigerators, cabinets, and detailed
        bathrooms. Model them as extras with explicit unit prices rather than
        assuming a fixed uplift.
      </p>

      <h2 id="per-sqft" className={h2}>
        House Cleaning Cost per Square Foot
      </h2>
      <p className={p}>
        When area is available, cost per sq ft (and per m²) = final total ÷ area.
        The result includes extras, tax, and fees when those are part of your
        estimate—read the labels carefully.
      </p>

      <h2 id="apartment" className={h2}>
        Apartment Cleaning Cost
      </h2>
      <p className={p}>
        Smaller footprints can lower area-based totals, but kitchens and baths
        still drive labor. Room or hourly modes often fit apartments better than
        a single regional “average.”
      </p>

      <h2 id="by-bedrooms" className={h2}>
        House Cleaning Cost by Bedroom Count
      </h2>
      <p className={p}>
        Bedroom count is a rough sizing hint, not a price table. Pair bedrooms
        and baths with your quoted hours or room prices for a grounded estimate.
      </p>

      <h2 id="bathroom" className={h2}>
        Bathroom Cleaning Prices
      </h2>
      <p className={p}>
        Bathrooms are labor-intensive. In room mode, set a higher price per bath
        if that matches your quote; otherwise capture the time in hourly mode.
      </p>

      <h2 id="kitchen" className={h2}>
        Kitchen Cleaning Prices
      </h2>
      <p className={p}>
        Kitchens vary with appliance detail. Keep standard wipe-downs in the base
        quote and list oven or fridge work as extras when billed separately.
      </p>

      <h2 id="factors" className={h2}>
        Factors That Affect Cleaning Prices
      </h2>
      <p className={p}>
        Size, condition, pets, furniture density, floors, extras, travel,
        parking, supplies, frequency discounts, minimum bookings, and tax all
        move the final number.
      </p>

      <h2 id="supplies" className={h2}>
        Cleaning Supplies and Equipment Costs
      </h2>
      <p className={p}>
        If supplies are included in the service price, leave that option on so
        materials and equipment are not added again. Otherwise enter those costs
        explicitly.
      </p>

      <h2 id="extras" className={h2}>
        Additional Cleaning Service Charges
      </h2>
      <p className={p}>
        Windows, carpets, laundry, sanitization, and similar add-ons use quantity
        × unit price. Custom rows cover services not in the preset list.
      </p>

      <h2 id="weekly" className={h2}>
        Weekly House Cleaning Costs
      </h2>
      <p className={p}>
        Weekly projections use 52 visits per year × cost per visit, with monthly
        average = annual ÷ 12. Confirm your provider’s holiday schedule.
      </p>

      <h2 id="biweekly" className={h2}>
        Biweekly Cleaning Costs
      </h2>
      <p className={p}>
        Every-two-weeks schedules use 26 visits annually in this tool’s calendar
        average. Custom visit counts are available when your plan differs.
      </p>

      <h2 id="monthly" className={h2}>
        Monthly Cleaning Costs
      </h2>
      <p className={p}>
        Monthly frequency assumes 12 visits per year. For four visits in a
        calendar month, use a custom yearly visit count (for example 48) so the
        average month reflects that cadence.
      </p>

      <h2 id="one-time-vs-recurring" className={h2}>
        One-Time vs Recurring Cleaning
      </h2>
      <p className={p}>
        One-time visits show a single cost. Recurring modes project annual and
        average monthly spend from the same per-visit total after discounts and
        tax.
      </p>

      <h2 id="budget" className={h2}>
        House Cleaning Budget Planning
      </h2>
      <p className={p}>
        Enter an available budget to see remaining funds or the over-budget
        amount. Percentage of budget used follows estimated cost ÷ budget when
        the budget is positive.
      </p>

      <h2 id="compare" className={h2}>
        How to Compare Cleaning Quotes
      </h2>
      <p className={p}>
        Align scope first, then enter separate hourly, area, and room totals in
        the comparison section. The tool highlights the lowest figure and the
        percentage spread versus the highest—without claiming one method is
        universally best.
      </p>

      <h2 id="save" className={h2}>
        Ways to Reduce House Cleaning Expenses
      </h2>
      <p className={p}>
        Declutter beforehand, keep a consistent schedule if discounts apply,
        handle light daily tasks yourself, and avoid paying twice for supplies
        already included in the quote.
      </p>

      <h2 id="examples" className={h2}>
        Example House Cleaning Calculations
      </h2>
      <p className={p}>
        Hourly: 25 × 4 × 2 cleaners = 200. Area: 2,000 × 0.15 = 300. Rooms: 75 +
        70 + 50 + 30 = 225. Combined: base 200 + extras 40 + supplies 10 + travel
        15 − discount 20 = 245 before tax.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the House Cleaning Cost Calculator
      </h2>
      <p className={p}>
        Pick a method, enter currency as denomination only, fill required fields,
        optionally expand extras, fees, frequency, budget, and comparison. Results
        update live. Use copy or share to save the summary; reload restores the
        sample defaults.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc space-y-1 pl-5`}>
        <li>
          <Link href="/tools/grocery-calculator" className="text-primary underline">
            Grocery Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/electricity-cost-calculator"
            className="text-primary underline"
          >
            Electricity Cost Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/appliance-wattage-calculator"
            className="text-primary underline"
          >
            Appliance Wattage Calculator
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

      <h2 id="house-cleaning-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...HOUSE_CLEANING_FAQS]} />
      </div>
    </article>
  );
}
