import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CountryComparisonTable } from './CountryComparisonTable';
import { GPG_DEFINITION, GPG_SOURCE_URL } from './country-data';
import { GPG_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function GenderPayGapGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The gender pay gap summarises how average (here, median) earnings of
          women compare with those of men in a country. Gaps differ because
          economies differ in occupation mix, hours, seniority, leave systems,
          and measurement methods. This calculator applies a selected country
          percentage—or a manual override—to your entered salary to show an
          illustrative equivalent for the other gender. Results are statistical
          illustrations, not predictions of your personal pay.
        </p>
        <div className={formulaBox}>
          <p>GPG = (M − W) / M × 100</p>
          <p>Women&apos;s equivalent from men&apos;s salary: W = M × (1 − GPG/100)</p>
          <p>Men&apos;s equivalent from women&apos;s salary: M = W / (1 − GPG/100)</p>
        </div>
        <div className={calloutClass}>
          Example: M = $60,000 and GPG = 17% → W = $49,800; difference = $10,200.
          The reverse uses the same gap: $49,800 ÷ 0.83 = $60,000.
        </div>
      </section>

      <section id="gpg-smallest" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Who Has the Smallest Gender Pay Gap?
        </h2>
        <p className="mt-3 text-muted-foreground">
          On the OECD unadjusted full-time median series used here, some
          European economies report very small gaps, and Luxembourg has even
          shown a negative gap in recent published years (women’s median above
          men’s). Smaller measured gaps often coincide with stronger pay
          transparency, parental-leave design, childcare access, and denser
          public-sector employment—but definitions and years matter. Never name
          a “smallest” country without citing the measure and year.
        </p>
        <p className="mt-3 text-muted-foreground">
          Cross-country league tables mix survey vintages. Sort the data table
          below by wage gap and read the year column before drawing conclusions.
        </p>
      </section>

      <section id="gpg-biggest" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Where Is the Biggest Gender Pay Gap?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Within this OECD coverage set, South Korea reports one of the largest
          full-time median gaps (about 29% in 2024). Large gaps can reflect
          occupational segregation, under-representation in senior roles,
          career interruptions, and working-hour patterns—not only unequal pay
          for identical work. Comparing OECD median gaps with Eurostat hourly
          unadjusted gaps for EU countries will not always match; keep the
          definition fixed when ranking.
        </p>
      </section>

      <section id="gpg-women" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Can Women Do to Fight the Gender Gap?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Individual strategies help negotiate fairer personal outcomes. They
          do not replace equal-pay law, transparency rules, or shared care
          infrastructure.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          1. Always ask for more
        </h3>
        <p className="mt-2 text-muted-foreground">
          Research industry ranges, prepare for performance reviews, and ask
          for transparent salary bands. Total compensation (bonus, equity,
          leave) matters alongside base pay.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          2. Don&apos;t be modest
        </h3>
        <p className="mt-2 text-muted-foreground">
          Document measurable results, communicate achievements, and seek
          advancement conversations with clear evidence of impact.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          3. Choose wisely
        </h3>
        <p className="mt-2 text-muted-foreground">
          Evaluate employers on pay equity statements, promotion practices,
          flexible work, and parental policies—not only starting salary.
        </p>
      </section>

      <section id="gpg-countries" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Can Countries Do to Close the Gender Wage Gap?
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Enforce equal-pay legislation and remedies</li>
          <li>Require salary transparency and reporting</li>
          <li>Support affordable childcare and paid parental leave</li>
          <li>Promote fair recruitment and leadership pipelines</li>
          <li>Enable flexible work without career penalties</li>
          <li>Improve comparable statistics and accountability</li>
        </ul>
        <div className={calloutClass}>
          Reliable measurement—consistent definitions, clear years, and open
          sources—is itself a policy tool. {GPG_DEFINITION}
        </div>
      </section>

      <section id="gpg-data" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Gender Wage Gap Data
        </h2>
        <p className="mt-3 text-muted-foreground">
          The table lists OECD unadjusted full-time median gaps for the
          calculator&apos;s country set. A positive percentage means men’s
          median exceeds women’s; a negative percentage means the reverse.
          Years differ by national reporting. Sort by country, gap, or year.
          Source:{' '}
          <a
            href={GPG_SOURCE_URL}
            className="text-primary hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            OECD Gender wage gap
          </a>
          .
        </p>
        <CountryComparisonTable />
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/salary-calculator"
              className="text-primary hover:underline"
            >
              Salary Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/hourly-to-salary-wage-calculator"
              className="text-primary hover:underline"
            >
              Hourly to Salary Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/unpaid-work-calculator"
              className="text-primary hover:underline"
            >
              Unpaid Work Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="gpg-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...GPG_FAQS]} />
        </div>
      </section>
    </article>
  );
}
