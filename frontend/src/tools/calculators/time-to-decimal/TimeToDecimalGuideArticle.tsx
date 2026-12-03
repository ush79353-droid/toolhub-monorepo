import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TTD_FAQS } from './content';

export function TimeToDecimalGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time to Decimal Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert hours, minutes, and seconds into decimal hours, decimal
          minutes, and total seconds. The three outputs describe the same
          interval in different units. Related:{' '}
          <Link
            href="/tools/time-calculator"
            className="text-primary hover:underline"
          >
            Time Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/time-duration-calculator"
            className="text-primary hover:underline"
          >
            Time Duration Calculator
          </Link>
          .
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate time in decimals?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Sexagesimal time uses base-60: 60 seconds = 1 minute, 60 minutes = 1
          hour, so 3,600 seconds = 1 hour. Convert by dividing total seconds into
          the target unit.
        </p>
        <div className="mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <p>
            Decimal hours = H + M/60 + S/3600
          </p>
          <p>
            Decimal minutes = (H×60) + M + S/60
          </p>
          <p>
            Decimal seconds = (H×3600) + (M×60) + S
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          H, M, and S are non-negative whole hours, minutes (0–59), and seconds
          (0–59). Internally this calculator uses integer total seconds, then
          divides by 3600 or 60 for the decimal displays.
        </p>
      </section>

      <section id="worked-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Example of converting time to decimal calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Worked example for <strong className="text-accent">02:30:35</strong>:
        </p>
        <div className="mt-4 space-y-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <p>
            <strong>Decimal hours:</strong> 2 + 30/60 + 35/3600 ={' '}
            <strong>2.5097222222…</strong>
          </p>
          <p>
            <strong>Decimal minutes:</strong> (2×60) + 30 + 35/60 ={' '}
            <strong>150.5833333333…</strong>
          </p>
          <p>
            <strong>Decimal seconds:</strong> (2×3600) + (30×60) + 35 ={' '}
            <strong>9035</strong>
          </p>
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this time to decimal calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter hours (hh).</li>
          <li>Enter minutes (mm), 0–59.</li>
          <li>Enter seconds (ss), 0–59.</li>
          <li>Read decimal hours in the Decimal Time card.</li>
          <li>Read decimal minutes.</li>
          <li>Read total decimal seconds.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Results update automatically—no calculate button. Use Reload for the
          sample 02:30:35, or Clear to empty all fields.
        </p>
      </section>

      <section id="decimal-system" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The decimal time system
        </h2>
        <p className="mt-3 text-muted-foreground">
          During the French Revolution, reformers experimented with decimal
          time: a ten-hour day, with hours and minutes divided by tens rather
          than sixties. That historical clock is not what this calculator does.
          Here, “decimal time” means expressing ordinary 24-hour / 60-minute
          durations as decimal numbers of hours, minutes, or seconds—useful for
          spreadsheets, rates, and unit math—while the familiar sexagesimal clock
          remains the everyday standard.
        </p>
      </section>

      <section id="time-to-decimal-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...TTD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
