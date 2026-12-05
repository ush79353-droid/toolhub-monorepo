import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AGE_IN_WEEKS_FAQS } from './content';

export function AgeInWeeksGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age in Weeks Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find how many weeks separate your date of birth from a reference date.
          Elapsed calendar days (including leap days) are divided by 7. Weeks
          are useful for newborn tracking and everyday planning without needing
          birth clock time.
        </p>
      </section>

      <section id="age-in-weeks-calculator" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age in weeks calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your date of birth.</li>
          <li>Select the current or reference date.</li>
          <li>Calculate the difference in calendar days.</li>
          <li>Convert elapsed days into weeks (÷ 7).</li>
          <li>Read decimal weeks plus completed weeks and remaining days.</li>
        </ol>
        <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          Example: January 15, 2000 → January 15, 2025 = 9,132 days →{' '}
          <strong>1,304.571429 weeks</strong> (1,304 completed weeks + 4 days).
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate your age in weeks
        </h2>
        <p className="mt-3 text-muted-foreground">
          Formula:{' '}
          <strong className="text-accent">
            Age in Weeks = Total Elapsed Days ÷ 7
          </strong>
          .
        </p>
        <p className="mt-3 text-muted-foreground">
          Example: 365 days ÷ 7 ≈ 52.142857 weeks. Completed weeks =
          floor(365÷7) = 52; remaining days = 1.
        </p>
        <div className="mt-4 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950">
          Decimal weeks measure fractional week age. Completed weeks count only
          whole 7-day blocks since the birth date under this date-only model.
        </div>
      </section>

      <section id="baby-age-in-weeks" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate your baby&apos;s age in weeks
        </h2>
        <p className="mt-3 text-muted-foreground">
          Parents often track newborn age in weeks. Enter the baby&apos;s date
          of birth and today (or another as-of date), then divide elapsed days
          by 7. Accurate birth dates keep completed weeks and remaining days
          correct.
        </p>
        <p className="mt-3 text-muted-foreground">
          Approximate months ≈ weeks ÷ 4.345. Label that conversion as
          approximate—calendar months vary in length.
        </p>
        <h3 className="mt-5 text-lg font-semibold text-accent">
          Pregnancy weeks (educational)
        </h3>
        <p className="mt-2 text-muted-foreground">
          Pregnancy is commonly dated in weeks from the first day of the last
          menstrual period, not from conception. Approximate month milestones
          (not clinical guidance):
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>4 weeks ≈ 1 month</li>
          <li>8 weeks ≈ 2 months</li>
          <li>12 weeks ≈ 3 months</li>
          <li>16 weeks ≈ 4 months</li>
          <li>20 weeks ≈ 5 months</li>
          <li>24 weeks ≈ 6 months</li>
          <li>28 weeks ≈ 7 months</li>
          <li>32 weeks ≈ 8 months</li>
          <li>36 weeks ≈ 9 months</li>
          <li>40 weeks ≈ full-term reference</li>
        </ul>
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          Month conversions are approximate. Pregnancy dating should follow
          clinical guidance—this page is educational only and does not provide
          a medical pregnancy calculator.
        </p>
      </section>

      <section id="other-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Your age in other calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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
              href="/tools/age-in-months-calculator"
              className="text-primary hover:underline"
            >
              Age in Months Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-in-seconds-calculator"
              className="text-primary hover:underline"
            >
              Age in Seconds Calculator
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
          <FAQAccordion faqs={[...AGE_IN_WEEKS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
