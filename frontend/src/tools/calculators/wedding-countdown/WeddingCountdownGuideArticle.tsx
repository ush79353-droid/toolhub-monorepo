import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  WEDDING_COUNTDOWN_FAQS,
  WEDDING_PLANNING_TIMELINE,
} from './content';

export function WeddingCountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Wedding Countdown Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          A wedding countdown clock shows how much time remains until your
          ceremony. Select a starting date and time, enter the wedding date and
          time, and read the remaining days, hours, minutes, and seconds. Couples
          use countdown tools to stay excited, coordinate planning milestones,
          and keep the big day top of mind—results use your local timezone and
          the actual millisecond span between the two moments.
        </p>
      </section>

      <section id="how-to-plan-a-wedding" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to plan a wedding?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A countdown can help you see how much runway you have for venues,
          vendors, and guest lists. The timeline below is a common planning
          outline—adapt it to your culture, budget, and timeline. It is not a
          mandatory universal schedule.
        </p>

        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Optional wedding planning timeline by months before the wedding
            </caption>
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th
                  scope="col"
                  className="px-3 py-2.5 font-semibold text-accent sm:px-4"
                >
                  Timeline
                </th>
                <th
                  scope="col"
                  className="px-3 py-2.5 font-semibold text-accent sm:px-4"
                >
                  Wedding planning tasks
                </th>
              </tr>
            </thead>
            <tbody>
              {WEDDING_PLANNING_TIMELINE.map((row) => (
                <tr
                  key={row.timeline}
                  className="border-b border-border last:border-b-0"
                >
                  <th
                    scope="row"
                    className="align-top px-3 py-3 font-medium text-accent sm:px-4"
                  >
                    {row.timeline}
                  </th>
                  <td className="px-3 py-3 text-muted-foreground sm:px-4">
                    <ul className="list-disc space-y-1 pl-4">
                      {row.tasks.map((task) => (
                        <li key={task}>{task}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-muted-foreground">
          Pairing this outline with a live wedding countdown helps you see how
          many weeks remain for each milestone—without treating any checklist as
          required.
        </p>
      </section>

      <section id="how-to-use-wedding-countdown" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our wedding countdown clock
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Set the starting date and time in <strong>From</strong> (defaults to
            now; optionally keep it synced to the live clock).
          </li>
          <li>
            Enter the date and time of your wedding in <strong>To</strong>.
          </li>
          <li>
            The calculator automatically calculates the remaining time from
            actual timestamps.
          </li>
          <li>
            View days, hours, minutes, and seconds until the wedding—updating
            each second when From follows the clock.
          </li>
        </ol>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <strong>Example structure:</strong> A ceremony months away might show
          something like “120 days, 8 hours, 35 minutes, 42 seconds.” Exact
          values depend on the dates you enter—never treat a sample figure as a
          live result.
        </div>
      </section>

      <section id="similar-countdown-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Our similar countdown tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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
              href="/tools/countdown-calculator"
              className="text-primary hover:underline"
            >
              Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/time-until-calculator"
              className="text-primary hover:underline"
            >
              Time Until Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/retirement-countdown-calculator"
              className="text-primary hover:underline"
            >
              Retirement Countdown Calculator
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
          <li>
            <Link
              href="/tools/pregnancy-countdown-calculator"
              className="text-primary hover:underline"
            >
              Pregnancy Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/vacation-countdown-calculator"
              className="text-primary hover:underline"
            >
              Vacation Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/hour-countdown-calculator"
              className="text-primary hover:underline"
            >
              Hour Countdown Calculator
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
              href="/tools/time-between-dates-calculator"
              className="text-primary hover:underline"
            >
              Time Between Dates Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/date-countdown-calculator"
              className="text-primary hover:underline"
            >
              Date Countdown Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="wedding-countdown-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...WEDDING_COUNTDOWN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
