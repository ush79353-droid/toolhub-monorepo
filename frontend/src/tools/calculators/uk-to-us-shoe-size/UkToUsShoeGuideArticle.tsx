import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { UKUS_FAQS } from './content';

export function UkToUsShoeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          UK to US Shoe Size Converter
        </h2>
        <p className="mt-3 text-muted-foreground">
          Compare UK shoe sizes with US men’s and women’s sizes—or start from
          foot length, EU, MX/JP, or Korean (mm) Mondopoint-style labels.
          Separate adult and children’s charts keep kids’ numbering from
          colliding with adult scales. International equivalences are
          approximate; brands and lasts vary.
        </p>
      </section>

      <section id="various-shoe-sizing-methods" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Various shoe sizing methods
        </h2>
        <p className="mt-3 text-muted-foreground">
          Shoe sizing conventions differ by region and by men’s versus women’s
          scales. No single arithmetic offset replaces a verified conversion
          chart.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">UK sizing</h3>
        <p className="mt-2 text-muted-foreground">
          UK adult men’s sizes (often shared with AU men) sit on a different
          scale from US men’s numbers for the same foot length. On Omega shoe
          chart v1, UK labels run about half a size below US men for matching
          millimeter lengths.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">US sizing</h3>
        <p className="mt-2 text-muted-foreground">
          US men’s and women’s sizes use separate mappings. Women’s labels on
          this chart run about 1.5 sizes higher than men’s for the same foot
          length. Children’s US kids/youth numbers are a third scale entirely.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          European sizing
        </h3>
        <p className="mt-2 text-muted-foreground">
          EU sizes use continental numbering loosely tied to Mondopoint-style
          foot length. Example on this chart: UK 8.5 ≈ EU 42 ≈ US Men 9.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Japanese / Mexican sizing
        </h3>
        <p className="mt-2 text-muted-foreground">
          MX / JP labels on this converter follow Mondopoint-style centimeters
          (roughly foot length in cm). Example: 27 JP/CM ≈ 270 mm foot length.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Korean sizing
        </h3>
        <p className="mt-2 text-muted-foreground">
          Korean Mondopoint-style retail often labels size by foot length in
          millimeters. This converter maps Korean input to the chart’s foot-mm
          anchor rather than inventing a separate KR retail table.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">Foot length</h3>
        <p className="mt-2 text-muted-foreground">
          Measured heel to longest toe. Unit conversions use 1 inch = 2.54 cm.
          Internally the chart anchors on millimeters.
        </p>
      </section>

      <section id="using-uk-to-us" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using UK to US shoe size converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Adult or Child.</li>
          <li>Enter a known UK, US men, US women, EU, MX/JP, Korean (mm), or foot-length value.</li>
          <li>Watch the other fields update from that single chart source.</li>
          <li>Review foot length and any between-size note.</li>
          <li>Confirm with the brand’s sizing chart before buying.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <strong>Omega chart example:</strong> Adult UK 8.5 ≈ US Men 9 · US
          Women 10.5 · EU 42 · foot length 270 mm. Half sizes are supported where
          the chart lists them.
        </div>
      </section>

      <section id="manual-uk-to-us" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to perform UK to US shoe size on your own
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify adult vs child and men’s vs women’s product lines.</li>
          <li>Find the matching row on a reliable conversion chart.</li>
          <li>Compare foot length in mm or cm when available.</li>
          <li>Check the shoe manufacturer’s own size chart and width options.</li>
          <li>Prefer trying on shoes when possible—charts are approximate.</li>
        </ol>
      </section>

      <section id="more-shoe-sizing-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More shoe sizing tools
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
              href="/tools/eu-to-us-shoe-size-calculator"
              className="text-primary hover:underline"
            >
              EU to US Shoe Size Calculator
            </Link>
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
      </section>

      <section id="uk-us-shoe-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...UKUS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
