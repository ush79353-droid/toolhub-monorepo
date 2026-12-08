import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TIB_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-5 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

const related = [
  { href: '/tools/time-duration-calculator', label: 'Time Duration Calculator' },
  { href: '/tools/elapsed-time-calculator', label: 'Elapsed Time Calculator' },
  { href: '/tools/clock-duration-calculator', label: 'Clock Duration Calculator' },
  {
    href: '/tools/minutes-between-two-times-calculator',
    label: 'Minutes Between Two Times Calculator',
  },
  {
    href: '/tools/hours-between-two-times-calculator',
    label: 'Hours Between Two Times Calculator',
  },
] as const;

export function TimeInBetweenGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="tib-how" className={h2}>
        How do I use this time in between calculator?
      </h2>
      <p className={p}>
        Time in between refers to the amount of time between two events. For
        example, if you go to school at 6 AM and return home at 1 PM, the time
        between those events is seven hours.
      </p>

      <h3 className={h3}>Elapsed Time Duration Calculator</h3>
      <p className={p}>
        Enter start and end durations in hours, minutes, and seconds. The
        calculator subtracts start from end. Hours may exceed 24 (for example
        36 hours minus 10 hours). Minutes and seconds stay in the 0–59 range.
        This panel does not use AM/PM.
      </p>

      <h3 className={h3}>Clock Time Duration Calculator</h3>
      <p className={p}>
        Enter two clock times using 12-hour (with AM/PM) or 24-hour format. If
        the end time is earlier than the start, the calculator treats the end as
        the next day (overnight span).
      </p>

      <h2 id="tib-similar" className={h2}>
        Other tools similar to time in between calculator
      </h2>
      <ul className={ul}>
        {related.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="font-medium text-sky-700 underline-offset-2 hover:underline"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <h2 id="tib-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TIB_FAQS]} />
      </div>
    </article>
  );
}
