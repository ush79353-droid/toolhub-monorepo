import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PPR_FAQS } from './content';

const formulaCard =
  'mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 font-mono text-sm text-accent';

export function PricePerRoundGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section className="scroll-mt-28">
        <p className="text-muted-foreground">
          A price per round calculator divides total purchase cost by the number
          of rounds so you can compare round-based products, packaged
          consumables, games, arcade credit packs, and other purchases with a
          clear round count—even when package sizes differ.
        </p>
      </section>

      <section id="cost-per-round" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Cost per round calculation
        </h2>
        <p className="mt-3 text-muted-foreground">
          Divide the total cost by the number of rounds. The result is the cost
          associated with one round.
        </p>
        <div className={formulaCard}>
          Price per round = Total cost / Number of rounds
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: total cost $100, number of rounds 500.
        </p>
        <div className={formulaCard}>100 ÷ 500 = $0.20 per round</div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the price per round calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the number of rounds for Option A.</li>
          <li>Enter the total cost and select a currency.</li>
          <li>The calculator shows price per round automatically.</li>
          <li>
            To compare, fill Option B with another quantity and purchase price
            (same currency).
          </li>
          <li>
            Review Which one is cheaper for savings per round and percentage
            difference.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: 50 rounds for $100 ($2/round) vs 100 rounds for $150
          ($1.50/round)—Option B saves $0.50 per round.
        </p>
      </section>

      <section id="similar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/unit-price-calculator"
              className="text-primary hover:underline"
            >
              Unit Price Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-ounce-calculator"
              className="text-primary hover:underline"
            >
              Price per Ounce Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-pound-calculator"
              className="text-primary hover:underline"
            >
              Price per Pound Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-acre-calculator"
              className="text-primary hover:underline"
            >
              Price per Acre Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-linear-foot-calculator"
              className="text-primary hover:underline"
            >
              Price Per Linear Foot Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/cost-per-mile-calculator"
              className="text-primary hover:underline"
            >
              Cost per Mile Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/cost-per-minute-calculator"
              className="text-primary hover:underline"
            >
              Cost per Minute Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="ppr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PPR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
