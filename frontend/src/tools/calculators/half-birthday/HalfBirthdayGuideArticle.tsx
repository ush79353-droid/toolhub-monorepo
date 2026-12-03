import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HB_FAQS } from './content';

export function HalfBirthdayGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is a Half Birthday?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A half birthday is the date about six calendar months after your
          birthday. Families use it for extra celebrations—especially when a
          birthday falls during school breaks—or as a mid-year personal
          milestone. It is not a legal age change and is not defined as a fixed
          182-day offset.
        </p>
      </section>

      <section id="how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Your Half Birthday
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Start with your date of birth.</li>
          <li>Add six calendar months to the month and day.</li>
          <li>If the target month is shorter, use its last valid day.</li>
          <li>Find the next upcoming occurrence of that date from today.</li>
        </ol>
        <aside className="mt-4 rounded-xl border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
          <p className="font-semibold text-accent">Examples</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>March 15 → September 15</li>
            <li>October 15 → April 15</li>
            <li>January 31 → July 31</li>
            <li>August 31 → February 28 (or February 29 in a leap year)</li>
          </ul>
        </aside>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use This Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your date of birth.</li>
          <li>We validate that the date is real and not in the future.</li>
          <li>Your next half birthday appears automatically.</li>
          <li>Your next birthday is shown alongside it.</li>
          <li>Share the results or clear the form to start over.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          For exact age and countdowns, try the{' '}
          <Link
            href="/tools/birthday-calculator"
            className="text-primary hover:underline"
          >
            Birthday Calculator
          </Link>
          . To count days between dates, use the{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          .
        </p>
      </section>

      <section id="considerations" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Important Date Calculation Considerations
        </h2>
        <p className="mt-3 text-muted-foreground">
          Calendar months have different lengths. February has 28 or 29 days.
          Leap years affect end-of-February half birthdays for August 31
          births. We preserve local calendar dates (no UTC midnight shift) and
          clamp overflow instead of letting month arithmetic roll into the next
          month.
        </p>
      </section>

      <section id="hb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...HB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
