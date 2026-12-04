import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DAYS_TO_YEARS, HMDA_FAQS, YEARS_TO_DAYS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableClass =
  'mt-4 w-full overflow-x-auto text-sm';
const thClass =
  'border-b border-border px-3 py-2 text-left font-semibold text-accent';
const tdClass = 'border-b border-border/60 px-3 py-2 tabular-nums text-muted-foreground';

export function HowManyDaysAliveGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Have you ever wondered how many days you have been alive? This
          calculator finds the exact number of calendar days between your birth
          date and any calculation date you choose—accounting for leap years—so
          you can track birthdays, personal milestones, and life progress.
        </p>
        <div className={calloutClass}>
          If you want your age in months, weeks, or seconds, try our{' '}
          <Link
            href="/tools/age-in-days-calculator"
            className="font-medium text-primary hover:underline"
          >
            Age in Days Calculator
          </Link>
          .
        </div>
      </section>

      <section id="how-to-calculate-days-alive" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do you calculate how many days you&apos;ve been alive?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify your date of birth and the calculation date.</li>
          <li>Locate each date on the Gregorian calendar.</li>
          <li>Find the exclusive day difference between them.</li>
          <li>Include any leap days (February 29) in the span.</li>
          <li>Subtract birth date from calculation date for total days.</li>
          <li>Confirm with this calculator for an exact result.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>Days Alive</strong> = Calculation Date − Birth Date
          </p>
        </div>
        <div className={calloutClass}>
          The calculator reports elapsed days between birth and the selected
          date. It does not add one for the birth date itself (Jan 1 → Jan 2 =
          1 day).
        </div>
        <div className={`${calloutClass} mt-3`}>
          For a full age breakdown, see the{' '}
          <Link
            href="/tools/age-calculator"
            className="font-medium text-primary hover:underline"
          >
            Age Calculator
          </Link>
          .
        </div>
      </section>

      <section id="life-milestones" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Life milestones — How many years is 20,000 days?
        </h2>
        <p className="mt-3 text-muted-foreground">
          These tables use approximate conversions (days ÷ 365.25 and years ×
          365.25). Exact totals between two real dates depend on leap years.
        </p>

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Days to years
        </h3>
        <div className={tableClass}>
          <table className="min-w-[240px] w-full">
            <thead>
              <tr>
                <th className={thClass}>Days</th>
                <th className={thClass}>How many years?</th>
              </tr>
            </thead>
            <tbody>
              {DAYS_TO_YEARS.map((row) => (
                <tr key={row.days}>
                  <td className={tdClass}>
                    {row.days.toLocaleString('en-US')}
                  </td>
                  <td className={tdClass}>{row.years}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Years to days
        </h3>
        <div className={tableClass}>
          <table className="min-w-[240px] w-full">
            <thead>
              <tr>
                <th className={thClass}>Years</th>
                <th className={thClass}>How many days?</th>
              </tr>
            </thead>
            <tbody>
              {YEARS_TO_DAYS.map((row) => (
                <tr key={row.years}>
                  <td className={tdClass}>{row.years}</td>
                  <td className={tdClass}>
                    {row.days.toLocaleString('en-US')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={calloutClass}>
          Keep in mind that the exact number of days may differ depending on
          how many leap years occur between two particular dates.
        </div>
      </section>

      <section id="days-alive-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...HMDA_FAQS]} />
        </div>
      </section>
    </article>
  );
}
