import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DAYS_UNTIL_FALL_FAQS } from './content';

export function DaysUntilFallGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Days Until Fall Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Count down to the start of autumn with days, hours, minutes, and
          seconds. Pick a starting date and hemisphere; Omega Calculators finds
          the next autumnal equinox and updates the remaining time
          automatically.
        </p>
      </section>

      <section id="what-is-fall" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is fall?</h2>
        <p className="mt-3 text-muted-foreground">
          Fall—also called autumn—is the season between summer and winter. It is
          marked by shorter days, cooler temperatures in many climates, and
          harvest traditions. Astronomically, autumn begins at the equinox when
          Earth’s tilt and orbit place the Sun on the celestial equator for that
          hemisphere’s autumn start.
        </p>
        <p className="mt-3 text-muted-foreground">
          Because the hemispheres experience opposite seasons, autumn does not
          begin on the same calendar date worldwide. Northern autumn follows the
          September equinox; Southern autumn follows the March equinox.
        </p>
      </section>

      <section id="how-many-days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many days until fall starts? It depends!
        </h2>
        <p className="mt-3 text-muted-foreground">
          The countdown depends on three choices: your From date, your
          hemisphere, and the matching autumnal equinox. Changing any of those
          updates the remaining days, hours, minutes, and seconds.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="font-medium text-accent">Hemisphere</strong>{' '}
            selects September (Northern) or March (Southern) equinox math.
          </li>
          <li>
            <strong className="font-medium text-accent">From</strong> is the
            starting instant—today by default, with a live second tick while the
            date remains today.
          </li>
          <li>
            <strong className="font-medium text-accent">
              Autumnal equinox date
            </strong>{' '}
            is filled automatically and can be inspected or adjusted.
          </li>
        </ul>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          Seasonal start dates differ between the Northern and Southern
          Hemispheres. Always confirm which hemisphere you mean before planning
          travel, events, or school calendars.
        </div>
      </section>

      <section id="when-does-fall-start" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          When does fall start?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Astronomical autumn begins at the equinox—not at a fixed midnight on
          an identical local date for every year and time zone. Use these
          approximate periods as a guide, then let the calculator resolve the
          next occurrence for your From date.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/50 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Hemisphere</th>
                <th className="px-3 py-2 font-semibold">Season start</th>
                <th className="px-3 py-2 font-semibold">Approximate period</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-t border-border">
                <td className="px-3 py-2">Northern</td>
                <td className="px-3 py-2">Autumn / fall</td>
                <td className="px-3 py-2">September equinox (~Sep 22–23)</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Southern</td>
                <td className="px-3 py-2">Autumn / fall</td>
                <td className="px-3 py-2">March equinox (~Mar 20–21)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Approximate calendar windows only—not exact astronomical timestamps.
          The live calculator uses a Meeus-based equinox estimate converted to
          your local clock for the countdown.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other seasonal countdown calculators
        </h2>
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
          Winter, spring, summer, Christmas, and New Year countdown tools are
          linked only when those Omega routes exist.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DAYS_UNTIL_FALL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
