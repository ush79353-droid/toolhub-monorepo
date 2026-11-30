import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { APPLIANCE_DEFAULTS } from './chart-data';
import { APPLIANCE_DEP_FAQS } from './content';
import { APPLIANCE_LABELS } from './types';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function ApplianceDepreciationGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Appliance Depreciation Calculator – Calculate Current Appliance Value
      </h2>
      <p className={p}>
        Estimate an appliance’s remaining value from replacement cost, age, and
        a depreciation method (declining balance or straight line). Results are
        planning estimates — not insurance settlements or tax determinations.
      </p>

      <h2 id="what-dep" className={h2}>
        What Is Appliance Depreciation?
      </h2>
      <p className={p}>
        The modeled decline in value as household equipment ages under stated
        rate or useful-life assumptions.
      </p>

      <h2 id="what-calc" className={h2}>
        What Is an Appliance Depreciation Calculator?
      </h2>
      <p className={p}>
        A tool that applies declining-balance or straight-line math to cost and
        age, with optional residual floors and illustrative category defaults.
      </p>

      <h2 id="how-work" className={h2}>
        How Does Appliance Depreciation Work?
      </h2>
      <p className={p}>
        You choose a starting value (often today’s replacement cost), an age,
        and either an annual rate or a useful life with residual. The model
        returns estimated current value and accumulated depreciation.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Appliance Depreciation
      </h2>
      <p className={p}>
        Select the appliance (loads illustrative defaults), enter cost and age,
        pick a method, then read estimated value, depreciation, and remaining %.
      </p>

      <h2 id="formula" className={h2}>
        Appliance Depreciation Formula
      </h2>
      <p className={p}>
        Declining: V = max(S, C(1−r)^t). Straight line: annual = (C−S)/L and V =
        max(S, C − annual·t).
      </p>

      <h2 id="declining" className={h2}>
        Declining-Balance Depreciation Explained
      </h2>
      <p className={p}>
        Each year retains a fraction (1−r) of the prior modeled value. Example:
        C=$1,000, r=10%, t=4 → V=$656.10; depreciation=$343.90; remaining 65.61%.
      </p>

      <h2 id="straight" className={h2}>
        Straight-Line Depreciation Explained
      </h2>
      <p className={p}>
        Equal annual write-downs. Example: C=$1,000, S=$100, L=10, t=4 → annual
        $90 → V=$640.
      </p>

      <h2 id="acv" className={h2}>
        What Is Actual Cash Value?
      </h2>
      <p className={p}>
        ACV in insurance is defined by the policy. This calculator labels an
        approximate depreciated figure as estimated ACV for education only.
      </p>

      <h2 id="acv-vs" className={h2}>
        Actual Cash Value vs. Replacement Cost
      </h2>
      <p className={p}>
        Replacement cost is new-comparable pricing. Estimated ACV applies
        depreciation assumptions to a starting value and may not match insurer
        math.
      </p>

      <h2 id="purchase" className={h2}>
        Purchase Price vs. Current Replacement Cost
      </h2>
      <p className={p}>
        Original purchase price is what you paid then. Replacement cost reflects
        today’s new price — they can differ due to inflation and product changes.
      </p>

      <h2 id="age" className={h2}>
        How Appliance Age Affects Value
      </h2>
      <p className={p}>
        Longer age generally lowers modeled value. Enter years or months (months
        convert as age/12).
      </p>

      <h2 id="rate-chart" className={h2}>
        Appliance Depreciation Rate Chart
      </h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 pr-3">Appliance</th>
              <th className="py-2 pr-3">Illustrative rate</th>
              <th className="py-2">Useful life</th>
            </tr>
          </thead>
          <tbody>
            {APPLIANCE_DEFAULTS.map((row) => (
              <tr key={row.type} className="border-b border-border/60">
                <td className="py-2 pr-3">{APPLIANCE_LABELS[row.type]}</td>
                <td className="py-2 pr-3 tabular-nums">
                  {row.annualRatePercent}%
                </td>
                <td className="py-2 tabular-nums">{row.usefulLifeYears} years</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={p}>
        These are calculator defaults only — not verified universal standards. A
        10% declining rate does not imply zero value after 10 years.
      </p>

      <h2 id="life-chart" className={h2}>
        Appliance Useful Life Chart
      </h2>
      <p className={p}>
        Useful life in the table above feeds straight-line calculations and
        schedule horizons. Override when you have better information.
      </p>

      <h2 id="fridge" className={h2}>
        Refrigerator Depreciation
      </h2>
      <p className={p}>
        Default illustrative rate 10%, useful life 10 years — adjust for size,
        brand, and market.
      </p>

      <h2 id="washer" className={h2}>
        Washing Machine Depreciation
      </h2>
      <p className={p}>
        Default illustrative rate 10%, useful life 10 years under this table.
      </p>

      <h2 id="dishwasher" className={h2}>
        Dishwasher Depreciation
      </h2>
      <p className={p}>
        Default illustrative rate 12%, useful life 8 years under this table.
      </p>

      <h2 id="ac" className={h2}>
        Air Conditioner Depreciation
      </h2>
      <p className={p}>
        Default illustrative rate 10%, useful life 10 years — climate and run
        hours matter in practice.
      </p>

      <h2 id="tv" className={h2}>
        Television Depreciation
      </h2>
      <p className={p}>
        Default illustrative rate 20%, useful life 5 years — tech cycles can be
        faster.
      </p>

      <h2 id="microwave" className={h2}>
        Microwave Depreciation
      </h2>
      <p className={p}>
        Default illustrative rate 15%, useful life 7 years under this table.
      </p>

      <h2 id="resale" className={h2}>
        Appliance Resale Value
      </h2>
      <p className={p}>
        Marketplace prices depend on demand and condition. Use the model as a
        starting band, then check local listings.
      </p>

      <h2 id="condition" className={h2}>
        How Appliance Condition Affects Value
      </h2>
      <p className={p}>
        Condition is recorded qualitatively here — this calculator does not
        silently multiply value by hidden condition factors.
      </p>

      <h2 id="insurance" className={h2}>
        Appliance Depreciation for Insurance
      </h2>
      <p className={p}>
        Policies define ACV and depreciation differently. This tool cannot set
        your claim payment.
      </p>

      <h2 id="estimate" className={h2}>
        How to Estimate an Appliance&apos;s Current Value
      </h2>
      <p className={p}>
        Gather today’s replacement cost, age, choose a method, review residual,
        then sanity-check against local used prices.
      </p>

      <h2 id="examples" className={h2}>
        Worked Calculation Examples
      </h2>
      <p className={p}>
        Declining: $1,000 · 10% · 4 years → $656.10 remaining, $343.90
        depreciated. Straight line: $1,000 · residual $100 · 10-year life · 4
        years → $640.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Appliance Depreciation Mistakes
      </h2>
      <p className={p}>
        Treating illustrative rates as official, confusing ACV with replacement
        cost, ignoring residual floors, and assuming the model equals resale or
        insurance payouts.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm sm:text-base">
        <li>
          <Link href="/tools/car-depreciation-calculator" className="text-primary">
            Car Depreciation Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/depreciation-calculator" className="text-primary">
            Depreciation Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/accumulated-depreciation-calculator"
            className="text-primary"
          >
            Accumulated Depreciation Calculator
          </Link>
        </li>
      </ul>

      <h2 id="ad-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...APPLIANCE_DEP_FAQS]} />
      </div>
    </article>
  );
}
