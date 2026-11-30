import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { POOL_SHOCK_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function PoolShockGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Pool Shock Calculator?
      </h2>
      <p className={p}>
        Estimate theoretical available-chlorine mass and shock-product quantity
        from pool volume, measured chlorine, and product strength. Outputs are
        planning estimates—not universal safe dosing instructions.
      </p>

      <h2 id="what-does" className={h2}>
        What Does Pool Shock Do?
      </h2>
      <p className={p}>
        Shocking raises free chlorine to help oxidize contaminants and combined
        chlorine. Results depend on water chemistry and product choice.
      </p>

      <h2 id="what-shocking" className={h2}>
        What Is Pool Shocking?
      </h2>
      <p className={p}>
        A deliberate high free-chlorine treatment using labeled shock products,
        followed by circulation, retesting, and label-directed wait guidance.
      </p>

      <h2 id="fc" className={h2}>
        What Is Free Chlorine?
      </h2>
      <p className={p}>
        Free chlorine (FC/FAC) is the sanitizer still available to oxidize and
        disinfect. pH strongly influences its form and effectiveness.
      </p>

      <h2 id="tc" className={h2}>
        What Is Total Chlorine?
      </h2>
      <p className={p}>
        Total chlorine (TC/TAC) includes free chlorine plus combined chlorine
        measured by the test method.
      </p>

      <h2 id="cc" className={h2}>
        What Is Combined Chlorine?
      </h2>
      <p className={p}>
        Combined chlorine (CC/CAC) ≈ TC − FC. Elevated CC is often linked to
        chloramines and bather waste.
      </p>

      <h2 id="ppm" className={h2}>
        Understanding Chlorine ppm
      </h2>
      <p className={p}>
        Parts per million for dilute pool water approximates milligrams per
        liter. Dosage mass scales with volume × ppm change.
      </p>

      <h2 id="breakpoint" className={h2}>
        What Is Breakpoint Chlorination?
      </h2>
      <p className={p}>
        Adding enough free chlorine to oxidize combined chlorine. Fixed
        multipliers (e.g., 10× CC) are approximations only.
      </p>

      <h2 id="calc-cc" className={h2}>
        How to Calculate Combined Chlorine
      </h2>
      <p className={p}>
        CC = max(0, TC − FC). Reject readings where FC exceeds TC and retest.
      </p>

      <h2 id="dosage" className={h2}>
        Pool Shock Dosage Formula
      </h2>
      <p className={p}>
        Available Cl (g) = V(L) × Δppm / 1000. Granular product mass = Cl mass /
        available-chlorine fraction. Liquid volume = Cl mass / (g/L available Cl).
      </p>

      <h2 id="how-much" className={h2}>
        How Much Shock Does a Pool Need?
      </h2>
      <p className={p}>
        It depends on volume, desired increase or estimated demand, and product
        strength. Always confirm with the label and a reliable test kit.
      </p>

      <h2 id="cal-vs-liq" className={h2}>
        Calcium Hypochlorite vs Sodium Hypochlorite
      </h2>
      <p className={p}>
        Cal-hypo is typically granular with a mass % available chlorine. Liquid
        bleach/chlorine is dosed by volume using g/L (or % with density).
      </p>

      <h2 id="avail" className={h2}>
        How to Calculate Available Chlorine
      </h2>
      <p className={p}>
        Use the label’s available chlorine value. Do not treat liquid % as g/L
        without a valid density conversion.
      </p>

      <h2 id="gran-vs-liq" className={h2}>
        Granular vs Liquid Pool Shock
      </h2>
      <p className={p}>
        Granular products report mass needed; liquid products report volume.
        Package purchasing uses ceiling on packages—not automatic dumping.
      </p>

      <h2 id="volume" className={h2}>
        How to Measure Pool Volume
      </h2>
      <p className={p}>
        Rectangular L×W×D, circular πr²D, oval π(L/2)(W/2)D. Convert m³ to liters
        ×1,000. Sloped bottoms need careful average depth.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Pool Shock Calculator
      </h2>
      <p className={p}>
        Choose breakpoint or desired-increase mode, enter volume and TC/FC,
        select product type/strength, review the theoretical dose and safety
        notes, then follow the product label.
      </p>

      <h2 id="cloudy" className={h2}>
        Why Pool Water Can Become Cloudy
      </h2>
      <p className={p}>
        Cloudiness can come from calcium precipitation, incomplete filtration, or
        residual organics—not always “not enough chlorine.”
      </p>

      <h2 id="smell" className={h2}>
        Why a Pool Can Smell Strongly of Chlorine
      </h2>
      <p className={p}>
        Odors often track combined chlorine more than free chlorine. Proper
        oxidation and fresh-air circulation help.
      </p>

      <h2 id="chloramines" className={h2}>
        How Chloramines Affect Water Quality
      </h2>
      <p className={p}>
        Chloramines contribute to combined chlorine, irritation, and odor.
        Breakpoint treatment aims to oxidize them when conditions allow.
      </p>

      <h2 id="chemistry" className={h2}>
        Why Pool Chemistry Matters
      </h2>
      <p className={p}>
        Chlorine, pH, alkalinity, hardness, and CYA interact. Balancing one
        parameter without the others can reduce treatment success.
      </p>

      <h2 id="ph" className={h2}>
        The Role of pH
      </h2>
      <p className={p}>
        pH shifts the HOCl/OCl⁻ balance. Extremes reduce sanitation efficiency
        even when free chlorine reads “high.”
      </p>

      <h2 id="cya" className={h2}>
        Cyanuric Acid and Chlorine
      </h2>
      <p className={p}>
        CYA stabilizes chlorine outdoors but can reduce effective free chlorine.
        This calculator records CYA informationally without inventing an
        unsupported automatic dose multiplier.
      </p>

      <h2 id="safety" className={h2}>
        Pool Shock Safety Precautions
      </h2>
      <p className={p}>
        Wear PPE, never mix incompatible chemicals, store products sealed and
        dry, keep away from children/pets, and never invent wait times—use the
        label and local guidance.
      </p>

      <h2 id="estimates" className={h2}>
        Why Calculated Dosages Are Estimates
      </h2>
      <p className={p}>
        Demand, mixing, product age, temperature, and measurement error all
        shift real results. Retest after treatment.
      </p>

      <h2 id="pro" className={h2}>
        When to Seek Professional Pool Maintenance Advice
      </h2>
      <p className={p}>
        Contact a professional for persistent water-quality issues, equipment
        damage, or uncertainty about chemical handling.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-accent sm:text-base">
        <li>
          <Link
            href="/tools/pool-salt-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Pool Salt Calculator
          </Link>
        </li>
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
      </ul>

      <h2 id="psh-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...POOL_SHOCK_FAQS]} />
      </div>
    </article>
  );
}
