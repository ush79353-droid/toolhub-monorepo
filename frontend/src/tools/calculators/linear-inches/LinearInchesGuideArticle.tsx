import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LI_FAQS } from './content';

export function LinearInchesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Linear Inches Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Linear inches combine the length, width, and height of an object—most
          often luggage—into one total. Airlines and travelers use the measure
          to compare bag size against published dimensional limits.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate linear inches
        </h2>
        <p className="mt-3 font-mono text-sm text-accent">LI = L + W + H</p>
        <p className="mt-3 text-muted-foreground">
          Convert every side to inches first, then add. Example suitcase:
          30 × 20 × 12 inches → 30 + 20 + 12 ={' '}
          <strong className="text-accent">62 linear inches</strong>.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the linear inches calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure the exterior length and enter it with its unit.</li>
          <li>Enter width and height the same way.</li>
          <li>Change units if needed—the physical size is preserved.</li>
          <li>Read the automatic linear-inches total (and cm equivalent).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          For airline checks, include wheels, handles, and other protrusions
          when that is how your carrier measures bags.
        </p>
      </section>

      <section id="sixty-two" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What does the 62 linear inches limit for luggage mean?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A “62 linear inch” bag typically means the three outer dimensions sum
          to 62 inches (for example 30 + 20 + 12). It does not mean any one side
          is 62 inches long.
        </p>
        <div className="mt-4 rounded-xl border border-border bg-muted/20 px-4 py-3 text-sm text-muted-foreground">
          <strong className="text-accent">Not universal:</strong> baggage limits
          depend on airline, fare, cabin, route, and whether the bag is checked
          or carry-on. Always verify the current policy for your ticket.
        </div>
      </section>

      <section id="airlines" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the purpose of linear inches in airlines?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Linear inches give carriers a simple way to compare suitcase size
          across shapes. Passengers use the same sum to estimate whether a bag
          may fit a published size allowance before arriving at the counter.
        </p>
        <p className="mt-3 text-muted-foreground">
          Related tools:{' '}
          <Link
            href="/tools/headphone-power-calculator"
            className="text-primary underline-offset-2 hover:underline"
          >
            Headphone Power
          </Link>
          ,{' '}
          <Link
            href="/tools/hours-calculator"
            className="text-primary underline-offset-2 hover:underline"
          >
            Hours Calculator
          </Link>
          .
        </p>
      </section>

      <section id="li-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...LI_FAQS]} />
        </div>
      </section>
    </article>
  );
}
