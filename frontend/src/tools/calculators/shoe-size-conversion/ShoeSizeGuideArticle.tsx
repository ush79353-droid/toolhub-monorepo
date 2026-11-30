import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { formatShoeSize } from './calculation';
import { ADULT_SHOE_CHART } from './chart-data';
import { SHOE_SIZE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function ShoeSizeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Shoe Size Conversion Calculator – US, UK, EU &amp; CM
      </h2>
      <p className={p}>
        Compare men’s, women’s, and children’s shoe sizes across regional
        systems and foot length. Equivalents come from the Omega Mondopoint-style
        chart — brands still vary.
      </p>

      <h2 id="what" className={h2}>
        What Is Shoe Size Conversion?
      </h2>
      <p className={p}>
        Mapping a labeled size in one region to approximate labels elsewhere, or
        to a measured foot length.
      </p>

      <h2 id="how" className={h2}>
        How Does a Shoe Size Converter Work?
      </h2>
      <p className={p}>
        You enter one known size or foot length. The tool looks up the matching
        chart row and shows the other columns — without chaining rounded outputs.
      </p>

      <h2 id="intl" className={h2}>
        How to Convert Shoe Sizes Internationally
      </h2>
      <p className={p}>
        Pick Adult or Child, edit any field, and read the highlighted chart row.
        Then confirm with the manufacturer.
      </p>

      <h2 id="us" className={h2}>
        US Shoe Size Conversion
      </h2>
      <p className={p}>
        US Men and US Women share foot length but use different labels (about
        +1.5 for women on this chart).
      </p>

      <h2 id="uk" className={h2}>
        UK Shoe Size Conversion
      </h2>
      <p className={p}>
        UK adult sizes are typically a half size below US men’s labels here. AU
        men often follow UK.
      </p>

      <h2 id="eu" className={h2}>
        European Shoe Size Conversion
      </h2>
      <p className={p}>
        EU sizes use Paris-point style numbers. Example: EU 42 ≈ US Men 9 on this
        chart.
      </p>

      <h2 id="jp" className={h2}>
        Japanese Shoe Size Conversion
      </h2>
      <p className={p}>
        JP/CM tracks centimeters of foot length (Mondopoint-style), e.g. 27 ≈ 270
        mm.
      </p>

      <h2 id="us-men" className={h2}>
        US Men&apos;s Shoe Size Chart
      </h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-accent">
              <th className="py-2 pr-2">US Men</th>
              <th className="py-2 pr-2">UK</th>
              <th className="py-2 pr-2">EU</th>
              <th className="py-2">JP/CM</th>
            </tr>
          </thead>
          <tbody>
            {ADULT_SHOE_CHART.filter((_, i) => i % 2 === 0).map((row) => (
              <tr key={row.usMen} className="border-b border-border/60">
                <td className="py-1.5 pr-2 tabular-nums">
                  {formatShoeSize(row.usMen)}
                </td>
                <td className="py-1.5 pr-2 tabular-nums">
                  {formatShoeSize(row.uk)}
                </td>
                <td className="py-1.5 pr-2 tabular-nums">
                  {formatShoeSize(row.eu)}
                </td>
                <td className="py-1.5 tabular-nums">
                  {formatShoeSize(row.jpCm)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="us-women" className={h2}>
        US Women&apos;s Shoe Size Chart
      </h2>
      <p className={p}>
        Same foot lengths as the men’s chart with women’s labels (e.g. US Women
        8 ≈ US Men 6.5).
      </p>

      <h2 id="us-child" className={h2}>
        US Children&apos;s Shoe Size Chart
      </h2>
      <p className={p}>
        Infant → toddler → little kid → big kid/youth. Youth numbering can restart
        near 1 with a larger foot — check the band label in results.
      </p>

      <h2 id="uk-chart" className={h2}>
        UK Shoe Size Chart
      </h2>
      <p className={p}>
        Use the UK column in the converter tables for adult or child mappings.
      </p>

      <h2 id="eu-chart" className={h2}>
        EU Shoe Size Chart
      </h2>
      <p className={p}>
        EU values on this chart step with foot length; they are not a guarantee of
        interior length.
      </p>

      <h2 id="men" className={h2}>
        Men&apos;s Shoe Size Conversion
      </h2>
      <p className={p}>
        Start from US Men, UK, EU, JP/CM, or foot length under Adult mode.
      </p>

      <h2 id="women" className={h2}>
        Women&apos;s Shoe Size Conversion
      </h2>
      <p className={p}>
        Enter US Women (or AU women–style labels) to see men’s/UK/EU/JP
        equivalents for the same foot length.
      </p>

      <h2 id="child" className={h2}>
        Children&apos;s Shoe Size Conversion
      </h2>
      <p className={p}>
        Switch to Child mode. Do not apply adult tables to kids’ numbers.
      </p>

      <h2 id="us-uk" className={h2}>
        US to UK Shoe Size Conversion
      </h2>
      <p className={p}>US Men 9 → UK 8.5 on this chart.</p>

      <h2 id="us-eu" className={h2}>
        US to EU Shoe Size Conversion
      </h2>
      <p className={p}>US Men 9 → EU 42 on this chart.</p>

      <h2 id="uk-eu" className={h2}>
        UK to EU Shoe Size Conversion
      </h2>
      <p className={p}>UK 8.5 → EU 42 on this chart.</p>

      <h2 id="eu-us" className={h2}>
        EU to US Shoe Size Conversion
      </h2>
      <p className={p}>EU 42 → US Men 9 / US Women 10.5.</p>

      <h2 id="m-w" className={h2}>
        Men&apos;s to Women&apos;s Shoe Size Conversion
      </h2>
      <p className={p}>
        Roughly US Women ≈ US Men + 1.5 for the same foot on this chart — still
        check width and last.
      </p>

      <h2 id="foot" className={h2}>
        Shoe Size Conversion by Foot Length
      </h2>
      <p className={p}>
        Enter mm, cm, or inches. Foot length ≠ shoe cavity length; allow for
        socks and brand fit.
      </p>

      <h2 id="measure" className={h2}>
        How to Measure Foot Length Correctly
      </h2>
      <p className={p}>
        Heel to wall, mark longest toe, measure both feet, use the longer
        measurement late in the day if feet swell.
      </p>

      <h2 id="cm" className={h2}>
        How to Measure Feet in Centimeters
      </h2>
      <p className={p}>Measure in mm then divide by 10, or use a cm ruler.</p>

      <h2 id="in" className={h2}>
        How to Measure Feet in Inches
      </h2>
      <p className={p}>1 inch = 25.4 mm. Example: 260 mm ≈ 10.24 in.</p>

      <h2 id="choose" className={h2}>
        How to Choose the Correct Shoe Size
      </h2>
      <p className={p}>
        Convert, then open the product’s size chart for length and width; read
        recent fit reviews for that model.
      </p>

      <h2 id="countries" className={h2}>
        How Shoe Sizes Differ Between Countries
      </h2>
      <p className={p}>
        Labels grew from local lasts and retail customs — not one global formula.
      </p>

      <h2 id="exact" className={h2}>
        Why Shoe Size Conversion Is Not Always Exact
      </h2>
      <p className={p}>
        Half-size steps, width grades, and marketing offsets mean charts
        disagree. This tool discloses approximations.
      </p>

      <h2 id="online" className={h2}>
        Shoe Size Conversion for Online Shopping
      </h2>
      <p className={p}>
        Use conversion to shortlist sizes, then the seller’s cm chart and return
        policy.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Shoe Size Conversion Mistakes
      </h2>
      <p className={p}>
        Mixing adult and kids numbers, assuming US = UK, ignoring width, and
        trusting one chart across every brand.
      </p>

      <h2 id="tips" className={h2}>
        Tips for Finding the Best Shoe Fit
      </h2>
      <p className={p}>
        Measure yearly for kids, re-measure after injury or pregnancy, and try
        shoes with the socks you will wear.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc pl-5`}>
        <li>
          <Link
            href="/tools/shoelace-length-calculator"
            className="text-accent underline"
          >
            Shoelace Length Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/ring-size-converter"
            className="text-accent underline"
          >
            Ring Size Converter
          </Link>
        </li>
        <li>
          <Link
            href="/tools/hat-size-calculator"
            className="text-accent underline"
          >
            Hat Size Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/jeans-size-calculator"
            className="text-accent underline"
          >
            Jeans Size Calculator
          </Link>
        </li>
      </ul>

      <h2 id="shoe-size-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SHOE_SIZE_FAQS]} />
      </div>
    </article>
  );
}
