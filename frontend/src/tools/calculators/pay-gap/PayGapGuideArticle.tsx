import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GPG_SOURCE_URL } from '../gender-pay-gap/country-data';
import { PG_FAQS } from './content';
import {
  CountryComparisonChart,
  UsEarningsBarChart,
  UsHistoricalGapChart,
} from './PayGapCharts';
import { US_HISTORY_SOURCE_URL } from './us-history';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function PayGapGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Pay Gap Calculator estimates an unadjusted gender pay gap from
          average earnings you enter for men and women in the same pay period. It
          also shows a country OECD reference statistic for context. Use it to
          explore percentage differences, absolute gaps, and how reporting
          choices change interpretation—not as legal advice or proof of unequal
          pay for identical roles.
        </p>
      </section>

      <section id="pg-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the gender pay gap?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The gender pay gap summarizes how average or median earnings of women
          compare with those of men. A positive unadjusted gap means women’s
          group earnings are lower than men’s on the chosen measure. Gaps differ
          across countries, sectors, and years because of labor markets and
          measurement methods.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>GPG = (M − W) / M × 100</strong>
          </p>
          <p>M — average (or median) earnings of men</p>
          <p>W — average (or median) earnings of women</p>
          <p>Example: $60,000 and $51,000 → 15% gap ($9,000 difference)</p>
        </div>
      </section>

      <section id="pg-equality" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Gender equality and pay gap
        </h2>
        <p className="mt-3 text-muted-foreground">
          Gender equality includes fair access to opportunities, not only equal
          averages. The unadjusted pay gap does not control for occupation,
          hours, experience, or education. Adjusted gaps try to account for some
          of those factors, but results depend on the variables included.
          Occupational segregation, part-time work, career progression, and
          leadership representation all shape aggregate outcomes.
        </p>
        <div className={calloutClass}>
          An aggregate pay gap is not the same as unequal pay for identical work.
          Compare like-for-like roles when assessing individual fairness.
        </div>
      </section>

      <section id="pg-why-less" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why do women earn less?
        </h2>
        <p className="mt-3 text-muted-foreground">
          No single cause explains every country’s gap. Commonly discussed
          contributors include:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Occupational segregation across fields and roles</li>
          <li>Industry representation differences</li>
          <li>Career interruptions and caregiving responsibilities</li>
          <li>Differences in hours worked and part-time intensity</li>
          <li>Seniority, promotion pathways, and leadership share</li>
          <li>Compensation structure design and negotiation dynamics</li>
          <li>Historical employment inequalities</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          The mix and magnitude of these factors vary; treat each as a research
          hypothesis rather than a universal claim.
        </p>
      </section>

      <section id="pg-why-care" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why should we care about the gender wage gap?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Persistent earnings differences can affect financial independence,
          lifetime earnings, retirement savings, household stability, career
          opportunity, and broader economic participation and productivity. Pay
          transparency and fair processes help organizations diagnose whether
          gaps reflect measurable job differences or unfair practices.
        </p>
      </section>

      <section id="pg-us" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The hidden wage gap in the United States
        </h2>
        <p className="mt-3 text-muted-foreground">
          For full-time, year-round workers, the Census Bureau reports women’s
          median earnings as a share of men’s. In 2023 that ratio was 82.7%
          (unadjusted gap ≈ 17.3%)—down from 84.0% in 2022. Patterns differ by
          occupation, industry, education, and hours. State-level choropleth maps
          are omitted here unless a verified state series is wired in; national
          Census and OECD references are shown instead.
        </p>
        <UsEarningsBarChart />
        <p className="mt-3 text-xs text-muted-foreground">
          Census source:{' '}
          <a
            href={US_HISTORY_SOURCE_URL}
            className="text-primary hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Income in the United States: 2023 (P60-282)
          </a>
          . OECD US reference in the calculator country list is a separate
          median full-time series (
          <a
            href={GPG_SOURCE_URL}
            className="text-primary hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            OECD Gender wage gap
          </a>
          ).
        </p>
      </section>

      <section id="pg-history" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Gender wage gap over time
        </h2>
        <p className="mt-3 text-muted-foreground">
          US full-time year-round gaps narrowed substantially from the 1960s–70s
          into the 2000s, then progressed more slowly. Short-term movements can
          reverse, as in 2022→2023. Progress is uneven across demographic groups
          when those series are published separately.
        </p>
        <UsHistoricalGapChart />
        <CountryComparisonChart />
      </section>

      <section id="pg-solutions" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What can we do to eliminate the gap?
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Pay transparency and clear pay bands</li>
          <li>Regular salary audits and remediation</li>
          <li>Fair hiring, promotion, and sponsorship practices</li>
          <li>Flexible work and caregiving support</li>
          <li>Leadership diversity and accountability</li>
          <li>Anti-discrimination policies with measurable follow-through</li>
          <li>Skills development and equitable access to high-paying roles</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Employers, policymakers, and workers’ organizations each play a role;
          no single policy closes every gap everywhere.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/gender-pay-gap-calculator"
              className="text-primary hover:underline"
            >
              Gender Pay Gap Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/salary-calculator"
              className="text-primary hover:underline"
            >
              Salary Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="pg-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PG_FAQS]} />
        </div>
      </section>
    </article>
  );
}
