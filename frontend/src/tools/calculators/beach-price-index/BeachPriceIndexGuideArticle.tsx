import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BEACH_PRICE_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent sm:text-2xl';
const p = 'mt-3 text-[15px] leading-7 text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1 pl-5 text-[15px] leading-7 text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 p-3 text-sm text-accent';

export function BeachPriceIndexGuideArticle() {
  return (
    <article className="max-w-none">
      <h2 id="what-is" className={h2}>
        What Is the Beach Price Index?
      </h2>
      <p className={p}>
        The Beach Price Index (BPI) is a transparent six-item expense basket for a
        typical beach day: sunscreen, bottled water, beer, ice cream, lunch, and a
        facility fee. It is a planning aid—not an official cost-of-living index.
      </p>

      <h2 id="how-works" className={h2}>
        How Does the Beach Price Index Work?
      </h2>
      <p className={p}>
        Enter representative local prices in one currency denomination. The
        calculator sums the basket, shows each category’s share, and can compare
        destinations or expand into quantity-based vacation estimates.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate the Beach Price Index
      </h2>
      <pre className={pre}>{`BPI = sunscreen + water + beer + ice cream + lunch + facility fee
Example: 12 + 2.50 + 5 + 4 + 18 + 8 = 49.50`}</pre>

      <h2 id="included" className={h2}>
        What Expenses Are Included in the Index?
      </h2>
      <p className={p}>
        Only the six basket fields. Hotels, flights, and local transport stay out
        unless you add them as vacation extras.
      </p>

      <h2 id="sunscreen" className={h2}>
        Why Sunscreen Prices Matter
      </h2>
      <p className={p}>
        Sunscreen is nearly universal at sunny beaches and often priced as a
        tourist retail item, so it is a useful basket signal.
      </p>

      <h2 id="water" className={h2}>
        Bottled Water Prices at Beach Destinations
      </h2>
      <p className={p}>
        Water prices vary with tourism density and availability of free fountains.
        Use one representative bottle size consistently when comparing places.
      </p>

      <h2 id="food" className={h2}>
        Food and Drink Expenses
      </h2>
      <p className={p}>
        Beer, ice cream, and lunch capture optional treats and a main meal. Adjust
        quantities in the vacation estimator if your habits differ.
      </p>

      <h2 id="fees" className={h2}>
        Beach Facility and Entry Fees
      </h2>
      <p className={p}>
        Use facility fee for gate charges, loungers, or club access you want in the
        comparable basket.
      </p>

      <h2 id="day-budget" className={h2}>
        How to Estimate a Beach-Day Budget
      </h2>
      <p className={p}>
        Complete the six fields for a full BPI, or treat a partial subtotal as an
        incomplete basket until blanks are filled or set to zero.
      </p>

      <h2 id="compare" className={h2}>
        How to Compare Beach Destinations
      </h2>
      <p className={p}>
        Enter the same six categories for Beach A and Beach B. Affordability labels
        are relative to those two inputs only.
      </p>

      <h2 id="why-vary" className={h2}>
        Why Beach Prices Vary Between Locations
      </h2>
      <ul className={ul}>
        <li>Tourism demand and seasonality</li>
        <li>Import costs and local supply</li>
        <li>Private vs public beach amenities</li>
        <li>Currency and tax regimes</li>
      </ul>

      <h2 id="seasonal" className={h2}>
        How Seasonal Demand Affects Beach Prices
      </h2>
      <p className={p}>
        Peak weeks can raise food and facility prices. Re-price the basket for the
        dates you will actually travel.
      </p>

      <h2 id="vacation" className={h2}>
        How to Estimate Vacation Expenses
      </h2>
      <p className={p}>
        Do not multiply the whole BPI by travelers × days. Assign quantities per
        item—shared sunscreen, multiple waters, per-person lunches—then sum.
      </p>

      <h2 id="affordable" className={h2}>
        How to Plan an Affordable Beach Vacation
      </h2>
      <p className={p}>
        Compare baskets first, then model realistic quantities and check remaining
        budget.
      </p>

      <h2 id="food-save" className={h2}>
        How to Reduce Beach Food Expenses
      </h2>
      <p className={p}>
        Lower lunch and treat quantities, share meals, or pack snacks and reflect
        that in the estimator.
      </p>

      <h2 id="amenities" className={h2}>
        How to Save Money on Beach Amenities
      </h2>
      <p className={p}>
        Prefer free public access when suitable, or share facility fees across a
        group in your quantity model.
      </p>

      <h2 id="group" className={h2}>
        How to Calculate Group Beach Costs
      </h2>
      <p className={p}>
        Set travelers for context and scale lunch/water/fee quantities to the
        group size.
      </p>

      <h2 id="multiday" className={h2}>
        How to Estimate Multi-Day Beach Expenses
      </h2>
      <pre className={pre}>{`Trip cost = Σ (unit price × quantity) + extra $/day × days
Example quantities → $244 on a 2-traveler, 3-day sample`}</pre>

      <h2 id="budgets" className={h2}>
        How to Compare Vacation Budgets
      </h2>
      <p className={p}>
        Remaining = budget − estimated expenses. Utilization = expenses ÷ budget ×
        100 when budget &gt; 0.
      </p>

      <h2 id="basket-vs-trip" className={h2}>
        The Difference Between an Index Basket and Total Trip Cost
      </h2>
      <p className={p}>
        The BPI answers “what does this representative day basket cost?” Trip cost
        answers “what might we spend given quantities across the stay?”
      </p>

      <h2 id="budget-friendly" className={h2}>
        Tips for Finding Budget-Friendly Beaches
      </h2>
      <p className={p}>
        Compare completed baskets in one currency, note facility fees, and verify
        shoulder-season prices before booking.
      </p>

      <h2 id="comparison-use" className={h2}>
        How to Use a Beach Vacation Cost Comparison
      </h2>
      <p className={p}>
        Hold product definitions constant (same sunscreen size, same lunch type),
        then interpret the cheaper basket as relatively lower for that basket only.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Beach Budgeting Mistakes
      </h2>
      <ul className={ul}>
        <li>Treating BPI as a full trip cost</li>
        <li>Multiplying the entire basket by travelers × days</li>
        <li>Mixing currencies without converting first</li>
        <li>Inventing universal cheap/expensive cutoffs</li>
      </ul>

      <h2 id="choose" className={h2}>
        How to Choose a Beach Destination Based on Budget
      </h2>
      <p className={p}>
        Rank destinations by completed BPI, then stress-test with your vacation
        quantities and budget remaining.
      </p>

      <h2 id="examples" className={h2}>
        Practical Beach Price Index Examples
      </h2>
      <pre className={pre}>{`Basket: 12 + 2.50 + 5 + 4 + 18 + 8 = $49.50
Lunch share ≈ 36.36%
Vacation sample quantities → $244 vs $500 budget → $256 left (48.8%)`}</pre>

      <h2 id="bpi-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...BEACH_PRICE_FAQS]} />
      </div>
    </article>
  );
}
