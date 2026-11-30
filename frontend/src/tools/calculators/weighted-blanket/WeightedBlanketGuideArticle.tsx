import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  BODY_WEIGHT_EXAMPLES,
  PERCENT_GUIDANCE_CHART,
  WEIGHTED_BLANKET_COMMERCIAL_CHART,
} from './chart-data';
import { WEIGHTED_BLANKET_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function WeightedBlanketGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Weighted Blanket Calculator – Find Your Ideal Blanket Weight
      </h2>
      <p className={p}>
        Estimate a starting weighted blanket weight from body weight and a
        preference percentage (often around 10%). Compare common retail sizes in
        kg and lb. This is a shopping aid — not medical advice.
      </p>

      <h2 id="what" className={h2}>
        What Is a Weighted Blanket?
      </h2>
      <p className={p}>
        A blanket filled with evenly distributed weight (beads or pellets) that
        feels heavier than a typical comforter. Construction and fill quality
        vary widely by brand.
      </p>

      <h2 id="how-work" className={h2}>
        How Does a Weighted Blanket Work?
      </h2>
      <p className={p}>
        Extra mass increases downward pressure on the body. People describe the
        sensation differently; there is no single “correct” feel for everyone.
      </p>

      <h2 id="what-calc" className={h2}>
        What Is a Weighted Blanket Calculator?
      </h2>
      <p className={p}>
        A tool that multiplies body weight (or combined couple weight) by a
        chosen percentage and maps the result to nearby commercial sizes.
      </p>

      <h2 id="how-heavy" className={h2}>
        How Heavy Should a Weighted Blanket Be?
      </h2>
      <p className={p}>
        Start with a percentage you can remove independently, then adjust for
        comfort. Heavier is not automatically better.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Weighted Blanket Weight
      </h2>
      <p className={p}>
        W_blanket = W_body × (P/100). Example: 70 kg × 10% = 7 kg. Couples may
        use W1 + W2, then apply P — remembering that shared use is only a rough
        convention.
      </p>

      <h2 id="ten-pct" className={h2}>
        Understanding the 10% Body Weight Guideline
      </h2>
      <p className={p}>
        Ten percent is a common retail rule of thumb. This calculator also
        offers 7% (light) and 12% (heavier) presets plus a limited custom range.
      </p>

      <h2 id="proven" className={h2}>
        Is the 10% Rule Scientifically Proven?
      </h2>
      <p className={p}>
        No universal medical standard fixes 10% as safe or optimal for every
        person. Treat it as a shopping starting point only.
      </p>

      <h2 id="single" className={h2}>
        Single-Person Weighted Blankets
      </h2>
      <p className={p}>
        Size and weight to one sleeper. Match bed coverage separately from the
        weight estimate.
      </p>

      <h2 id="couple" className={h2}>
        Weighted Blankets for Couples
      </h2>
      <p className={p}>
        A combined estimate can look neat on paper while feeling uneven in bed.
        Compare each person’s individual percentage estimate as well.
      </p>

      <h2 id="share" className={h2}>
        Should Couples Share a Weighted Blanket?
      </h2>
      <p className={p}>
        Share only if both people are comfortable and can free themselves. Large
        weight differences often favor separate blankets.
      </p>

      <h2 id="limits" className={h2}>
        Benefits and Limitations of Weighted Blankets
      </h2>
      <p className={p}>
        Some users like the feel; others find them hot or restrictive. Limits
        include heat, mobility, and the need for independent removal.
      </p>

      <h2 id="sleep" className={h2}>
        Weighted Blankets and Sleep
      </h2>
      <p className={p}>
        Sleep responses are personal. This calculator does not diagnose sleep
        disorders or promise better sleep.
      </p>

      <h2 id="anxiety" className={h2}>
        Weighted Blankets and Anxiety: What Research Says
      </h2>
      <p className={p}>
        Research findings are mixed and context-dependent. Do not use a blanket
        as a substitute for professional mental-health care.
      </p>

      <h2 id="chart" className={h2}>
        Weighted Blanket Weight Chart
      </h2>
      <p className={p}>Illustrative 10% examples:</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
        {BODY_WEIGHT_EXAMPLES.map((e) => (
          <li key={e.bodyKg}>
            {e.bodyKg} kg → {e.at10Kg.toFixed(1)} kg (≈ {e.at10Lb})
          </li>
        ))}
      </ul>

      <h2 id="commercial" className={h2}>
        Standard Commercial Blanket Weights
      </h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[280px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 pr-3">Pounds</th>
              <th className="py-2">Kilograms</th>
            </tr>
          </thead>
          <tbody>
            {WEIGHTED_BLANKET_COMMERCIAL_CHART.map((row) => (
              <tr key={row.weightLb} className="border-b border-border/60">
                <td className="py-2 pr-3">{row.weightLb} lb</td>
                <td className="py-2 tabular-nums">
                  {row.weightKg.toFixed(2)} kg
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {PERCENT_GUIDANCE_CHART.map((g) => (
          <li key={g.label}>
            {g.label} ({g.percent}%) — {g.note}
          </li>
        ))}
      </ul>

      <h2 id="size-vs" className={h2}>
        Weighted Blanket Size vs. Weight
      </h2>
      <p className={p}>
        Twin/queen dimensions describe coverage; pounds/kilograms describe mass.
        Choose both deliberately.
      </p>

      <h2 id="choose" className={h2}>
        How to Choose a Weighted Blanket
      </h2>
      <p className={p}>
        Estimate weight, pick a nearby retail size (prefer lighter on a tie),
        check breathability, and confirm you can remove it alone.
      </p>

      <h2 id="safe-use" className={h2}>
        How to Use a Weighted Blanket Safely
      </h2>
      <p className={p}>
        Keep the face clear, avoid trapping limbs, supervise vulnerable users
        only with professional guidance, and stop if uncomfortable.
      </p>

      <h2 id="avoid" className={h2}>
        Who Should Avoid Weighted Blankets?
      </h2>
      <p className={p}>
        Anyone who cannot remove the blanket independently, or who has relevant
        breathing, circulation, or mobility concerns, should seek clinical advice
        before use — or avoid them.
      </p>

      <h2 id="children" className={h2}>
        Weighted Blanket Safety for Children
      </h2>
      <p className={p}>
        Never use on infants. For older children, follow clinician guidance —
        this adult estimator does not replace pediatric advice.
      </p>

      <h2 id="materials" className={h2}>
        Weighted Blanket Materials and Fillings
      </h2>
      <p className={p}>
        Outer fabrics range from cotton to cooling knits; fills include glass
        beads and plastic pellets. Read care labels.
      </p>

      <h2 id="beads" className={h2}>
        Glass Beads vs. Plastic Pellets
      </h2>
      <p className={p}>
        Glass beads are denser for many designs; pellets are widely used too.
        Quality of baffle construction often matters more than fill marketing.
      </p>

      <h2 id="temp" className={h2}>
        Breathability and Temperature
      </h2>
      <p className={p}>
        Weighted layers can retain heat. Hot sleepers may prefer lighter
        percentages and more breathable covers.
      </p>

      <h2 id="wash" className={h2}>
        How to Wash a Weighted Blanket
      </h2>
      <p className={p}>
        Follow manufacturer instructions. Heavy mass can stress machines —
        some products require commercial washers or spot cleaning.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Weighted Blanket Mistakes
      </h2>
      <p className={p}>
        Buying the heaviest option, covering the face, ignoring removability,
        using on infants, and treating percentage rules as medical orders.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm sm:text-base">
        <li>
          <Link href="/tools/belt-size-calculator" className="text-primary">
            Belt Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/jacket-size-calculator" className="text-primary">
            Jacket Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/hat-size-calculator" className="text-primary">
            Hat Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/dress-size-calculator" className="text-primary">
            Dress Size Calculator
          </Link>
        </li>
      </ul>

      <h2 id="wb-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...WEIGHTED_BLANKET_FAQS]} />
      </div>
    </article>
  );
}
