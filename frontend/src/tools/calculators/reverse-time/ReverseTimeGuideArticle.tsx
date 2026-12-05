import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RT_FAQS } from './content';

export function ReverseTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Reverse Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Reverse time here means the reciprocal of a frequency: if something
          happens <em>f</em> times per unit time, the average wait between
          events is <strong className="text-accent">T = 1/f</strong> in that
          same unit. This is not “rewinding a clock”—it converts occurrence
          rates into intervals (and shows equivalent units via seconds).
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use reverse time calculator? An example.
        </h2>
        <p className="mt-3 text-muted-foreground">
          Suppose a website receives{' '}
          <strong className="text-accent">45,000 visits every week</strong>.
          Enter <strong className="text-accent">45000</strong> in Time per week
          (/wk). The interval is:
        </p>
        <p className="mt-3 font-mono text-sm text-accent">
          T = 1 / 45000 ≈ 0.000022222 weeks per visit
        </p>
        <p className="mt-3 text-muted-foreground">
          In seconds (1 week = 604,800 s): 0.000022222 × 604,800 ≈{' '}
          <strong className="text-accent">13.44 seconds</strong> between visits
          on average. Expand “Other unit equivalents” to read the same interval
          in minutes, hours, or days. Filling Time per second with{' '}
          <strong className="text-accent">2</strong> instead yields{' '}
          <strong className="text-accent">0.5 seconds per event</strong>—each
          field is independent.
        </p>
        <p className="mt-3 text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/hours-calculator"
            className="text-primary hover:underline"
          >
            Hours Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/hours-and-minutes-calculator"
            className="text-primary hover:underline"
          >
            Hours and Minutes Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/minute-calculator"
            className="text-primary hover:underline"
          >
            Minute Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          .
        </p>
      </section>

      <section id="reverse-time-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...RT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
