import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DAYS_UNTIL_JUNE_FAQS } from './content';

export function DaysUntilJuneGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Days Until June Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Count the calendar days remaining until the next June 1—useful for
          summer planning, school holidays, outdoor activities, travel, weddings,
          and seasonal events. Pick a From date; the countdown updates
          automatically.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our days until June calculator — countdown to summer
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your starting date with the calendar.</li>
          <li>Or use Today as the starting date.</li>
          <li>The calculator identifies the next June 1.</li>
          <li>It calculates the exclusive remaining calendar days.</li>
          <li>Read the result under the input.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          The From field defaults to today so you can see an instant countdown
          without picking a date first.
        </div>
        <p className="mt-3 text-muted-foreground">
          Example — March 1, 2023 to June 1, 2023:
        </p>
        <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`From:   March 1, 2023
Target: June 1, 2023
Exclusive days = 92`}
        </pre>
      </section>

      <section id="calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculate how many days until June
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your starting date.</li>
          <li>Count remaining days in the starting month after that date.</li>
          <li>Add complete intervening months before June.</li>
          <li>Stop at June 1 (exclusive end).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Cross-year path example — September 1, 2025 to June 1, 2026 is an
          exclusive span of 273 calendar days (not a rough 365 − months
          estimate). January 1 → June 1 in a non-leap year is 151 days; the
          calculator uses the same exclusive convention for any From date.
        </p>
      </section>

      <section id="significance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the global significance of June?
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="font-medium text-accent">
              Celebrations and festivals:
            </strong>{' '}
            Cultural festivals in some regions, including events such as the
            Dragon Boat Festival timing where applicable.
          </li>
          <li>
            <strong className="font-medium text-accent">Wedding season:</strong>{' '}
            A popular wedding month in parts of the Northern Hemisphere.
          </li>
          <li>
            <strong className="font-medium text-accent">
              Agricultural growth:
            </strong>{' '}
            Growing seasons vary by climate and hemisphere.
          </li>
          <li>
            <strong className="font-medium text-accent">Solstice:</strong> Around
            the June solstice the Northern Hemisphere approaches summer while
            the Southern Hemisphere approaches winter—June is not summer
            everywhere.
          </li>
          <li>
            <strong className="font-medium text-accent">
              Transitional seasons:
            </strong>{' '}
            June marks different seasonal transitions worldwide.
          </li>
        </ul>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other awesome seasonal planning calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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
              href="/tools/days-until-calculator"
              className="text-primary hover:underline"
            >
              Days Until Calculator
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
          <li>
            <Link
              href="/tools/birthday-countdown-calculator"
              className="text-primary hover:underline"
            >
              Birthday Countdown Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Christmas, Valentine&apos;s Day, and Fall-named countdown tools are
          linked only when those catalog routes exist.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DAYS_UNTIL_JUNE_FAQS]} />
        </div>
      </section>
    </article>
  );
}
