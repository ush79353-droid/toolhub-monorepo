import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PPA_FAQS } from './content';

const formulaCard =
  'mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 font-mono text-sm text-accent';

export function PricePerAcreGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section className="scroll-mt-28">
        <p className="text-muted-foreground">
          A price per acre calculator divides total land cost by land area
          expressed in acres so you can compare properties fairly. Two parcels
          with different sizes and purchase prices can be ranked by unit cost
          instead of sticker price alone—useful when shopping for farms, lots,
          or investment land.
        </p>
      </section>

      <section id="calculating" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculating price per acre of land
        </h2>
        <p className="mt-3 text-muted-foreground">
          Price per acre (PPA) is the total purchase cost divided by the total
          land area in acres. If the listing uses square feet, square meters,
          hectares, or square yards, convert to acres first.
        </p>
        <div className={formulaCard}>
          PPA = Total Land Cost ÷ Total Land Area (acres)
        </div>
      </section>

      <section id="example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Example cost per acre calculation
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong>Option A:</strong> 26 acres for $309,900.
        </p>
        <div className={formulaCard}>
          PPA = 309900 ÷ 26 = $11,919.23 per acre
        </div>
        <p className="mt-4 text-muted-foreground">
          <strong>Option B:</strong> 18 acres for $247,500.
        </p>
        <div className={formulaCard}>
          PPA = 247500 ÷ 18 = $13,750 per acre
        </div>
        <p className="mt-4 text-muted-foreground">
          Although Option A has a higher total purchase price, its price per acre
          is lower—so Option A is cheaper per acre (savings ≈ $1,830.77 / acre).
        </p>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this price per acre calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the land area for Option A and select its unit.</li>
          <li>Enter the total cost for Option A and choose a currency.</li>
          <li>Repeat for Option B (same currency for comparison).</li>
          <li>Read each option’s price per acre.</li>
          <li>
            Review Which one is cheaper for savings per acre and percentage
            difference.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Results update automatically whenever you change inputs.
        </p>
      </section>

      <section id="similar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Similar tools</h2>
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

      <section id="ppa-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PPA_FAQS]} />
        </div>
      </section>
    </article>
  );
}
