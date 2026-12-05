import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { USUK_FAQS } from './content';

export function UsToUkShoeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          US to UK Shoe Size Converter
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert US men’s and women’s shoe sizes to UK (and AU men’s) sizes—or
          start from measured foot length. Separate adult and children’s charts
          keep kids’ numbering from colliding with adult scales. International
          equivalences are approximate; brands and lasts vary.
        </p>
      </section>

      <section id="us-uk-standards" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          US and UK Shoe size standards
        </h2>
        <p className="mt-3 text-muted-foreground">
          US men’s labels are generally about half a size higher numerically than
          the matching UK / AU men’s label for the same foot on Omega shoe chart
          v1. US women’s sizes use a different offset again. Children’s sizes use
          a separate kids/youth chart. Treat any single arithmetic offset as a
          simplified convention—not a brand guarantee.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          How to find your shoe size at home
        </h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Place your heel against a wall on a flat surface.</li>
          <li>Mark the tip of the longest toe and measure heel-to-mark.</li>
          <li>Record the length in centimeters or inches (1 in = 2.54 cm).</li>
          <li>Choose Adult or Child and compare with a verified chart.</li>
          <li>Confirm with the manufacturer’s sizing guide before buying.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          Measure both feet and size for the longer foot. Width and sock
          thickness still affect fit.
        </div>
      </section>

      <section id="us-to-uk-conversion" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          US to UK shoe size conversion
        </h2>
        <p className="mt-3 text-muted-foreground">
          Men’s, women’s, and children’s US sizes must use separate mappings.
          Example on this chart: Adult US Men 9 ≈ UK 8.5 ≈ US Women 10.5 ≈ 27 cm
          foot length. AU men’s retail often tracks the UK men’s column here.
        </p>
      </section>

      <section id="using-us-to-uk" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using our US to UK shoe size converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Adult or Child.</li>
          <li>Enter a US men’s, US women’s, or AU men / UK size (Adult).</li>
          <li>Or enter foot length in centimeters or inches.</li>
          <li>Watch the other fields update from that chart source.</li>
          <li>Open “Other shoe sizes” for EU/JP summaries when available.</li>
        </ol>
      </section>

      <section id="other-shoe-size-converters" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other shoe size converters
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/shoe-size-conversion"
              className="text-primary hover:underline"
            >
              Shoe Size Conversion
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
              href="/tools/us-to-eu-shoe-size-converter"
              className="text-primary hover:underline"
            >
              US to EU Shoe Size Converter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/eu-to-us-shoe-size-calculator"
              className="text-primary hover:underline"
            >
              EU to US Shoe Size Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="us-uk-shoe-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...USUK_FAQS]} />
        </div>
      </section>
    </article>
  );
}
