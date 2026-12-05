import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PPLF_FAQS } from './content';

const formulaCard =
  'mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 font-mono text-sm text-accent';

export function PricePerLinearFootGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section className="scroll-mt-28">
        <p className="text-muted-foreground">
          A price per linear foot calculator divides total material cost by
          length in feet so you can compare pipes, lumber, fencing, cable, trim,
          fabric, and other length-sold products fairly—even when packages differ
          in total length or sticker price.
        </p>
      </section>

      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is price per linear foot?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Price per linear foot is the cost of one foot of material length. It
          assesses cost efficiency by comparing total purchase cost with total
          length—not width, surface area, or volume. Common uses include pipes,
          lumber, fencing, electrical cables, trim, fabric sold by length, and
          construction materials.
        </p>
      </section>

      <section id="how-to-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate price per linear foot
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example from the calculator defaults: material cost $500, length 100
          linear feet.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>Determine material length</strong> in linear feet (convert
            inches, yards, meters, etc. when needed).
          </li>
          <li>
            <strong>Compute total cost</strong> of the material purchase.
          </li>
          <li>
            <strong>Divide</strong> total cost by length in feet.
          </li>
        </ol>
        <div className={formulaCard}>
          PricePerLinearFoot = MaterialCost ÷ MaterialLength
          <br />
          = 500 ÷ 100
          <br />
          = $5.00
        </div>
        <p className="mt-3 text-muted-foreground">
          The price per linear foot is $5.00.
        </p>
      </section>

      <section id="similar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar calculators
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
              href="/tools/cost-per-mile-calculator"
              className="text-primary hover:underline"
            >
              Cost per Mile Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/lighting-calculator"
              className="text-primary hover:underline"
            >
              Lighting Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/electricity-cost-calculator"
              className="text-primary hover:underline"
            >
              Electricity Cost Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="pplf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PPLF_FAQS]} />
        </div>
      </section>
    </article>
  );
}
