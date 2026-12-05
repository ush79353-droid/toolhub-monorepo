import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EUUS_FAQS } from './content';

export function EuToUsShoeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          EU to US Shoe Size Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert European (EU) shoe sizes to US men’s and women’s sizes—or start
          from a US size or measured foot length. Separate adult and children’s
          charts keep kids’ numbering from colliding with adult scales.
          International equivalences are approximate; brands and lasts vary.
        </p>
      </section>

      <section id="us-vs-eu-sizes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How shoe sizes in the US differ from those in the EU?
        </h2>
        <p className="mt-3 text-muted-foreground">
          EU sizes follow a continental numbering system tied loosely to
          Mondopoint-style foot length, while US sizes use separate men’s and
          women’s scales. The same foot can therefore carry different numbers in
          each system. Children’s footwear adds yet another numbering band.
          Conversion charts are retail approximations—not guarantees of fit.
        </p>
      </section>

      <section id="calculate-shoe-size" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate your shoe size
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Place your foot on a flat surface with the heel against a wall.</li>
          <li>Stand naturally with weight evenly distributed.</li>
          <li>Mark the tip of the longest toe.</li>
          <li>Measure heel-to-mark in millimeters or centimeters.</li>
          <li>Enter the measurement and choose Adult or Child.</li>
          <li>Read the estimated EU and US sizes from the chart.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Measure both feet and size for the longer foot.
        </p>
      </section>

      <section id="convert-eu-to-us" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to convert EU shoe size to US
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your European shoe size.</li>
          <li>Choose Adult or Child.</li>
          <li>Read US men’s and/or women’s equivalents when Adult is selected.</li>
          <li>Check the corresponding foot-length estimate.</li>
          <li>Compare with the brand’s own size chart before buying.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <strong>Omega chart example:</strong> Adult EU 42 ≈ US Men 9 · US Women
          10.5 · foot length 270 mm. Half sizes (for example EU 40.5) are supported
          where the chart lists them.
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our EU to US shoe size calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Adult or Child.</li>
          <li>Enter an EU size, US men’s size, or US women’s size (Adult).</li>
          <li>Or enter foot length and choose mm, cm, or inches.</li>
          <li>Watch the other fields update from the chart source you edited.</li>
          <li>Open “Other shoe sizes” for UK/JP and foot-length summaries.</li>
        </ol>
      </section>

      <section id="similar-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Similar Calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/shoe-size-conversion"
              className="text-primary hover:underline"
            >
              Shoe Size Conversion
            </Link>{' '}
            — full regional chart (US/UK/EU/JP + foot length)
          </li>
          <li>
            <Link
              href="/tools/sock-size-calculator"
              className="text-primary hover:underline"
            >
              Sock Size Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/cm-to-ring-size-converter"
              className="text-primary hover:underline"
            >
              CM to Ring Size Converter
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Dedicated US→EU / UK→US routes are not separate catalog tools yet; use
          Shoe Size Conversion or this calculator’s bidirectional fields.
        </p>
      </section>

      <section id="eu-us-shoe-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...EUUS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
