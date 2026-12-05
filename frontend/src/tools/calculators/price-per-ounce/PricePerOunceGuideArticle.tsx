import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PPO_FAQS } from './content';

const formulaCard =
  'mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 font-mono text-sm text-accent';

export function PricePerOunceGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section className="scroll-mt-28">
        <p className="text-muted-foreground">
          A price per ounce calculator divides total product cost by weight in
          ounces so you can compare coffee, groceries, bulk foods, packaged
          goods, and household products fairly—even when package sizes differ.
        </p>
      </section>

      <section id="how-to-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the cost per oz
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert the product weight into ounces, then divide the total cost by
          that weight.
        </p>
        <div className={formulaCard}>
          PricePerOunce = TotalCost ÷ WeightInOunces
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: product cost $50, weight 25 oz.
        </p>
        <div className={formulaCard}>50 ÷ 25 = $2.00 per oz</div>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does cost per ounce calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Confirm Type is Weight.</li>
          <li>Enter Option A weight and select its unit.</li>
          <li>Enter Option A cost and currency.</li>
          <li>Repeat for Option B (same currency to compare).</li>
          <li>
            The calculator converts both weights to ounces and shows price per
            ounce.
          </li>
          <li>
            Which one is cheaper reports savings per ounce and percentage
            difference.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          You do not need to convert pounds, grams, or kilograms manually.
        </p>
      </section>

      <section id="similar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other related tools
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

      <section id="ppo-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PPO_FAQS]} />
        </div>
      </section>
    </article>
  );
}
