import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BP_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function BeautyProductsGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Beauty Products Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planning tool that estimates how many applications
        are in a cosmetics or skincare package, how long it may last under your
        habits, and what each use costs—plus optional product comparison and
        shelf-life constraints you supply.
      </p>

      <h2 id="applications" className={h2}>
        How Many Applications Are in a Beauty Product?
      </h2>
      <pre className={pre}>{`N = Q_usable / Q_per_application
Complete apps = floor(N)
Remaining ≈ Q_usable − floor(N) × Q_per_application`}</pre>

      <h2 id="usage-calc" className={h2}>
        How to Calculate Product Usage
      </h2>
      <p className={p}>
        Convert package size to a canonical unit (mL or g), apply usable %,
        divide by your amount per application, then schedule applications across
        the week to estimate calendar lifespan and amortized spend.
      </p>

      <h2 id="efficiency" className={h2}>
        What Is Product Efficiency?
      </h2>
      <p className={p}>
        Here, efficiency is the usable product percentage—the share of labeled
        quantity you expect to extract before packaging leftovers stop you.
      </p>

      <h2 id="usable" className={h2}>
        How to Estimate Usable Product Quantity
      </h2>
      <pre className={pre}>{`Q_usable = Q_total × (E / 100)
Example: 10 mL × 0.90 = 9 mL`}</pre>

      <h2 id="per-app" className={h2}>
        How Much Product Is Used Per Application?
      </h2>
      <p className={p}>
        Measure a typical pump, swipe, or drop when you can. Presets are
        editable illustrations—not universal averages—and sunscreen coverage
        should follow label guidance, not cost optimization alone.
      </p>

      <h2 id="lifespan" className={h2}>
        How Long Does a Beauty Product Last?
      </h2>
      <pre className={pre}>{`A_d = apps_per_usage_day × (usage_days_per_week / 7)
L_days = N / A_d   (undefined if A_d = 0)`}</pre>

      <h2 id="cost-app" className={h2}>
        How to Calculate Cost Per Application
      </h2>
      <pre className={pre}>{`C_a = price / N
Example: 15 / 90 ≈ 0.17`}</pre>

      <h2 id="daily-cost" className={h2}>
        How to Calculate Daily Beauty Expenses
      </h2>
      <p className={p}>
        Cost per usage day ≈ C_a × applications on a usage day. Average
        calendar-day cost uses A_d instead when you need a 7-day average.
      </p>

      <h2 id="monthly-cost" className={h2}>
        How to Calculate Monthly Beauty Expenses
      </h2>
      <pre className={pre}>{`C_w = C_a × apps_per_usage_day × days_per_week
C_y = C_w × 52
C_m = C_y / 12`}</pre>
      <p className={p}>
        These are amortized consumption costs, not necessarily cash spent that
        month buying whole containers.
      </p>

      <h2 id="annual-cost" className={h2}>
        How to Estimate Annual Beauty Spending
      </h2>
      <p className={p}>
        Compare amortized C_y with whole-pack cash: ceil(annual usage ÷ usable
        quantity) × price.
      </p>

      <h2 id="replace-freq" className={h2}>
        How to Calculate Product Replacement Frequency
      </h2>
      <p className={p}>
        Estimated final usable day ≈ start date + floor(L_days). Estimated
        replacement day is the next calendar day. Treat results as planning
        estimates, not guarantees.
      </p>

      <h2 id="mascara" className={h2}>
        How Many Applications Are in a Mascara Tube?
      </h2>
      <p className={p}>
        Example: 10 mL, 90% usable, 0.1 mL/app → 90 uses. Replace on hygiene
        timelines even if product remains.
      </p>

      <h2 id="foundation" className={h2}>
        How Long Does Foundation Last?
      </h2>
      <p className={p}>
        Support mL or g packaging. Lifespan tracks your coverage amount and
        weekly wear days more than bottle marketing claims.
      </p>

      <h2 id="moisturizer" className={h2}>
        How Long Does a Moisturizer Last?
      </h2>
      <p className={p}>
        Face vs body amounts differ. Enter the amount you actually scoop or pump
        for each use.
      </p>

      <h2 id="serum" className={h2}>
        How Long Does a Face Serum Last?
      </h2>
      <p className={p}>
        Dropper bottles often leave residue—adjust usable %—and once- vs
        twice-daily routines change A_d quickly.
      </p>

      <h2 id="sunscreen" className={h2}>
        How Long Does Sunscreen Last?
      </h2>
      <p className={p}>
        Adequate coverage can use more product than a “stretch the bottle”
        habit. Cost efficiency must not override labeled application amounts.
      </p>

      <h2 id="lipstick" className={h2}>
        How Many Uses Are in a Lipstick?
      </h2>
      <p className={p}>
        Prefer mass units. Thin daily coats use far less than heavy looks—tune
        grams per application.
      </p>

      <h2 id="perfume" className={h2}>
        How Many Sprays Are in a Perfume Bottle?
      </h2>
      <pre className={pre}>{`mL_per_wearing = sprays × (mL per spray assumption)
N = usable_mL / mL_per_wearing`}</pre>

      <h2 id="qty-vs-usable" className={h2}>
        Why Product Quantity and Usable Quantity Differ
      </h2>
      <p className={p}>
        Labels describe filled amount; usable quantity subtracts trapped or
        inaccessible product via your efficiency percentage.
      </p>

      <h2 id="volume-weight" className={h2}>
        Product Volume vs Product Weight
      </h2>
      <p className={p}>
        Volume (mL, L, fl oz) and mass (g, kg, oz) are separate dimensions. Do
        not convert between them without a known density.
      </p>

      <h2 id="compare-prices" className={h2}>
        How to Compare Beauty Product Prices
      </h2>
      <p className={p}>
        Align application amounts and frequency when possible, then compare cost
        per application and amortized monthly/annual spend. Lower price per use
        is not a quality claim.
      </p>

      <h2 id="cost-app-vs-pack" className={h2}>
        Cost Per Application vs Cost Per Container
      </h2>
      <p className={p}>
        Container price is what you pay at checkout. Cost per application
        spreads that price across expected uses—more informative for routine
        budgeting.
      </p>

      <h2 id="waste" className={h2}>
        How to Reduce Product Waste
      </h2>
      <p className={p}>
        Match pack size to lifespan before PAO/expiry, store as directed, and
        avoid buying duplicates you will not finish.
      </p>

      <h2 id="expiry" className={h2}>
        Understanding Product Expiration Dates
      </h2>
      <p className={p}>
        Printed expiry is a manufacturer limit. Enter it optionally to see
        whether it arrives before your consumption run-out estimate.
      </p>

      <h2 id="pao" className={h2}>
        Understanding Period After Opening
      </h2>
      <p className={p}>
        PAO (often a jar icon with months) starts when you open the product.
        Opening date + PAO months yields a shelf-limit date distinct from empty
        estimates.
      </p>

      <h2 id="budget" className={h2}>
        How to Track Your Beauty Budget
      </h2>
      <p className={p}>
        Sum amortized monthly costs across routine products, and separately plan
        cash for whole-container repurchase cycles.
      </p>

      <h2 id="estimate" className={h2}>
        How to Estimate Product Consumption
      </h2>
      <pre className={pre}>{`Weekly usage = Q_app × apps_per_usage_day × days_per_week
Annual usage = weekly × 52`}</pre>

      <h2 id="mistakes" className={h2}>
        Common Beauty Product Calculation Mistakes
      </h2>
      <p className={p}>
        Treating presets as facts, converting g↔mL without density, ignoring
        usable leftovers, confusing amortized cost with checkout spend, and
        treating consumption dates as hygiene or medical advice.
      </p>

      <h2 id="purchase-tips" className={h2}>
        Tips for Planning Beauty Product Purchases
      </h2>
      <p className={p}>
        Buy sizes you can finish before PAO/expiry, compare cost per
        application fairly, and keep a replacement date estimate so you are not
        surprised mid-routine.
      </p>

      <h2 id="bp-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...BP_FAQS]} />
      </div>
    </article>
  );
}
