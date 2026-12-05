import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HTD_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function HoursToDecimalGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Welcome to the Omega Hours to Decimal Calculator—a straightforward
          tool for converting hours to decimals and decimal hours back into
          clock time. Use it for payroll, work schedules, billing, and time
          tracking, or to understand the conversion process better.
        </p>
      </section>

      <section id="converting-hours-into-decimals" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Converting hours into decimals
        </h2>
        <p className="mt-3 text-muted-foreground">
          Converting clock time into decimal hours, minutes, or seconds is
          straightforward with the formulas below.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Decimal Hours</strong> = h + (m / 60) + (s / 3600)
          </p>
          <p>
            <strong>Decimal Minutes</strong> = (h × 60) + m + (s / 60)
          </p>
          <p>
            <strong>Decimal Seconds</strong> = (h × 3600) + (m × 60) + s
          </p>
          <p className="mt-2 text-xs">
            Where h = hours, m = minutes, s = seconds.
          </p>
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use hours to decimal calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Select Hours to decimal or Decimal to hours.
          </li>
          <li>
            Enter hours, minutes, and seconds—or a decimal hours/minutes/seconds
            value in the reverse mode.
          </li>
          <li>
            Optionally enable step-by-step solutions for the formula breakdown.
          </li>
          <li>Read the converted results in the output fields.</li>
        </ol>
      </section>

      <section id="similar-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar tools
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
              href="/tools/decimal-time-converter"
              className="text-primary hover:underline"
            >
              Decimal Time Converter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/hours-between-two-times-calculator"
              className="text-primary hover:underline"
            >
              Hours Between Two Times Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="hours-to-decimal-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...HTD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
