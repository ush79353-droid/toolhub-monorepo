import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FLAG_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function FlagGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Flag Calculator | USA helps you size an American flag from official
          design proportions: hoist (height) W, fly (length) L, thirteen equal
          stripes, the blue union (canton), and star field measurements. Enter a
          width or length, optionally lock the 10:19 ratio, and review derived
          dimensions with a live SVG preview.
        </p>
      </section>

      <section id="flag-history" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          History of the American Flag — American Flag Layout
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Stars and Stripes grew with the nation. The Continental Congress
          resolved in 1777 that the flag should have thirteen stripes,
          alternating red and white, and a union of thirteen stars on blue. As
          states joined the Union, stars were added to the canton while the
          thirteen stripes were retained to honor the original colonies.
        </p>
        <p className="mt-3 text-muted-foreground">
          By the mid-20th century the flag carried forty-eight stars. Alaska’s
          admission in 1959 and Hawaii’s in 1959 brought the count to fifty. The
          present fifty-star arrangement—nine alternating rows of six and five
          stars—became official on July 4, 1960. The blue field represents the
          union of states; the stars stand for those states; the stripes
          commemorate the thirteen colonies that declared independence.
        </p>
        <div className={calloutClass}>
          Layout today: thirteen horizontal stripes (seven red, six white), a
          blue rectangular canton in the upper hoist, and fifty five-pointed
          white stars in alternating rows of six and five.
        </div>
      </section>

      <section id="flag-measurements" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Measurements of the American Flag — Dimensions Ratio and the Flag
          Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          U.S. flag proportions commonly referenced from Executive Order 10834
          use hoist:fly = 10:19. All other parts scale from the hoist (width W)
          and fly (length L):
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Overall height W (hoist) and length L (fly)</li>
          <li>Thirteen equal stripe heights H = W / 13</li>
          <li>Union height C = 7W / 13</li>
          <li>Union length D = 2L / 5</li>
          <li>
            Star diameter and spacing as coefficients of hoist (EO factors)
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Enable <strong>Show Proportion Coefficient</strong> to compare your
          entered L/W to the official 1.9 ratio and to list EO reference
          factors (stripe, union, and star spacing). Custom W and L are allowed;
          the calculator reports whether they match 10:19 without silently
          overwriting unlocked inputs.
        </p>
      </section>

      <section id="flag-ratio" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          American Flag Dimensions Ratio — Formulas
        </h2>
        <div className={formulaBox}>
          <p>Flag Length L = Flag Height W × 19 / 10</p>
          <p>Stripe Height H = Flag Height W / 13</p>
          <p>Union Height C = Flag Height W × 7 / 13</p>
          <p>Union Length D = Flag Length L × 2 / 5</p>
        </div>
        <div className={calloutClass}>
          Example: W = 10 in → L = 19 in, H ≈ 0.769 in, C ≈ 5.385 in, D = 7.6
          in. Star diameter K ≈ 0.616 in using the EO coefficient 0.0616 × W.
        </div>
        <p className="mt-3 text-muted-foreground">
          Use Lock official 10:19 when you want one side to fill the other.
          Unlock to explore custom aspect ratios while still deriving stripes,
          union, and star field from the entered dimensions.
        </p>
      </section>

      <section id="flag-sizes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Standard American Flag Sizes — American Flag Measurements
        </h2>
        <p className="mt-3 text-muted-foreground">
          Retail and ceremonial flags often ship in convenient sizes such as
          2×3 ft, 3×5 ft, 4×6 ft, or 5×8 ft. These are common commercial
          products, not a single legally mandatory physical size for every use.
          What matters for a traditional look is staying close to the 10:19
          proportion so stripes and the union remain balanced.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Residential porch and indoor display flags</li>
          <li>Outdoor poles and community poles (often larger fly)</li>
          <li>Parade, stadium, and ceremonial display sizes</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Choose a size that fits the pole, clearances, and wind conditions.
          This tool scales manufacturing-style proportions so you can plan
          height, length, stripe thickness, and canton size before ordering or
          sewing.
        </p>
      </section>

      <section id="flag-july4" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Flags and the 4th of July
        </h2>
        <p className="mt-3 text-muted-foreground">
          Independence Day (July 4) commemorates the 1776 Declaration of
          Independence. Displaying the U.S. flag is a common patriotic custom.
          Treat the flag with respect: display it properly, avoid letting it
          touch the ground, and store it clean and dry when not in use. Local
          ordinances and the U.S. Flag Code offer etiquette guidance for
          raising, lowering, illumination at night, and retirement of worn
          flags.
        </p>
        <p className="mt-3 text-muted-foreground">
          This calculator is an educational proportion helper. It does not
          replace Flag Code advice or official manufacturing drawings.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/screen-ratio-calculator"
              className="text-primary hover:underline"
            >
              Screen Ratio Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/169-aspect-ratio-calculator"
              className="text-primary hover:underline"
            >
              16:9 Aspect Ratio Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/picture-frame-calculator"
              className="text-primary hover:underline"
            >
              Picture Frame Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="flag-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...FLAG_FAQS]} />
        </div>
      </section>
    </article>
  );
}
