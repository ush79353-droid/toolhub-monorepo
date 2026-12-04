import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PPP_FAQS } from './content';

const formulaCard =
  'mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 font-mono text-sm text-accent';

export function PricePerPoundGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section className="scroll-mt-28">
        <p className="text-muted-foreground">
          A price per pound calculator divides total product cost by weight in
          pounds so you can compare groceries, meat, bulk purchases, packaged
          goods, and household products fairly—even when package sizes differ.
        </p>
      </section>

      <section id="how-to-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate price per pound
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert the product weight into pounds, then divide the total cost by
          that weight.
        </p>
        <div className={formulaCard}>
          PricePerPound = TotalCost ÷ WeightInPounds
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: product cost $40, weight 60 lb.
        </p>
        <div className={formulaCard}>40 ÷ 60 ≈ $0.67 per lb</div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use cost per pound calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Confirm Type is Weight.</li>
          <li>
            For a single item, enter weight and cost on Option A (and leave
            Option B blank if you only need one rate).
          </li>
          <li>
            To compare, enter weight and cost for both Option A and Option B
            using the same currency.
          </li>
          <li>
            The calculator converts both weights to pounds and shows price per
            pound.
          </li>
          <li>
            Which one is cheaper reports savings per pound and percentage
            difference.
          </li>
          <li>Switch supported weight units (lb, oz, g, kg, mg) as needed.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          You do not need to convert ounces, grams, or kilograms manually.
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

      <section id="ppp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PPP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
