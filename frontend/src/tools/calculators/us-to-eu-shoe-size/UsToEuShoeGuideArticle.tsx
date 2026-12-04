import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { USEU_FAQS } from './content';

export function UsToEuShoeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          US to EU Shoe Size Converter
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert US men’s and women’s shoe sizes to European (EU) sizes—or start
          from measured foot length. Separate adult and children’s charts keep
          kids’ numbering from colliding with adult scales. International
          equivalences are approximate; brands and lasts vary.
        </p>
      </section>

      <section id="shoe-sizes-explained" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Shoe sizes explained
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          United States
        </h3>
        <p className="mt-2 text-muted-foreground">
          US men’s and women’s footwear use different size numbers for the same
          foot length. On Omega shoe chart v1, women’s labels run about 1.5 sizes
          higher than men’s for matching millimeter lengths. Children’s US
          kids/youth sizes are a separate scale.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">Europe</h3>
        <p className="mt-2 text-muted-foreground">
          EU sizes use continental numbering loosely tied to Mondopoint-style
          foot length. Example on this chart: US Men 9 ≈ EU 42 ≈ 270 mm (27 cm)
          foot length. Do not treat a single arithmetic offset as exact for every
          brand.
        </p>
      </section>

      <section id="convert-us-to-eu" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to convert US shoe size to EU
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Decide whether the US size is men’s or women’s (or children’s).</li>
          <li>Find the matching row on a verified conversion chart.</li>
          <li>Read the EU equivalent and optional foot-length estimate.</li>
          <li>Confirm against the footwear manufacturer’s sizing chart.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <strong>Omega chart example:</strong> Adult US Men 9 ≈ EU 42 · US Women
          10.5 · foot length 27 cm / ≈ 10.63 in. Half sizes are supported where
          the chart lists them.
        </div>
      </section>

      <section id="using-us-to-eu" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using US to EU shoe size converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Adult or Child.</li>
          <li>Enter a US men’s, US women’s, or EU size (Adult).</li>
          <li>Or enter foot length in centimeters or inches.</li>
          <li>Watch the other fields update from that chart source.</li>
          <li>Open “Other shoe sizes” for UK/JP summaries when available.</li>
        </ol>
      </section>

      <section id="more-shoe-size-converters" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More shoe size converters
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
              href="/tools/uk-to-us-shoe-size-converter"
              className="text-primary hover:underline"
            >
              UK to US Shoe Size Converter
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
        </ul>
      </section>

      <section id="us-eu-shoe-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...USEU_FAQS]} />
        </div>
      </section>
    </article>
  );
}
