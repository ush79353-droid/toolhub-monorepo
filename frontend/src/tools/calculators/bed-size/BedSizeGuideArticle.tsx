import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BED_SIZE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function BedSizeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Bed Size Calculator – Find Your Ideal Mattress Size
      </h2>
      <p className={p}>
        Estimate a suitable mattress from your height, number of sleepers,
        preferred legroom, and regional size charts. Recommendations use nominal
        retail dimensions—always confirm with the manufacturer before buying.
      </p>

      <h2 id="what" className={h2}>
        What Is a Bed Size Calculator?
      </h2>
      <p className={p}>
        A planning tool that converts sleeper height into a minimum mattress
        length, then matches North American, UK, European, or Australian
        charts—and optionally checks bedroom fit and size comparisons.
      </p>

      <h2 id="choose" className={h2}>
        How to Choose the Right Bed Size
      </h2>
      <p className={p}>
        Start with length for the tallest sleeper, then choose width for one or
        two people, then verify the mattress plus frame will leave usable
        walkways in the room.
      </p>

      <h2 id="guide" className={h2}>
        Bed Size Guide
      </h2>
      <p className={p}>
        Names like King or Double are not global. Prefer width × length in
        centimeters or inches over marketing labels when comparing regions.
      </p>

      <h2 id="frame" className={h2}>
        Mattress Size vs. Bed Frame Size
      </h2>
      <p className={p}>
        Mattress size describes the sleeping surface. Frames, headboards, and
        side rails add outer dimensions. Plan space with mattress size plus frame
        extras.
      </p>

      <h2 id="standard" className={h2}>
        Standard Bed Dimensions
      </h2>
      <p className={p}>
        Charts below are common nominal sizes. Specialty lengths (210–220 cm) and
        Olympic Queen / Emperor sizes exist but are less universal.
      </p>

      <h2 id="na" className={h2}>
        North American Bed Sizes
      </h2>
      <p className={p}>
        Typical US/Canada sizes include Twin 38×75 in, Twin XL 38×80, Full 54×75,
        Queen 60×80, King 76×80, and California King 72×84. Crib sizes are
        excluded from adult recommendations.
      </p>

      <h2 id="uk" className={h2}>
        UK Bed Sizes
      </h2>
      <p className={p}>
        Common UK sizes: Small Single 75×190 cm, Single 90×190, Small Double
        120×190, Double 135×190, King 150×200, Super King 180×200, with Emperor as
        a specialty 200×200 option.
      </p>

      <h2 id="eu" className={h2}>
        European Bed Sizes
      </h2>
      <p className={p}>
        Continental mattresses are often sold by centimeter pairs such as
        90×200, 140×200, 160×200, and 180×200. Country naming differs—use the
        numbers.
      </p>

      <h2 id="au" className={h2}>
        Australian Bed Sizes
      </h2>
      <p className={p}>
        Common Australian nominal sizes include Single, Long Single, King Single,
        Double, Queen, King, and Super King, with lengths near 188 or 203 cm.
      </p>

      <h2 id="single" className={h2}>
        Single Bed Dimensions
      </h2>
      <p className={p}>
        Singles are typically one-sleeper widths (about 75–100 cm depending on
        region). Check length carefully if you are tall.
      </p>

      <h2 id="twin" className={h2}>
        Twin Bed Dimensions
      </h2>
      <p className={p}>
        US Twin ≈ 38×75 in. Fine for many children and shorter adults; taller
        sleepers often need Twin XL or longer.
      </p>

      <h2 id="twin-xl" className={h2}>
        Twin XL Dimensions
      </h2>
      <p className={p}>
        Twin XL keeps Twin width but extends length to about 80 in (~203 cm).
      </p>

      <h2 id="full" className={h2}>
        Full vs. Double Bed
      </h2>
      <p className={p}>
        Full and Double often refer to similar mid-width beds. A US Full is about
        54×75 in; UK Double is 135×190 cm—compare dimensions, not names.
      </p>

      <h2 id="queen" className={h2}>
        Queen Bed Dimensions
      </h2>
      <p className={p}>
        US Queen ≈ 60×80 in (152.4×203.2 cm). A popular couple size with about
        76 cm width per sleeper.
      </p>

      <h2 id="king" className={h2}>
        King Bed Dimensions
      </h2>
      <p className={p}>
        US King ≈ 76×80 in. UK King is 150×200 cm—substantially different.
      </p>

      <h2 id="cal-king" className={h2}>
        California King Dimensions
      </h2>
      <p className={p}>
        About 72×84 in: longer and slightly narrower than a US King—useful when
        length is the binding constraint.
      </p>

      <h2 id="super-king" className={h2}>
        Super King Bed Dimensions
      </h2>
      <p className={p}>
        UK Super King is commonly 180×200 cm; Australian Super King about
        203×203 cm. Confirm local stock.
      </p>

      <h2 id="min-length" className={h2}>
        How to Calculate Minimum Bed Length
      </h2>
      <p className={p}>
        Lmin = H + C. Example: 180 cm height + 15 cm comfort → 195 cm minimum.
        Never recommend a mattress shorter than Lmin.
      </p>

      <h2 id="tall" className={h2}>
        Bed Sizes for Tall People
      </h2>
      <p className={p}>
        Increase C if you dislike feet against the footboard. At higher Lmin
        values, 80-inch US mattresses may fail while California King or long EU
        sizes succeed.
      </p>

      <h2 id="couples" className={h2}>
        Best Bed Sizes for Couples
      </h2>
      <p className={p}>
        Length still follows the taller partner. Width preference then steers
        Double/Queen/King/Super King style options without declaring any size
        universally “correct.”
      </p>

      <h2 id="width-pp" className={h2}>
        Bed Width Per Sleeper
      </h2>
      <p className={p}>
        Wperson = Wmattress / N. Example: US Queen 152.4 cm ÷ 2 = 76.2 cm each.
      </p>

      <h2 id="measure-room" className={h2}>
        How to Measure Your Bedroom
      </h2>
      <p className={p}>
        Measure clear floor length and width, note door swings and radiators,
        then compare against mattress + frame extras and preferred walkways.
      </p>

      <h2 id="frame-measure" className={h2}>
        Bed Frame Measurements
      </h2>
      <p className={p}>
        Add frame extras to each side/end: Wtotal = Wmattress + Wframe extra;
        Ltotal = Lmattress + Lframe extra. Rotate 90° if the layout needs it.
      </p>

      <h2 id="compare" className={h2}>
        Mattress Size Comparison
      </h2>
      <p className={p}>
        Area A = W × L. US Queen ≈ 4800 in²; US King ≈ 6080 in²; difference 1280
        in².
      </p>

      <h2 id="king-queen" className={h2}>
        King vs. Queen Mattress
      </h2>
      <p className={p}>
        Same typical US length (80 in); King adds width. Choose based on
        shared-space preference and room fit—not marketing alone.
      </p>

      <h2 id="queen-full" className={h2}>
        Queen vs. Full Mattress
      </h2>
      <p className={p}>
        Queen is usually wider and longer than Full in US charts (60×80 vs
        54×75), which matters for taller sleepers and couples.
      </p>

      <h2 id="us-uk" className={h2}>
        US vs. UK Bed Sizes
      </h2>
      <p className={p}>
        Shared names hide different dimensions. Convert everything to cm or
        inches before shopping for sheets or frames abroad.
      </p>

      <h2 id="us-eu" className={h2}>
        US vs. European Mattress Sizes
      </h2>
      <p className={p}>
        Europe often uses 200 cm lengths with variable widths. A US Queen
        (~203 cm long) is close in length to many EU kingsize lengths but not
        identical in width naming.
      </p>

      <h2 id="small-room" className={h2}>
        Choosing a Mattress for a Small Room
      </h2>
      <p className={p}>
        Geometric fit is necessary but not sufficient. Preserve door clearance
        and at least one usable walkway; reduce width preference before
        shortening below Lmin.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Bed Sizing Mistakes
      </h2>
      <p className={p}>
        Trusting names across countries, ignoring frame extras, measuring height
        without legroom, and buying from room photos without a tape measure are
        frequent pitfalls.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <p className={p}>
        Explore{' '}
        <Link href="/tools/weighted-blanket-calculator" className="text-primary underline">
          Weighted Blanket Calculator
        </Link>
        ,{' '}
        <Link href="/tools/fabric-calculator" className="text-primary underline">
          Fabric Calculator
        </Link>
        , and{' '}
        <Link href="/tools/tablecloth-size-calculator" className="text-primary underline">
          Tablecloth Size Calculator
        </Link>{' '}
        for related home sizing tasks. Related links on the tool page also pull
        live catalog matches when available.
      </p>

      <h2 id="bed-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...BED_SIZE_FAQS]} />
      </div>
    </article>
  );
}
