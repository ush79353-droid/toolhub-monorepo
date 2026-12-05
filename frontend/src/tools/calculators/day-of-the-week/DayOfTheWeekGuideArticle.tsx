import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DOW_FAQS, WEEKDAY_ORIGINS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function DayOfTheWeekGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Day of the Week Calculator maps any valid Gregorian calendar date
          to its weekday—Sunday through Saturday. Use it for birthdays,
          anniversaries, historical checklists, or future planning. Select a
          date; the weekday updates immediately.
        </p>
      </section>

      <section id="what-day-born" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Day of the Week Was I Born? What Day of the Week Is April 8,
          2024?
        </h2>
        <p className="mt-3 text-muted-foreground">
          To find the weekday of a birth date (or any other date):
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Click the date field.</li>
          <li>Open the calendar picker.</li>
          <li>Choose the year.</li>
          <li>Navigate to the correct month.</li>
          <li>Select the day.</li>
          <li>Read the calculated weekday.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: <strong>April 8, 2024 was a Monday.</strong> The same process
          works for historical and future dates within years 1–9999 under the
          Gregorian model used here.
        </p>
        <div className={calloutClass}>
          Spans between two dates, countdowns, or calendars need separate tools
          such as the{' '}
          <Link
            href="/tools/date-calculator"
            className="text-primary hover:underline"
          >
            Date Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/date-to-date-calculator"
            className="text-primary hover:underline"
          >
            Date to Date Calculator
          </Link>
          , or{' '}
          <Link
            href="/tools/days-until-calculator"
            className="text-primary hover:underline"
          >
            Days Until Calculator
          </Link>
          .
        </div>
      </section>

      <section id="weekday-origins" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Days of the Week Origin
        </h2>
        <p className="mt-3 text-muted-foreground">
          The seven-day week grew from ancient Near Eastern and Mediterranean
          traditions that linked days to the Sun, Moon, and five classical
          planets. Roman Latin names (dies Solis, dies Lunae, …) shaped Romance
          languages; English weekday names blend those planetary associations
          with Germanic and Norse deity names (Tiw, Woden, Thor, Frigg).
        </p>
        <p className="mt-3 text-muted-foreground">
          The table below is historical naming lore—not an astronomical
          explanation of how modern civil calendars compute weekdays.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Planet or Deity</th>
                <th className="px-3 py-2 font-medium">Latin Name</th>
                <th className="px-3 py-2 font-medium">
                  Historical Association
                </th>
                <th className="px-3 py-2 font-medium">English Day</th>
              </tr>
            </thead>
            <tbody>
              {WEEKDAY_ORIGINS.map((row) => (
                <tr key={row.english} className="border-t border-border">
                  <td className="px-3 py-2 text-accent">{row.planet}</td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.latin}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.association}
                  </td>
                  <td className="px-3 py-2 font-medium text-accent">
                    {row.english}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="related-date-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other Time &amp; Date Calculators
        </h2>
        <p className="mt-3 text-muted-foreground">
          After you know the weekday, related Omega tools can help with spans,
          calendars, and celestial timing:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/date-calculator"
              className="text-primary hover:underline"
            >
              Date Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/calendar-calculator"
              className="text-primary hover:underline"
            >
              Calendar Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/date-to-date-calculator"
              className="text-primary hover:underline"
            >
              Date to Date Calculator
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
              href="/tools/moon-phase-calculator"
              className="text-primary hover:underline"
            >
              Moon Phase Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/day-of-the-year-calculator"
              className="text-primary hover:underline"
            >
              Day of the Year Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="dow-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DOW_FAQS]} />
        </div>
      </section>
    </article>
  );
}
