import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AGE_IN_MINUTES_FAQS } from './content';

export function AgeInMinutesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age in Minutes Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find how many minutes you have lived between your date of birth and a
          reference date. Elapsed calendar days (including leap days) are
          multiplied by 1,440. Minutes give a finer count than days or hours
          while still using a simple date-only model—no birth clock time
          required.
        </p>
      </section>

      <section id="age-in-minutes-calculator" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age in minutes calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your date of birth.</li>
          <li>Select the reference date (or leave today).</li>
          <li>Calculate the elapsed calendar days.</li>
          <li>Convert days to minutes (× 1,440).</li>
          <li>Read your total age in minutes.</li>
        </ol>
        <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          Example: January 1, 2000 → January 1, 2025 = 9,132 elapsed days ×
          1,440 = <strong>13,150,080 minutes</strong>.
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate age in minutes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Formula:{' '}
          <strong className="text-accent">
            Age in Minutes = Elapsed Days × 24 × 60
          </strong>{' '}
          (same as × 1,440). Convert elapsed days into hours, then multiply by
          60 for minutes. Leap days are already inside the elapsed-day count.
        </p>
        <p className="mt-3 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950">
          This date-only calculator does not use exact birth time. Results are
          calendar-day totals, not DST wall-clock spans.
        </p>
      </section>

      <section id="lets-find" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Let&apos;s find your age in minutes
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Note your calendar age in years, months, and days if useful.</li>
          <li>Count exclusive elapsed calendar days between the two dates.</li>
          <li>Multiply that day count by 1,440.</li>
          <li>Read the total as your age in minutes under this convention.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Avoid rough “years × 365 × 1,440” shortcuts when you need an exact
          answer—use the two calendar dates so leap days are included
          correctly.
        </p>
      </section>

      <section id="significant-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Significant chronological calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/age-in-hours-calculator"
              className="text-primary hover:underline"
            >
              Age in Hours Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-in-days-calculator"
              className="text-primary hover:underline"
            >
              Age in Days Calculator
            </Link>
          </li>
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
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AGE_IN_MINUTES_FAQS]} />
        </div>
      </section>
    </article>
  );
}
