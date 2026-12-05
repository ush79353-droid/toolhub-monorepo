import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ES_FAQS } from './content';

export function EverySecondGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-happens" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Happens Every Second Around the World?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Population, digital traffic, economic output, and physical motion can
          all be expressed as rates. This calculator turns published period
          totals into synchronized per-second projections so you can feel the
          scale of global change while you watch the page.
        </p>
      </section>

      <section id="how-per-second" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Do Per-Second Statistics Work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A true per-second measurement comes from instruments sampling each
          second. Most “every second” charts instead divide an annual or daily
          total by the seconds in that period. Session flows multiply that rate
          by elapsed time since open. Stocks add growth to a baseline. None of
          these are live APIs unless explicitly connected.
        </p>
      </section>

      <section id="population" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Is Population Growth Calculated Every Second?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Approximate global births and deaths for a reference year, convert
          each to a per-second rate, and take the difference as net growth. For
          related calendar tools see the{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/date-to-date-calculator"
            className="text-primary hover:underline"
          >
            Date To Date Calculator
          </Link>
          .
        </p>
      </section>

      <section id="internet" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Much Happens on the Internet Every Second?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Searches, email, and social activity are estimated from industry and
          ITU-style reports. Methods differ (unique users vs messages vs bytes),
          so treat figures as educational order-of-magnitude models with dated
          references.
        </p>
      </section>

      <section id="economy" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Does the Global Economy Change Every Second?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Dividing nominal world GDP by seconds in a mean year yields an
          approximate dollars-per-second flow. That is not the same as bank
          transfers or FX turnover, which measure different concepts and appear
          under Money.
        </p>
      </section>

      <section id="earth" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Happens to Earth Every Second?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Orbital and rotational speeds are physical constants (within normal
          scientific precision). Multiplying speed by elapsed time estimates
          distance traveled during your session. Light-travel distance uses the
          defined speed of light.
        </p>
      </section>

      <section id="accuracy" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Accurate Are Every-Second Statistics?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Accuracy depends on the reference year, sampling, revisions, and
          simplifying assumptions (smooth rates, mean year length). Hover the
          info marker on each row for source, methodology, and confidence.
          Recalculation always uses the original baseline plus elapsed seconds
          to avoid drift from rounded increments.
        </p>
      </section>

      <section id="es-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ES_FAQS]} />
        </div>
      </section>
    </article>
  );
}
