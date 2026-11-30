import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { POOL_SALT_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function PoolSaltGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Pool Salt Calculator?
      </h2>
      <p className={p}>
        Estimate how much pool-grade salt to add to raise salinity from a measured
        current level to a desired target, using pool volume and ppm under a
        dilute-water approximation.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Salt Do I Need for My Pool?
      </h2>
      <p className={p}>
        Multiply liters by the ppm rise and divide by 1,000,000. Example: 10,000 L
        from 1,000 to 3,200 ppm needs 22 kg of pure salt.
      </p>

      <h2 id="what-salt" className={h2}>
        What Is Pool Salt?
      </h2>
      <p className={p}>
        Pool salt is typically high-purity sodium chloride sold for saltwater
        chlorination systems—not table salt with additives.
      </p>

      <h2 id="concentration" className={h2}>
        What Is Salt Concentration?
      </h2>
      <p className={p}>
        It is the amount of dissolved salt relative to water, often expressed as
        ppm or mg/L for dilute pool water.
      </p>

      <h2 id="ppm" className={h2}>
        Understanding Parts Per Million (ppm)
      </h2>
      <p className={p}>
        For dilute solutions, 1 ppm ≈ 1 mg of salt per liter of water. Dense
        brines need density to convert mass fraction accurately.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Pool Salt Requirements
      </h2>
      <p className={p}>
        Convert volume to liters, convert concentrations to ppm, compute the
        positive difference, then apply the mass formula. Adjust for purity if
        the bag is not 100% NaCl.
      </p>

      <h2 id="formula" className={h2}>
        Pool Salt Calculation Formula
      </h2>
      <p className={p}>
        Salt (kg) = Volume (L) × (Target ppm − Current ppm) / 1,000,000 when
        target &gt; current. Otherwise recommend no addition.
      </p>

      <h2 id="measure" className={h2}>
        How to Measure Your Pool&apos;s Salt Level
      </h2>
      <p className={p}>
        Use a saltwater test strip, digital meter, or professional lab reading.
        Retest after mixing and before large additions.
      </p>

      <h2 id="volume" className={h2}>
        How to Determine Pool Volume
      </h2>
      <p className={p}>
        Measure length, width (or diameter), and average depth. Rectangular:
        L×W×D. Circular: πr²D. Convert m³ to liters ×1,000.
      </p>

      <h2 id="how-much-in" className={h2}>
        How Much Salt Should Be in a Saltwater Pool?
      </h2>
      <p className={p}>
        Manufacturer operating ranges vary. Example presets (2,700–4,000 ppm) are
        illustrative only.
      </p>

      <h2 id="why" className={h2}>
        Why Salt Levels Matter
      </h2>
      <p className={p}>
        Salt chlorine generators need enough salinity to produce chlorine.
        Salinity alone does not make water safe—manage chlorine, pH, and balance.
      </p>

      <h2 id="chlorinator" className={h2}>
        Saltwater Chlorinator Operating Ranges
      </h2>
      <p className={p}>
        Each cell has a documented band. Running outside it can reduce output or
        trigger faults. Always prefer the manual over a website default.
      </p>

      <h2 id="how-add" className={h2}>
        How to Add Salt to a Swimming Pool
      </h2>
      <p className={p}>
        Broadcast salt in the shallow end with the pump running, brush piles, and
        add in stages while retesting. Do not dump every purchased bag at once.
      </p>

      <h2 id="dissolve" className={h2}>
        How Long Does Pool Salt Take to Dissolve?
      </h2>
      <p className={p}>
        Often hours with good circulation; cold water and poor mixing take
        longer. Keep the filter running as directed.
      </p>

      <h2 id="too-low" className={h2}>
        What Happens if Pool Salt Is Too Low?
      </h2>
      <p className={p}>
        Chlorine production may drop. Confirm the reading, then add the
        calculated salt mass gradually.
      </p>

      <h2 id="too-high" className={h2}>
        What Happens if Pool Salt Is Too High?
      </h2>
      <p className={p}>
        Equipment warnings, corrosion risk, and salty taste can appear. Stop
        adding salt and consider controlled dilution.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Pool Salt Concentration
      </h2>
      <p className={p}>
        Under ideal mixing with fresh water at 0 ppm, replacement fraction =
        1 − target/current. Respect water restrictions and local rules.
      </p>

      <h2 id="rain" className={h2}>
        How Rainfall Affects Salt Levels
      </h2>
      <p className={p}>
        Dilution can occur when rainwater mixes and overflow removes salty water.
        Evaporation leaves salt behind, concentrating salinity.
      </p>

      <h2 id="replacement" className={h2}>
        How Water Replacement Changes Salinity
      </h2>
      <p className={p}>
        Mass balance with nonzero fill-water salinity uses (C − T) / (C − Rw).
        The target must remain reachable given Rw.
      </p>

      <h2 id="bags" className={h2}>
        Pool Salt Bags and Purchasing Estimates
      </h2>
      <p className={p}>
        Exact bag equivalents = salt kg ÷ bag kg. Whole bags to purchase use
        ceiling—but purchased mass is not automatically poured into the pool.
      </p>

      <h2 id="examples" className={h2}>
        Pool Salt Calculator Examples
      </h2>
      <p className={p}>
        10,000 L · 1,000→3,200 ppm → 22 kg. 55 kg ÷ 25 kg bags → 2.2 exact, 3 to
        buy. 99 kg pure at 99% purity → 100 kg product.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Pool Salt Calculator
      </h2>
      <p className={p}>
        Enter volume (or dimensions), current and desired ppm, choose bag size,
        optionally adjust purity/cost, then copy or share the summary.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Pool Salt Calculation Mistakes
      </h2>
      <p className={p}>
        Mixing US and imperial gallons, adding salt when already high, rounding
        ppm too early, or treating bag purchases as mandatory dump quantities.
      </p>

      <h2 id="tips" className={h2}>
        Pool Salt Maintenance Tips
      </h2>
      <p className={p}>
        Test regularly, retest after storms or backwashing, and keep overall
        sanitation chemistry in range—not just salinity.
      </p>

      <h2 id="pro" className={h2}>
        When to Consult a Pool Professional
      </h2>
      <p className={p}>
        Seek help for persistent chlorinator faults, unusual corrosion, or when
        large dilutions conflict with local water restrictions.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-accent sm:text-base">
        <li>
          <Link
            href="/tools/hot-tub-cost-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Hot Tub Cost Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/dilution-ratio-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Dilution Ratio Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/appliance-wattage-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Appliance Wattage Calculator
          </Link>
        </li>
      </ul>

      <h2 id="ps-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...POOL_SALT_FAQS]} />
      </div>
    </article>
  );
}
