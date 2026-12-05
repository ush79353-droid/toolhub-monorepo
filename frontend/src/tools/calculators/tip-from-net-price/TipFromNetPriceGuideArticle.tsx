import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TN_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function TipFromNetPriceGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Net price is the amount before tax. Gross price is the amount after
          tax is added. Many diners and customers prefer to tip on the pre-tax
          (net) amount so tax is not included in the tip base. A percentage tip
          is simply that share of the chosen base. This calculator finds the tip
          from net price—whether you start from net or from a tax-inclusive
          gross bill—and shows the tip amount plus a final total.
        </p>
        <div className={calloutClass}>
          Tipping on net price excludes tax from the tip calculation. Gross
          still includes tax; the tip is added on top for the amount payable.
        </div>
      </section>

      <section id="tn-net-vs-gross" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Net price vs gross price
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong>Net price</strong> is the price before tax is applied.{' '}
          <strong>Gross price</strong> is the final price including tax. When
          tax is 20% and the net price is $50, the gross price is $60. That
          distinction matters for tipping: if you tip 15% of net, you tip on
          $50—not on the $60 that already includes tax.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>
              GrossPrice = NetPrice × (1 + Tax/100)
            </strong>
          </p>
          <p>
            <strong>
              NetPrice = GrossPrice ÷ (1 + Tax/100)
            </strong>
          </p>
          <p>Example: net $50, tax 20% → gross $60.</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          For related tax math, see the{' '}
          <Link
            href="/tools/sales-tax-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            sales tax calculator
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/vat-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            VAT calculator
          </Link>
          .
        </p>
      </section>

      <section id="tn-how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the tip from net price calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Look at the bill and identify the gross price or net price.</li>
          <li>Enter the tax percentage.</li>
          <li>Enter the tip percentage you want to leave.</li>
          <li>
            If you entered gross price, the calculator derives net price from
            gross and tax.
          </li>
          <li>The calculator calculates the tip based on net price.</li>
          <li>Review the tip amount.</li>
          <li>Review the final total (gross + tip).</li>
        </ol>
        <div className={formulaBox}>
          <p>Example: gross $60, tax 20%, tip 15%.</p>
          <p>NetPrice = 60 ÷ 1.20 = 50</p>
          <p>TipAmount = 50 × 0.15 = 7.50</p>
          <p>Total = 60 + 7.50 = 67.50</p>
          <p>
            <strong>Final answer: $67.50</strong>
          </p>
        </div>
      </section>

      <section id="tn-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
