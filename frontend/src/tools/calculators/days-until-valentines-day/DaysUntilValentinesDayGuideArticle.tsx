import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DAYS_UNTIL_VALENTINES_DAY_FAQS } from './content';

export function DaysUntilValentinesDayGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Days Until Valentine&apos;s Day Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use the Days Until Valentine&apos;s Day Calculator to find out how
          many days remain until February 14. Select your starting date and
          instantly calculate the countdown to Valentine&apos;s Day.
        </p>
      </section>

      <section id="what-is-valentines-day" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is Valentine&apos;s Day?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Valentine&apos;s Day is an annual celebration of love and affection
          observed on February 14. People exchange cards, flowers, chocolates,
          and gifts, and many mark the day with shared meals or messages for
          partners, friends, and family.
        </p>
        <p className="mt-3 text-muted-foreground">
          The February 14 date is fixed each year. The number of days remaining
          until the holiday depends only on the starting date you choose.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the days until Valentine&apos;s Day
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your starting date.</li>
          <li>Identify the next February 14.</li>
          <li>
            If From is on or before February 14, use that year&apos;s February
            14; otherwise use the following year.
          </li>
          <li>Count the exclusive calendar days between the two dates.</li>
          <li>Read the resulting number of days in the result panel.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          February 14 is the fixed annual target. Changing From updates the
          countdown immediately—including when the next Valentine&apos;s Day
          falls in the following calendar year.
        </div>
      </section>

      <section id="example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          An example of calculating Valentine&apos;s Day countdown
        </h2>
        <p className="mt-3 text-muted-foreground">
          Starting date: January 6, 2027. Target date: February 14, 2027.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>January 6 to January 31: 25 days</li>
          <li>February 1 to February 14: 14 days</li>
          <li>Total exclusive calendar days: 39</li>
        </ul>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`From:   January 6, 2027
Target: February 14, 2027
Exclusive days = 39`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          A different From date produces a different countdown. Selecting
          February 14 returns 0; selecting February 15 targets February 14 of
          the next year.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More than Valentine&apos;s Day: countdowns for other seasonal
          celebrations
        </h2>
        <p className="mt-3 text-muted-foreground">
          Omega Calculators also offers other date countdown tools for planning
          celebrations and seasonal milestones:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/days-until-calculator"
              className="text-primary hover:underline"
            >
              Days Until Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/days-until-fall-calculator"
              className="text-primary hover:underline"
            >
              Days Until Fall Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/days-until-june-calculator"
              className="text-primary hover:underline"
            >
              Days Until June Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/days-until-december-calculator"
              className="text-primary hover:underline"
            >
              Days Until December Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/day-countdown-calculator"
              className="text-primary hover:underline"
            >
              Day Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/calendar-countdown-calculator"
              className="text-primary hover:underline"
            >
              Calendar Countdown Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Christmas and New Year countdown tools are linked only when those
          Omega routes exist.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DAYS_UNTIL_VALENTINES_DAY_FAQS]} />
        </div>
      </section>
    </article>
  );
}
