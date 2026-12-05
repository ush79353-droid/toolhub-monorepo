import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { christmasWeekdayName, getChristmasDate } from './calculation';
import { CCD_FAQS, usThanksgivingIso } from './content';
import { calendarDayIndex } from '../calendar-countdown/calculation';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

function thanksgivingToChristmasDays(year: number): number {
  const thanks = usThanksgivingIso(year);
  const xmas = getChristmasDate(year);
  return calendarDayIndex(xmas) - calendarDayIndex(thanks);
}

export function ChristmasCountdownGuideArticle() {
  const exampleYear = 2026;
  const xmasIso = getChristmasDate(exampleYear);
  const xmasWeekday = christmasWeekdayName(xmasIso);
  const tgDays = thanksgivingToChristmasDays(exampleYear);

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Christmas Countdown Calculator shows how many calendar days remain
          until December 25. Use it for holiday planning—shopping, gifts,
          baking, decorating, travel, and events. Pick any From date and the
          result updates immediately.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/christmas-tree-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Christmas Tree Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/new-year-countdown-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            New Year Countdown Calculator
          </Link>
          .
        </div>
      </section>

      <section id="ccd-days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many days till Christmas? 🎅
        </h2>
        <p className="mt-3 text-muted-foreground">
          The calculator finds the next December 25 on or after your From date.
          If you select a date after Christmas, it rolls to next year’s
          December 25 so the countdown never goes negative.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Example (same month):</strong> From December 4 to December
            25 → 25 − 4 = 21 calendar days (for dates in the same December).
          </p>
          <p className="text-xs">
            Across months and years the engine uses exclusive UTC calendar-day
            indexes so DST and local midnight do not shift the day count.
          </p>
        </div>
      </section>

      <section id="ccd-what-day" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What day is Christmas?
        </h2>
        <p className="mt-3 text-muted-foreground">
          In Western Christian tradition on the Gregorian calendar, Christmas
          Day is always December 25. The weekday changes each year. For example,
          Christmas {exampleYear} falls on a {xmasWeekday}—computed from the
          calendar, not hardcoded forever.
        </p>
      </section>

      <section id="ccd-winter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other winter calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/christmas-tree-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Christmas Tree Calculator
            </Link>{' '}
            — estimate lights/ribbons and baubles for your tree size.
          </li>
          <li>
            <Link
              href="/tools/rain-to-snow-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Rain to Snow Calculator
            </Link>{' '}
            — convert liquid-equivalent precipitation to estimated snow depth.
          </li>
          <li>
            <Link
              href="/tools/wind-chill-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Wind Chill Calculator
            </Link>{' '}
            — feel-like temperature from air temperature and wind.
          </li>
          <li>
            <Link
              href="/tools/days-until-valentines-day-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Days Until Valentine&apos;s Day Calculator
            </Link>{' '}
            — countdown to the next February 14.
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Links list tools that are available on Omega Calculators. Seasonal
          “white Christmas” or snowman tools are linked only when published.
        </p>
      </section>

      <section id="ccd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          For {exampleYear}, US Thanksgiving (
          {usThanksgivingIso(exampleYear)}) to Christmas is {tgDays} calendar
          days—an example only; other years differ.
        </p>
        <div className="mt-4">
          <FAQAccordion items={[...CCD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
