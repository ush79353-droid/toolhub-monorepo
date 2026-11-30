import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CLAY_SHRINKAGE_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function ClayShrinkageGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is Clay Shrinkage?
      </h2>
      <p className={p}>
        Clay shrinkage is the reduction in size as a ceramic piece loses water
        during drying and densifies during firing. Potters plan wet dimensions
        larger than the finished size so the piece lands on target after those
        changes.
      </p>

      <h2 id="why" className={h2}>
        Why Does Clay Shrink?
      </h2>
      <p className={p}>
        Plastic clay contains water between particles. As that water evaporates,
        particles pack closer. In the kiln, sintering and glass formation further
        reduce pore space, shrinking the body again.
      </p>

      <h2 id="drying" className={h2}>
        Clay Shrinkage During Drying
      </h2>
      <p className={p}>
        Drying shrinkage happens mainly while free and plastic water leave the
        clay. Uneven drying creates stress; thick walls and thin rims shrink at
        different rates. Measure drying shrinkage from wet to bone-dry marks.
      </p>

      <h2 id="firing" className={h2}>
        Clay Shrinkage During Firing
      </h2>
      <p className={p}>
        Firing shrinkage is usually reported relative to the dried length. Peak
        temperature, soak, and body composition control how much densification
        occurs. Do not add drying and firing percentages—combine remaining
        factors multiplicatively.
      </p>

      <h2 id="linear" className={h2}>
        What Is Linear Shrinkage?
      </h2>
      <p className={p}>
        Linear shrinkage is the percent change along one edge: S = ((L₀ − Lf) /
        L₀) × 100. It is the percentage most clay data sheets quote for sizing
        pottery.
      </p>

      <h2 id="volumetric" className={h2}>
        What Is Volumetric Shrinkage?
      </h2>
      <p className={p}>
        Volumetric shrinkage estimates volume loss. If shrinkage is isotropic with
        linear rate S, Sv ≈ [1 − (1 − S/100)³] × 100. A 10% linear rate yields
        about 27.1% volume reduction—not 10%.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Clay Shrinkage
      </h2>
      <p className={p}>
        Either measure marks on a test piece to find S, or apply a known S to
        convert wet sizes to fired sizes (or the reverse). Always use one
        consistent unit system before multiplying dimensions for volume.
      </p>

      <h2 id="formula" className={h2}>
        Clay Shrinkage Formula
      </h2>
      <ul className={ul}>
        <li>S = ((L₀ − Lf) / L₀) × 100</li>
        <li>Lf = L₀ × (1 − S/100)</li>
        <li>L₀ = Lf / (1 − S/100)</li>
        <li>
          Combined stages: S_total = [1 − (1 − Sd/100)(1 − Sf/100)] × 100
        </li>
      </ul>

      <h2 id="final-dims" className={h2}>
        How to Calculate Final Fired Dimensions
      </h2>
      <p className={p}>
        Multiply each original dimension by the remaining factor (1 − S/100).
        Example: 20 cm at 12% → 20 × 0.88 = 17.6 cm.
      </p>

      <h2 id="original-dims" className={h2}>
        How to Calculate Original Clay Dimensions
      </h2>
      <p className={p}>
        Divide each desired fired dimension by (1 − S/100). Example: 15 cm at
        12% → 15 / 0.88 ≈ 17.05 cm wet length.
      </p>

      <h2 id="account" className={h2}>
        How to Account for Clay Shrinkage
      </h2>
      <p className={p}>
        Decide the finished size first, apply reverse shrinkage, and form to that
        wet size. Re-check after changing clay batches or kiln schedules.
      </p>

      <h2 id="how-to" className={h2}>
        How to Use the Clay Shrinkage Calculator
      </h2>
      <ul className={ul}>
        <li>Choose Original → Final or Final → Original.</li>
        <li>Enter length, width, and height with a unit.</li>
        <li>Enter linear shrinkage % (or combine drying × firing stages).</li>
        <li>Optional: measure a test tile and review shrinkage notes.</li>
      </ul>

      <h2 id="test-tile" className={h2}>
        How to Measure Shrinkage Using a Test Tile
      </h2>
      <p className={p}>
        Score a known wet length, dry thoroughly, measure again, fire with your
        usual schedule, then measure fired length. Compute drying vs original,
        firing vs dried, and total vs original. Odd growth readings deserve
        investigation, not forced “positive shrinkage” math.
      </p>

      <h2 id="earthenware" className={h2}>
        Earthenware Shrinkage
      </h2>
      <p className={p}>
        Low-fire earthenware often shows moderate total shrinkage, but brands
        differ. Treat any preset here as illustrative only.
      </p>

      <h2 id="stoneware" className={h2}>
        Stoneware Shrinkage
      </h2>
      <p className={p}>
        Mid- to high-fire stonewares densify substantially. Rely on the
        manufacturer percentage for your cone and atmosphere.
      </p>

      <h2 id="porcelain" className={h2}>
        Porcelain Shrinkage
      </h2>
      <p className={p}>
        Fine-particle porcelains frequently shrink more than coarse stonewares.
        Confirm with a test bar from the same lot you will throw.
      </p>

      <h2 id="terracotta" className={h2}>
        Terracotta Shrinkage
      </h2>
      <p className={p}>
        Iron-rich terracotta bodies vary with grog content. Grog often reduces
        drying shrinkage and warping risk.
      </p>

      <h2 id="composition" className={h2}>
        How Clay Composition Influences Shrinkage
      </h2>
      <p className={p}>
        Particle size, plasticity, fluxes, and non-plastic fillers change how
        tightly the body packs when water leaves and when it sinters.
      </p>

      <h2 id="water" className={h2}>
        How Water Content Affects Drying
      </h2>
      <p className={p}>
        Wetter clay generally shrinks more during drying and is more prone to
        cracking if the surface dries much faster than the core.
      </p>

      <h2 id="temperature" className={h2}>
        How Firing Temperature Influences Shrinkage
      </h2>
      <p className={p}>
        Approaching maturity usually increases densification and firing
        shrinkage. Overfiring can bloat or deform pieces instead of shrinking
        predictably.
      </p>

      <h2 id="warp" className={h2}>
        Why Clay Pieces Warp or Crack
      </h2>
      <p className={p}>
        Uneven thickness, rushed drying, soft clay under its own weight, and
        uneven kiln heat all create differential shrinkage stress.
      </p>

      <h2 id="linear-vs-vol" className={h2}>
        Linear vs. Volume Shrinkage
      </h2>
      <p className={p}>
        Linear percentages describe edge lengths. Volume changes roughly with the
        cube of the remaining factor when shrinkage is equal in all directions.
        Never treat a 12% linear rate as a 12% volume rate.
      </p>

      <h2 id="examples" className={h2}>
        Examples of Clay Shrinkage Calculations
      </h2>
      <ul className={ul}>
        <li>20 cm @ 12% → final 17.6 cm (reduction 2.4 cm).</li>
        <li>Desired 15 cm @ 12% → wet ≈ 17.05 cm.</li>
        <li>
          20 × 15 × 10 cm @ 10% → 18 × 13.5 × 9 cm; volume 3000 → 2187 cm³ (~27.1%
          volumetric).
        </li>
        <li>Drying 6% × firing 7% → combined ~12.58% linear.</li>
      </ul>

      <h2 id="plan" className={h2}>
        How to Plan Pottery Dimensions
      </h2>
      <p className={p}>
        Sketch the fired size, reverse-calculate wet size, leave glaze and lid
        clearances, and verify with a small prototype when fit is critical
        (lids, sets, architectural tiles).
      </p>

      <h2 id="mistakes" className={h2}>
        Common Clay Shrinkage Mistakes
      </h2>
      <ul className={ul}>
        <li>Adding drying and firing percentages instead of multiplying remainders.</li>
        <li>Using another studio’s clay percentage for a different body.</li>
        <li>Confusing linear shrinkage with volumetric shrinkage.</li>
        <li>Ignoring uneven drying that warps otherwise “correct” math.</li>
      </ul>

      <h2 id="ref-table" className={`${h2} scroll-mt-28`}>
        Indicative clay-body notes
      </h2>
      <p className={p}>
        Earthenware, stoneware, porcelain, and terracotta presets in this tool
        only seed editable illustrative percentages. They are not material
        specifications. Prefer the shrinkage rate on your clay bag or from your
        own test tile under your kiln schedule.
      </p>

      <h2 id="cs-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...CLAY_SHRINKAGE_FAQS]} />
      </div>
    </article>
  );
}
