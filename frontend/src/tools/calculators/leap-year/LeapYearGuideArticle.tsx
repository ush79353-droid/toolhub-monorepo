import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LY_FAQS } from './content';

export function LeapYearGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Leap Year Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          A leap year adds February 29 so the civil calendar stays aligned with
          Earth’s roughly 365¼-day orbit. This calculator checks whether any
          Gregorian year is a leap year, reports days in the year and in
          February, finds the next leap year, and counts leap years across an
          inclusive range.
        </p>
      </section>

      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a leap year?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A leap year has <strong className="text-accent">366 days</strong>{' '}
          instead of 365. February has 29 days instead of 28. Under the
          Gregorian calendar, leap years follow divisibility rules—not a simple
          “every four years” slogan.
        </p>
        <div className="mt-4 rounded-xl border border-border bg-muted/20 px-4 py-3 text-sm text-muted-foreground">
          <strong className="text-accent">Century exception:</strong> years such
          as 1900 and 2100 are divisible by 4 and by 100, but not by 400, so they
          are <em>not</em> leap years. Years like 1600, 2000, and 2400 are leap
          years because they are divisible by 400.
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate leap years?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>If the year is divisible by 400, it is a leap year.</li>
          <li>Otherwise, if it is divisible by 100, it is not a leap year.</li>
          <li>Otherwise, if it is divisible by 4, it is a leap year.</li>
          <li>All other years are common years.</li>
        </ol>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            2024 ÷ 4 works and is not a century year →{' '}
            <strong className="text-accent">leap year</strong>.
          </li>
          <li>
            1900 ÷ 100 works, 1900 ÷ 400 fails →{' '}
            <strong className="text-accent">not a leap year</strong>.
          </li>
          <li>
            2000 ÷ 400 works →{' '}
            <strong className="text-accent">leap year</strong>.
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Related tools:{' '}
          <Link
            href="/tools/day-of-the-year-calculator"
            className="text-primary hover:underline"
          >
            Day of the Year Calculator
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/calendar-calculator"
            className="text-primary hover:underline"
          >
            Calendar Calculator
          </Link>
          .
        </p>
      </section>

      <section id="interesting-list" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Interesting leap years list
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>1600 — Leap year (÷400)</li>
          <li>1700 — Common year (century exception)</li>
          <li>1800 — Common year (century exception)</li>
          <li>1900 — Common year (century exception)</li>
          <li>2000 — Leap year (÷400)</li>
          <li>2004 — Leap year</li>
          <li>2020 — Leap year</li>
          <li>2024 — Leap year</li>
          <li>2028 — Leap year</li>
          <li>2100 — Common year (century exception)</li>
          <li>2400 — Leap year (÷400)</li>
        </ul>
      </section>

      <section id="why-leap" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why do we have leap years?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A 365-day calendar drifts about a quarter day each year relative to the
          tropical year. Inserting leap days corrects most of that drift; the
          Gregorian century exception further reduces long-term error so seasons
          stay roughly aligned over centuries.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          How long is a leap year?
        </h3>
        <p className="mt-2 text-muted-foreground">
          Leap years last 366 days; common years last 365. The extra day is
          February 29. Leap years usually appear every four years, with the
          century exceptions noted above.
        </p>
      </section>

      <section id="leap-year-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...LY_FAQS]} />
        </div>
      </section>
    </article>
  );
}
