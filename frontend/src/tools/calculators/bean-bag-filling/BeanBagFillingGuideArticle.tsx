import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BEAN_BAG_FILLING_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function BeanBagFillingGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Bean Bag Filling Calculator – Calculate Filling Weight and Volume
      </h2>
      <p className={p}>
        Estimate bean bag volume, filling mass from bulk density, package counts,
        refill amounts, and optional cost. Results are geometric estimates—not
        manufacturer warranties.
      </p>

      <h2 id="what" className={h2}>
        What Is a Bean Bag Filling Calculator?
      </h2>
      <p className={p}>
        A tool that converts bag dimensions (or custom liters) into estimated
        filler weight and how many packages to buy.
      </p>

      <h2 id="fillers" className={h2}>
        What Are Bean Bag Fillers?
      </h2>
      <p className={p}>
        Loose beads or foam pieces that give the bag shape and cushioning. Bulk
        density of the loose fill—not solid plastic density—drives mass.
      </p>

      <h2 id="types" className={h2}>
        Types of Bean Bag Filling Materials
      </h2>
      <p className={p}>
        EPS beads, shredded memory foam, polyurethane pieces, polyester
        fiberfill, or a custom density you enter from a product label.
      </p>

      <h2 id="measure" className={h2}>
        How to Measure a Bean Bag
      </h2>
      <p className={p}>
        Measure outer length, width, and height when the bag is roughly shaped
        like a box, or use diameter/height for cylinder/sphere modes.
      </p>

      <h2 id="calc-vol" className={h2}>
        How to Calculate Bean Bag Volume
      </h2>
      <p className={p}>
        Convert dimensions to meters, apply the shape formula, then convert to
        liters (×1000) or cm³ (×1e6).
      </p>

      <h2 id="vol-formula" className={h2}>
        Bean Bag Volume Formula
      </h2>
      <p className={p}>
        Rectangular V = LWH; cylinder V = πr²h; sphere V = (4/3)πr³; custom V =
        entered liters.
      </p>

      <h2 id="rect" className={h2}>
        Rectangular Bean Bag Volume
      </h2>
      <p className={p}>
        Example: 70×60×50 cm → 210,000 cm³ = 0.21 m³ = 210 L.
      </p>

      <h2 id="cyl" className={h2}>
        Cylindrical Bean Bag Volume
      </h2>
      <p className={p}>
        Use diameter and height; radius is half the diameter. Useful for more
        drum-like covers.
      </p>

      <h2 id="sph" className={h2}>
        Spherical Bean Bag Volume
      </h2>
      <p className={p}>
        Enter diameter only. Real “round” bean bags still may need a custom
        volume if they are not true spheres.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Filling Does a Bean Bag Need?
      </h2>
      <p className={p}>
        Mass = volume × fill fraction × density. Lower fill % softens the sit.
      </p>

      <h2 id="eps" className={h2}>
        EPS Bean Bag Filling
      </h2>
      <p className={p}>
        Expanded polystyrene beads are common. The default 20 kg/m³ is an
        example bulk density, not a universal product claim.
      </p>

      <h2 id="density" className={h2}>
        Bean Bag Filling Density
      </h2>
      <p className={p}>
        Enter kg/m³, g/L (numerically equal to kg/m³), or lb/ft³. Always prefer
        the supplier’s bulk density.
      </p>

      <h2 id="weight-vol" className={h2}>
        Weight vs. Volume of Bean Bag Filling
      </h2>
      <p className={p}>
        Volume describes space; weight depends on how densely that space is
        packed with beads or foam.
      </p>

      <h2 id="calc-weight" className={h2}>
        How to Calculate Filling Weight
      </h2>
      <p className={p}>
        Convert to m³, apply fill fraction F, multiply by ρ. Example: 0.21 × 1 ×
        20 = 4.2 kg.
      </p>

      <h2 id="calc-bags" className={h2}>
        How to Calculate the Number of Filling Bags
      </h2>
      <p className={p}>
        Exact N = M / package weight; purchase ⌈N⌉. For 4.2 kg and 1 kg packs,
        buy 5.
      </p>

      <h2 id="refill" className={h2}>
        How to Refill an Existing Bean Bag
      </h2>
      <p className={p}>
        Additional volume = V × max(0, target − current). Current % is usually an
        estimate.
      </p>

      <h2 id="how-full" className={h2}>
        How Full Should a Bean Bag Be?
      </h2>
      <p className={p}>
        Comfort is subjective. Many users leave headroom under 100% for a softer
        lounger.
      </p>

      <h2 id="soft-firm" className={h2}>
        Soft vs. Firm Bean Bag Filling
      </h2>
      <p className={p}>
        Lower fill % or lower-density materials feel softer; higher fill and
        denser foam feel firmer.
      </p>

      <h2 id="liters" className={h2}>
        How to Measure Bean Bag Filling in Liters
      </h2>
      <p className={p}>
        Geometric liters = m³ × 1000. Fill-adjusted liters = geometric × fill
        fraction.
      </p>

      <h2 id="l-to-kg" className={h2}>
        How to Convert Liters to Kilograms
      </h2>
      <p className={p}>
        kg = (liters / 1000) × density (kg/m³). At 20 kg/m³, 210 L → 4.2 kg.
      </p>

      <h2 id="cost" className={h2}>
        How to Calculate Bean Bag Filling Cost
      </h2>
      <p className={p}>
        Cost ≈ packages to purchase × price per package. Currency is a display
        denomination only.
      </p>

      <h2 id="example" className={h2}>
        Bean Bag Filling Example
      </h2>
      <p className={p}>
        70×60×50 cm, 20 kg/m³, 100%, 1 kg packs → 4.2 kg, exact 4.2 packs, buy 5.
        Refill 50%→85% on 210 L → 73.5 L ≈ 1.47 kg.
      </p>

      <h2 id="tips" className={h2}>
        Tips for Refilling a Bean Bag
      </h2>
      <p className={p}>
        Work over a sheet, seal zippers, and keep loose beads away from children
        and pets (choking hazard).
      </p>

      <h2 id="mistakes" className={h2}>
        Common Bean Bag Filling Mistakes
      </h2>
      <p className={p}>
        Using solid plastic density instead of bulk density, rounding packages
        down, and treating a box volume as exact usable capacity.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc pl-5`}>
        <li>
          <Link href="/tools/fabric-calculator" className="text-primary">
            Fabric Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/bag-calculator" className="text-primary">
            Bag Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/discount-calculator" className="text-primary">
            Discount Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/bathroom-mirror-size-calculator"
            className="text-primary"
          >
            Bathroom Mirror Size Calculator
          </Link>
        </li>
      </ul>

      <h2 id="bb-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...BEAN_BAG_FILLING_FAQS]} />
      </div>
    </article>
  );
}
