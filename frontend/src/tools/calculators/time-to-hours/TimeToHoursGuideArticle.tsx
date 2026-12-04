import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TTH_FAQS } from './content';

export function TimeToHoursGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time to Hours Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Time to Hours Calculator converts clock time—hours, minutes, and
          seconds—into decimal hours. Decimal hours simplify time tracking,
          payroll-style totals, project management reporting, and scientific
          calculations by expressing a duration as a single number.
        </p>
      </section>

      <section id="how-to-convert" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to convert time to hours?
        </h2>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Step 1: Convert minutes into hours
        </h3>
        <p className="mt-2 font-mono text-sm text-accent">Hours = Minutes / 60</p>
        <p className="mt-2 text-muted-foreground">
          Example: 45 / 60 = 0.75 hours.
        </p>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Step 2: Convert seconds into hours
        </h3>
        <p className="mt-2 font-mono text-sm text-accent">
          Hours = Seconds / 3600
        </p>
        <p className="mt-2 text-muted-foreground">
          Example: 30 / 3600 ≈ 0.008333 hours.
        </p>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Step 3: Calculate total decimal hours
        </h3>
        <p className="mt-2 font-mono text-sm text-accent">
          Decimal Hours = H + M/60 + S/3600
        </p>
        <p className="mt-2 text-muted-foreground">
          Example: 2 + 0.75 + 0.008333 = 2.758333 hours (displayed as 2.7583
          hrs).
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this time to hours calculator to perform time to hours
          conversion?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the number of hours.</li>
          <li>Enter the number of minutes (0–59).</li>
          <li>Enter the number of seconds (0–59).</li>
          <li>View the automatically calculated decimal-hour result.</li>
          <li>
            Enable See step-by-step solutions? to expand the conversion
            breakdown.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          The total updates as you type. Use Share Result to copy or share the
          latest conversion.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Here are some other related calculators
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
              href="/tools/hours-to-decimal-calculator"
              className="text-primary hover:underline"
            >
              Hours to Decimal Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/decimal-time-converter"
              className="text-primary hover:underline"
            >
              Decimal Time Converter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/time-adder-calculator"
              className="text-primary hover:underline"
            >
              Time Adder Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TTH_FAQS]} />
        </div>
      </section>
    </article>
  );
}
