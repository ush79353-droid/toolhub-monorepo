import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ATB_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-5 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const card =
  'mt-3 rounded-xl border border-border bg-muted/15 px-4 py-3 text-sm text-accent';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

export function AgeToBirthdayGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <div className={card}>
        <p className="font-medium text-accent">Worked examples</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Age 25y 6m 15d on Dec 7, 2026 → DOB May 22, 2001
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          DOB Jan 15, 2000 on Dec 7, 2026 → 26 years, 10 months, 22 days
        </p>
      </div>

      <h2 id="atb-how-to" className={h2}>
        How to use the age-to-birthday converter
      </h2>
      <p className={p}>
        The calculator works in both directions. Pick a mode, enter the fields
        for that mode, and set the reference date (defaults to today).
      </p>

      <h3 className={h3}>Calculating your birthday according to your age</h3>
      <ul className={ul}>
        <li>Choose Age → Birthday.</li>
        <li>Enter years, months, and days.</li>
        <li>Select the reference date.</li>
        <li>Read the estimated date of birth and supporting totals.</li>
      </ul>

      <h3 className={h3}>Knowing your age from your birthday date</h3>
      <ul className={ul}>
        <li>Choose Birthday → Age.</li>
        <li>Enter your date of birth.</li>
        <li>Select the reference date.</li>
        <li>
          Optionally enable hours and minutes when you know both times.
        </li>
      </ul>

      <p className={p}>
        The reference date is the day on which age is calculated (or from which
        age is subtracted). Example: 20 years before January 31, 2024 uses
        calendar subtraction with month-end clamping.
      </p>

      <h2 id="atb-related" className={h2}>
        Other age and birthday calculators
      </h2>
      <div className={callout}>
        <Link
          href="/tools/birthday-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Birthday Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/date-of-birth-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Date of Birth Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/birth-year-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Birth Year Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/birth-from-death-date-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Birth from Death Date Calculator
        </Link>
      </div>

      <h2 id="atb-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...ATB_FAQS]} />
      </div>
    </article>
  );
}
