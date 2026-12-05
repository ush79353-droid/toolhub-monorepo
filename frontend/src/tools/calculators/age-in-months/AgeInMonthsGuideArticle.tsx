import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AGE_IN_MONTHS_FAQS } from './content';

export function AgeInMonthsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age in Months Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find how many completed calendar months separate your date of birth
          from a reference date. Months matter for child development,
          milestones, and subscriptions—and they are not the same as years or
          fixed 30-day blocks. Exact calendar dates drive the result.
        </p>
      </section>

      <section id="why-months" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why do we use months?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Months are a practical civil unit for infant growth charts, pregnancy
          timelines, personal milestones, and project or subscription lengths.
          Calendar months differ from fixed-day periods: April has 30 days,
          May has 31, and February has 28 or 29.
        </p>
        <div className="mt-4 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950">
          Tip: completed months here follow Omega&apos;s Age Calculator
          borrow rules—not days ÷ 30.
        </div>
      </section>

      <section id="history-of-the-month" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          History of the month
        </h2>
        <p className="mt-3 text-muted-foreground">
          Early societies tracked time with lunar cycles. Roman calendar reforms
          produced a twelve-month civil year that the Julian calendar later
          standardized with fixed month lengths (and a leap day). Those month
          names and lengths largely continue in the Gregorian calendar used
          today.
        </p>
      </section>

      <section id="julian-months" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The months in the Julian calendar
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm text-muted-foreground">
            <thead>
              <tr className="border-b border-border text-left text-accent">
                <th className="py-2 pr-4 font-semibold">Month</th>
                <th className="py-2 font-semibold">Days</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['January', '31'],
                ['February', '28 or 29'],
                ['March', '31'],
                ['April', '30'],
                ['May', '31'],
                ['June', '30'],
                ['July', '31'],
                ['August', '31'],
                ['September', '30'],
                ['October', '31'],
                ['November', '30'],
                ['December', '31'],
              ].map(([month, days]) => (
                <tr key={month} className="border-b border-border/70">
                  <td className="py-1.5 pr-4">{month}</td>
                  <td className="py-1.5">{days}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          February has 28 days in common years and 29 in leap years (Gregorian:
          divisible by 4, except century years unless divisible by 400).
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate your age in months
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your date of birth.</li>
          <li>Enter the reference date.</li>
          <li>Compute the calendar year and month differences.</li>
          <li>Borrow months when the day-of-month is incomplete.</li>
          <li>Report completed months = years × 12 + remaining months.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: January 15, 2000 → January 15, 2025 → 25 years →{' '}
          <strong className="text-accent">300 completed months</strong>. Dividing
          elapsed days by 30 would not match calendar months.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use age in months calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select date of birth.</li>
          <li>Select current/reference date (or click Today).</li>
          <li>Read the automatic completed-months result.</li>
          <li>Review years, remaining months/days, and day-based extras.</li>
          <li>Share or reload/clear as needed.</li>
        </ol>
      </section>

      <section id="other-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other chronological age calculators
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
              href="/tools/age-in-days-calculator"
              className="text-primary hover:underline"
            >
              Age in Days Calculator
            </Link>
          </li>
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
              href="/tools/age-in-minutes-calculator"
              className="text-primary hover:underline"
            >
              Age in Minutes Calculator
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
              href="/tools/month-calculator"
              className="text-primary hover:underline"
            >
              Month Calculator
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
          <FAQAccordion faqs={[...AGE_IN_MONTHS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
