import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DTC_FAQS } from './content';

export function DecimalTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Decimal Time Converter
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert clock time (hours, minutes, and seconds) into decimal hours,
          decimal minutes, and total seconds. Decimal time simplifies arithmetic
          for time tracking, payroll entry, productivity metrics, billing, and
          invoicing—because a single decimal hour multiplies cleanly by a rate.
          This converter finds how many calendar-style decimal units remain in
          an entered clock interval; it does not invent a ten-hour day.
        </p>
      </section>

      <section id="decimal-time-conversion" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Decimal time conversion
        </h2>
        <p className="mt-3 text-muted-foreground">
          Suppose a trip took 3 hours and 40 minutes. Express that duration as a
          single decimal-hour value:
        </p>
        <div className="mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <p>
            <strong>Decimal Hours</strong> = Hours + (Minutes / 60) + (Seconds /
            3600)
          </p>
          <p>
            3 + (40 / 60) + (0 / 3600) = 3 + 0.6666… = <strong>3.667 hours</strong>{' '}
            (rounded to three decimals)
          </p>
          <p>
            Total seconds = 3×3600 + 40×60 = <strong>13,200</strong> → decimal
            minutes = <strong>220</strong>
          </p>
        </div>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Divide seconds by 60 to convert seconds into decimal minutes.</li>
          <li>Add that decimal portion to the original minutes.</li>
          <li>Divide the total minutes by 60 for a fractional hour.</li>
          <li>Add the fractional hour to the whole hours.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950">
          Decimal hours are especially handy when entering work time into
          timesheets and payroll systems that expect values like 7.5 instead of
          7:30.
        </div>
      </section>

      <section id="using-this-converter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using this decimal time converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the number of hours.</li>
          <li>Enter the number of minutes (0–59).</li>
          <li>Enter the number of seconds (0–59).</li>
          <li>The calculator converts automatically—no submit button.</li>
          <li>Read decimal hours, decimal minutes, and total seconds.</li>
          <li>
            Optionally enable “See step-by-step solutions?” to expand the
            working.
          </li>
        </ol>
        <div className="mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <p>
            <strong>2 h 20 m</strong> → 2.333 hrs · 140 min · 8400 sec
          </p>
          <p>
            <strong>3 h 40 m</strong> → 3.667 hrs · 220 min · 13200 sec
          </p>
          <p>
            <strong>7 m 25 s</strong> → 0.124 hrs · 7.417 min · 445 sec
          </p>
        </div>
      </section>

      <section id="similar-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Similar calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/time-to-decimal-calculator"
              className="text-primary hover:underline"
            >
              Time to Decimal Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/minutes-to-decimal-calculator"
              className="text-primary hover:underline"
            >
              Minutes to Decimal Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/hours-to-minutes-converter"
              className="text-primary hover:underline"
            >
              Hours to Minutes Converter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/time-calculator"
              className="text-primary hover:underline"
            >
              Time Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="decimal-time-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DTC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
