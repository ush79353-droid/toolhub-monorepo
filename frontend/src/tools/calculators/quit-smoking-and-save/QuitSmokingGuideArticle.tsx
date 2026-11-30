import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { QUIT_SMOKING_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function QuitSmokingGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Quit Smoking and Save Calculator?
      </h2>
      <p className={p}>
        Estimate cigarette spending and the money you might not spend after
        quitting, with optional hypothetical investment growth. It is a financial
        planning aid—not medical or investment advice.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Does Smoking Cost?
      </h2>
      <p className={p}>
        Cost depends on cigarettes per day, pack size, and pack price. Taxes and
        local prices vary widely.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Cigarette Expenses
      </h2>
      <p className={p}>
        Daily cost = (cigarettes/day ÷ pack size) × pack price. Scale with 7 days,
        average months (365.2425/12), or 365.2425 days/year.
      </p>

      <h2 id="pack" className={h2}>
        How Many Cigarettes Are in a Pack?
      </h2>
      <p className={p}>
        Many packs contain 20 cigarettes, but sizes differ. Always use your actual
        pack count.
      </p>

      <h2 id="packs-month" className={h2}>
        How to Calculate Packs Smoked Per Month
      </h2>
      <p className={p}>
        Packs/day × (365.2425/12). Example: 1 pack/day ≈ 30.44 packs/month.
      </p>

      <h2 id="daily" className={h2}>
        Daily Smoking Cost Formula
      </h2>
      <p className={p}>
        DailyCost = (C / P) × K, where C is cigarettes/day, P pack size, K pack
        cost.
      </p>

      <h2 id="weekly" className={h2}>
        Weekly and Monthly Smoking Expenses
      </h2>
      <p className={p}>
        Weekly = daily × 7. Monthly = daily × 365.2425 / 12.
      </p>

      <h2 id="annual" className={h2}>
        Annual Cigarette Expenses
      </h2>
      <p className={p}>
        Annual = daily × 365.2425. A $10/day habit is about $3,652.43/year before
        price changes.
      </p>

      <h2 id="save" className={h2}>
        How Much Can You Save by Quitting?
      </h2>
      <p className={p}>
        Avoided spend ≈ daily cost × smoke-free days (with optional price-increase
        paths for longer horizons).
      </p>

      <h2 id="long-term" className={h2}>
        How Quitting Can Affect Long-Term Finances
      </h2>
      <p className={p}>
        Redirecting avoided spend into savings or debt repayment can compound,
        but outcomes depend on behavior and markets.
      </p>

      <h2 id="10y" className={h2}>
        Smoking Cost Over 10 Years
      </h2>
      <p className={p}>
        Without price increases: daily × 10 × 365.2425. Price-increase toggles
        raise the continue-smoking path.
      </p>

      <h2 id="20y" className={h2}>
        Smoking Cost Over 20 Years
      </h2>
      <p className={p}>
        Long horizons magnify assumptions—use them as scenarios, not promises.
      </p>

      <h2 id="30y" className={h2}>
        Smoking Cost Over 30 Years
      </h2>
      <p className={p}>
        Thirty-year totals are especially sensitive to price growth and whether
        you model investing redirected cash.
      </p>

      <h2 id="invest" className={h2}>
        How Investment Growth Works
      </h2>
      <p className={p}>
        This tool treats redirected smoking money as end-of-period contributions
        at a user-chosen schedule with an assumed annual effective return.
      </p>

      <h2 id="compound" className={h2}>
        Compound Growth and Regular Contributions
      </h2>
      <p className={p}>
        FV = PMT × ((1+r)^n − 1) / r when r ≠ 0; otherwise FV = PMT × n. Starting
        balances grow separately and are not counted as quit savings.
      </p>

      <h2 id="price" className={h2}>
        How Cigarette Price Increases Affect Expenses
      </h2>
      <p className={p}>
        An annual increase raises each year’s daily cost on the continue-smoking
        path, increasing modeled avoided expenditure if you quit instead.
      </p>

      <h2 id="inflation" className={h2}>
        Nominal vs Inflation-Adjusted Savings
      </h2>
      <p className={p}>
        Nominal totals are in today’s currency units. Optional inflation notes
        approximate purchasing power of the ending balance without double-counting
        into contributions.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Calculator
      </h2>
      <p className={p}>
        Enter consumption and pack price, choose a comparison horizon and optional
        investment assumptions, then review milestones, goals, and charts.
      </p>

      <h2 id="example" className={h2}>
        A Practical Savings Example
      </h2>
      <p className={p}>
        20 cigarettes/day, 20/pack, $10/pack → $10/day, $70/week, ≈ $3,652/year.
        After 30 days without smoking: $300 not spent on cigarettes.
      </p>

      <h2 id="goals" className={h2}>
        Setting Financial Goals After Quitting
      </h2>
      <p className={p}>
        Attach concrete amounts—emergency fund, travel, education—and estimate
        days needed with your allocation and return assumptions.
      </p>

      <h2 id="health" className={h2}>
        Health Benefits of Quitting Smoking
      </h2>
      <p className={p}>
        Public-health organizations (WHO, CDC, NHS, NCI) describe benefits such as
        lower carbon monoxide exposure and reduced long-term disease risk after
        quitting. Exact timelines vary by person. This calculator estimates
        financial savings only and does not predict individual health outcomes.
      </p>

      <h2 id="tips" className={h2}>
        Tips for Quitting Smoking
      </h2>
      <p className={p}>
        Consider a quit date, identify triggers, seek social support, and discuss
        evidence-based options (including NRT or prescriptions) with a qualified
        clinician. Setbacks can inform a revised plan.
      </p>

      <h2 id="resources" className={h2}>
        Helpful Smoking Cessation Resources
      </h2>
      <p className={p}>
        Look for national quitlines and guidance from WHO, CDC, NHS, or National
        Cancer Institute resources available in your region.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Mistakes in Savings Projections
      </h2>
      <p className={p}>
        Mixing currencies without FX, treating investment growth as guaranteed,
        double-counting inflation, or assuming everyone already quit because the
        page loaded.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of the Calculator
      </h2>
      <p className={p}>
        It ignores taxes/fees unless you bake them into inputs, does not model
        relapse, and does not diagnose health. Inputs stay in your session unless
        you copy or share.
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
            href="/tools/period-products-cost-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Period Products Cost Calculator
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

      <h2 id="qs-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...QUIT_SMOKING_FAQS]} />
      </div>
    </article>
  );
}
