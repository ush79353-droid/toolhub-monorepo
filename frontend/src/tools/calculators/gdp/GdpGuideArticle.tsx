import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GDP_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-5 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm';

export function GdpGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/gdp-deflator-formula-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          GDP Deflator Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/sales-tax-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Online Tax Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/phillips-curve-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Phillips Curve Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/money-supply-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Money Supply Calculator
        </Link>
      </div>

      <h2 id="gdp-how-to" className={h2}>
        How to calculate GDP?
      </h2>
      <p className={p}>
        GDP (Gross Domestic Product) is a prominent economic-political statistic
        indicating the economic output of a country or region over a particular
        period. National accountants commonly use three approaches: production,
        income, and expenditure. This calculator uses the{' '}
        <strong>expenditure approach</strong>.
      </p>
      <p className={p}>
        Formula: <strong>GDP = C + I + G + (X − M)</strong>
      </p>
      <ul className={ul}>
        <li>
          <strong>Consumption (C)</strong> — household spending on goods and
          services.
        </li>
        <li>
          <strong>Investment (I)</strong> — spending on newly produced capital
          goods and productive assets, including business investment and
          residential construction.
        </li>
        <li>
          <strong>Government purchases (G)</strong> — government spending on
          goods and services (not transfer payments).
        </li>
        <li>
          <strong>Net exports (X − M)</strong> — exports minus imports. Exports
          add to domestic GDP; imports are subtracted.
        </li>
      </ul>
      <h3 className={h3}>Worked example</h3>
      <p className={p}>
        C = 500, I = 200, G = 150, X = 100, M = 80 (same magnitude, e.g.
        millions). Net exports = 20. GDP = 500 + 200 + 150 + 20 ={' '}
        <strong>870</strong> (million units of the selected currency).
      </p>

      <h2 id="gdp-nominal-real" className={h2}>
        How to calculate nominal GDP and real GDP
      </h2>
      <p className={p}>
        <strong>Nominal GDP</strong> measures total output using current market
        prices. It can rise because of more production, higher prices, or both.
      </p>
      <p className={p}>
        <strong>Real GDP</strong> values current quantities at base-year prices
        so price changes are removed. It is better for tracking production over
        time.
      </p>
      <ul className={ul}>
        <li>Nominal GDP = Σ(current quantity × current price)</li>
        <li>Real GDP = Σ(current quantity × base-year price)</li>
        <li>GDP Deflator = (Nominal GDP / Real GDP) × 100</li>
      </ul>
      <p className={p}>
        This expenditure calculator does <em>not</em> compute real GDP without
        base-year price and quantity data. For the deflator identity, use the{' '}
        <Link
          href="/tools/gdp-deflator-formula-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          GDP Deflator Formula Calculator
        </Link>
        .
      </p>

      <h2 id="gdp-global" className={h2}>
        GDP in the global context
      </h2>
      <p className={p}>
        National statistical agencies publish quarterly and annual GDP. Analysts
        compare economies using nominal totals, PPP-adjusted measures, and GDP
        per capita. GDP tracks economic activity but does not capture every
        dimension of national prosperity.
      </p>

      <h2 id="gdp-importance" className={h2}>
        Importance in economics and its limitations
      </h2>
      <p className={p}>
        GDP helps measure growth, compare output, inform policy, and identify
        expansion or contraction. Limitations include incomplete treatment of
        inequality, unpaid household work, environmental damage, informal
        activity, and broader social well-being. GDP is not a complete measure
        of human welfare.
      </p>

      <h2 id="gdp-facts" className={h2}>
        Interesting facts
      </h2>
      <ul className={ul}>
        <li>
          Modern GDP grew out of national income accounting developed for
          wartime and peacetime policy analysis.
        </li>
        <li>
          Nominal vs real GDP matters: inflation can lift nominal GDP without
          raising real output.
        </li>
        <li>
          GDP per capita divides total GDP by population—useful for rough
          living-standard comparisons, with caveats.
        </li>
        <li>
          International comparisons often use PPP adjustments to better reflect
          purchasing power.
        </li>
      </ul>

      <h2 id="gdp-related" className={h2}>
        Related calculators
      </h2>
      <ul className={ul}>
        <li>
          <Link
            href="/tools/gdp-deflator-formula-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            GDP Deflator Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/sales-tax-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Online Tax Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/phillips-curve-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Phillips Curve Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/money-supply-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Money Supply Calculator
          </Link>
        </li>
      </ul>

      <h2 id="gdp-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...GDP_FAQS]} />
      </div>
    </article>
  );
}
