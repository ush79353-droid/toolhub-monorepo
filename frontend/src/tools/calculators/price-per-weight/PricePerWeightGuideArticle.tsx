import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PPW_FAQS } from './content';

const formulaCard =
  'mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 font-mono text-sm text-accent';

export function PricePerWeightGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section className="scroll-mt-28">
        <p className="text-muted-foreground">
          The Price per Weight Calculator helps you determine product cost by
          weight—price per gram, kilogram, pound, or ounce—so you can compare
          groceries, gold, ingredients, and raw materials more fairly than by
          package price alone.
        </p>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Price per weight formula
        </h2>
        <div className={formulaCard}>
          PricePerWeight = TotalCost ÷ Weight
        </div>
        <p className="mt-3 text-muted-foreground">
          Example — gold: total cost $400, weight 10 grams.
        </p>
        <div className={formulaCard}>400 ÷ 10 = $40 per gram</div>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How price per weight calculator works
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Weight as the calculation type (default).</li>
          <li>Enter Option A weight and select its unit.</li>
          <li>Enter Option A total cost and currency.</li>
          <li>Repeat for Option B (same currency).</li>
          <li>
            Review both prices per weight; the calculator converts units to
            grams for a fair comparison.
          </li>
          <li>
            Check Which one is cheaper for savings per gram and percentage
            difference.
          </li>
        </ol>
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
              href="/tools/price-per-unit-calculator"
              className="text-primary hover:underline"
            >
              Price Per Unit Calculator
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
              href="/tools/price-per-round-calculator"
              className="text-primary hover:underline"
            >
              Price per Round Calculator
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

      <section id="ppw-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PPW_FAQS]} />
        </div>
      </section>
    </article>
  );
}
