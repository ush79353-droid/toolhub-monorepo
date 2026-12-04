import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AGE_IN_DAYS_FAQS } from './content';

export function AgeInDaysGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age in Days Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find the exact number of elapsed calendar days between your date of
          birth and a reference date—useful for personal milestones, birthday
          counts, baby tracking, historical research, and planning. Leap years
          and real month lengths are included; birth date is day zero.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate age in days
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your date of birth.</li>
          <li>Choose the reference date, or click Today.</li>
          <li>
            The calculator counts exclusive elapsed calendar days between both
            dates.
          </li>
          <li>Read your total age in days.</li>
          <li>
            Check weeks, remaining days, and the calendar years/months/days
            breakdown.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Example:</strong> Born January 1,
          2000, as of January 1, 2025 →{' '}
          <strong className="text-accent">9,132 days</strong> (includes leap
          days in that span).
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does the Age in Days Calculator work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          It uses UTC date-only arithmetic shared with Omega&apos;s Age
          Calculator: each date is a civil year-month-day, not a local
          timestamp. That avoids daylight-saving shifts. Multiplying years by
          365 misses leap days and can be wrong by several days over decades.
        </p>
      </section>

      <section id="understanding" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding your age in days
        </h2>
        <p className="mt-3 text-muted-foreground">
          Total days grow by one each calendar day after birth. Weeks are
          complete groups of seven leftover days. Calendar months vary in
          length, so Y/M/D age is computed separately with month borrowing—not
          by dividing days by 30.
        </p>
      </section>

      <section id="similar-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/age-calculator"
              className="text-primary hover:underline"
            >
              Age Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/chronological-age-calculator"
              className="text-primary hover:underline"
            >
              Chronological Age Calculator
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
              href="/tools/day-counter"
              className="text-primary hover:underline"
            >
              Day Counter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/time-duration-calculator"
              className="text-primary hover:underline"
            >
              Time Duration Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/baby-age-calculator"
              className="text-primary hover:underline"
            >
              Baby Age Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AGE_IN_DAYS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
