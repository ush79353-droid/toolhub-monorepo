import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateEasterDate,
  calculatePaschalFullMoon,
  daysUntilNextEaster,
  formatEasterDate,
  getNextEasterDates,
  localTodayIso,
} from './calculation';
import { EASTER_FAQS } from './content';
import { currentLocalYear } from './types';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableClass =
  'mt-4 w-full overflow-x-auto rounded-xl border border-border text-sm';

export function EasterGuideArticle() {
  const startYear = currentLocalYear();
  const tenYears = getNextEasterDates(startYear, 10);
  const exampleYear = 2026;
  const exampleEaster = calculateEasterDate(exampleYear);
  const examplePfm = calculatePaschalFullMoon(exampleYear);
  const next = daysUntilNextEaster(localTodayIso());

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Easter Sunday does not fall on a fixed Gregorian date—it moves each
          year. This calculator finds Western Gregorian Easter Sunday for any
          year you enter, helping with holiday planning, travel, and celebration
          schedules.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/christmas-countdown-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Christmas Countdown Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/new-year-countdown-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            New Year Countdown Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/date-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Date Calculator
          </Link>
          .
        </div>
      </section>

      <section id="easter-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is Easter for?</h2>
        <p className="mt-3 text-muted-foreground">
          Easter is a central Christian festival commemorating the resurrection
          of Jesus Christ, rooted in New Testament accounts. Observances often
          include Holy Week, Good Friday, and Easter Sunday worship. Cultural
          customs—egg decorating, family meals, and spring celebrations—vary by
          community. This page focuses on the Western Gregorian date of Easter
          Sunday.
        </p>
      </section>

      <section id="easter-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does the Easter calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter a Gregorian calendar year.</li>
          <li>The Meeus/Jones/Butcher computus runs integer arithmetic.</li>
          <li>It finds the ecclesiastical Paschal Full Moon for that year.</li>
          <li>Easter Sunday is the first Sunday after that full moon.</li>
          <li>The result shows the month, day, year, and weekday (always Sunday).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Some Eastern Orthodox churches use a different ecclesiastical
          calculation; their Easter can fall on another Gregorian date. This
          tool does not compute Orthodox Easter.
        </p>
      </section>

      <section id="easter-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How is Easter date calculated — an example?
        </h2>
        <p className="mt-3 text-muted-foreground">
          For year {exampleYear}, the Gregorian computus gives:
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Paschal Full Moon:</strong>{' '}
            {formatEasterDate(examplePfm)}
          </p>
          <p>
            <strong>Easter Sunday:</strong> {formatEasterDate(exampleEaster)}
          </p>
          <p className="text-xs">
            Easter is the first Sunday following the ecclesiastical Paschal Full
            Moon (fixed equinox approximation of March 21 in the computus).
          </p>
        </div>
      </section>

      <section id="easter-ten-years" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculating Easter Sunday dates for the next ten years
        </h2>
        <p className="mt-3 text-muted-foreground">
          Easter moves between late March and late April. The table below starts
          at {startYear} and lists ten consecutive years—dates are computed live,
          not hardcoded.
        </p>
        <div className={tableClass}>
          <table className="w-full min-w-[28rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Year</th>
                <th className="px-3 py-2 font-semibold">Paschal Full Moon</th>
                <th className="px-3 py-2 font-semibold">Easter Sunday</th>
              </tr>
            </thead>
            <tbody>
              {tenYears.map((row) => (
                <tr key={row.year} className="border-b border-border/70">
                  <td className="px-3 py-2 tabular-nums">{row.year}</td>
                  <td className="px-3 py-2">{row.paschalLabel}</td>
                  <td className="px-3 py-2">{row.easterLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="easter-days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many days are there until Easter?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Compare today&apos;s calendar date with Easter Sunday. If Easter has
          already passed this year, use next year&apos;s Easter. Prefer exclusive
          calendar-day differences so time zones and daylight saving do not
          shift the count.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Days until Easter ≈ Easter date − current date</strong>{' '}
            (calendar days)
          </p>
          <p className="text-xs">
            Live estimate from today: {next.days.toLocaleString('en-US')} day
            {next.days === 1 ? '' : 's'} until Easter Sunday {next.year}.
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          For general date spans, you can also use the{' '}
          <Link
            href="/tools/date-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Date Calculator
          </Link>
          .
        </p>
      </section>

      <section id="easter-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...EASTER_FAQS]} />
        </div>
      </section>
    </article>
  );
}
