import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DILUTION_RATIO_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function DilutionRatioGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Dilution Ratio Calculator – Concentrate & Water Mixing Volumes
      </h2>
      <p className={p}>
        Calculate concentrate, solvent (usually water), and final solution
        volumes from a dilution ratio—or reverse the problem when one volume is
        already known. Supports concentrate-to-solvent and concentrate-to-final
        conventions, unit conversion, percentages, dilution factor, a reference
        chart, and step-by-step mixing notes.
      </p>

      <h2 id="what" className={h2}>
        What Is a Dilution Ratio?
      </h2>
      <p className={p}>
        A dilution ratio compares parts of concentrate to parts of solvent or to
        parts of the finished solution. Labels often write a:b (for example
        1:4). The meaning depends on which convention the manufacturer uses.
      </p>

      <h2 id="how-works" className={h2}>
        How Does a Dilution Ratio Work?
      </h2>
      <p className={p}>
        Everyday mixing usually treats volumes as additive: final volume ≈
        concentrate + solvent. Laboratory chemistry may need concentration models
        that account for non-additive volumes; this tool targets household and
        workshop mixing quantities.
      </p>

      <h2 id="conventions" className={h2}>
        Concentrate-to-Solvent vs. Concentrate-to-Final Ratios
      </h2>
      <p className={p}>
        Concentrate : solvent a:b means a parts concentrate and b parts solvent
        (a+b total parts). Concentrate : final a:b means a parts concentrate in
        b parts finished solution. A 1:4 concentrate-to-solvent mix equals a 1:5
        concentrate-to-final mix—both yield 20% concentrate by volume under the
        additive assumption.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate a Dilution Ratio
      </h2>
      <p className={p}>
        From volumes: simplify Vc:Vs for concentrate-to-solvent, or Vc:Vf for
        concentrate-to-final. From a known ratio and final volume, apply the
        fraction formulas below.
      </p>

      <h2 id="concentrate-vol" className={h2}>
        How to Calculate Concentrate Volume
      </h2>
      <p className={p}>
        Concentrate : solvent: Vc = Vf × a/(a+b). Concentrate : final: Vc = Vf ×
        a/b. Example: 1 L final at 1:4 concentrate-to-solvent → Vc = 200 mL.
      </p>

      <h2 id="water-vol" className={h2}>
        How to Calculate Water Volume
      </h2>
      <p className={p}>
        Vs = Vf − Vc. For concentrate : solvent, Vs = Vf × b/(a+b). Example: 800
        mL water with 200 mL concentrate for a 1 L, 1:4 mix.
      </p>

      <h2 id="final-vol" className={h2}>
        How to Calculate Final Solution Volume
      </h2>
      <p className={p}>
        From concentrate and concentrate : solvent a:b: Vf = Vc × (a+b)/a. From
        solvent: Vf = Vs × (a+b)/b. Example: 500 mL concentrate at 1:4 → Vf =
        2500 mL and Vs = 2000 mL.
      </p>

      <h2 id="one-one" className={h2}>
        What Does a 1:1 Ratio Mean?
      </h2>
      <p className={p}>
        Equal parts concentrate and solvent under the concentrate-to-solvent
        convention (50% each when additive).
      </p>

      <h2 id="one-four" className={h2}>
        What Does a 1:4 Dilution Mean?
      </h2>
      <p className={p}>
        As concentrate : solvent, five total parts and 20% concentrate. Equivalent
        to 1:5 concentrate : final.
      </p>

      <h2 id="one-ten" className={h2}>
        What Does a 1:10 Dilution Mean?
      </h2>
      <p className={p}>
        Concentrate : solvent ≈ 9.09% concentrate; concentrate : final = 10%
        concentrate. Always match the label’s convention.
      </p>

      <h2 id="one-twenty" className={h2}>
        What Does a 1:20 Dilution Mean?
      </h2>
      <p className={p}>
        Concentrate : solvent ≈ 4.76% concentrate; concentrate : final = 5%.
      </p>

      <h2 id="one-fifty" className={h2}>
        What Does a 1:50 Dilution Mean?
      </h2>
      <p className={p}>
        Concentrate : solvent ≈ 1.96% concentrate; concentrate : final = 2%.
      </p>

      <h2 id="one-hundred" className={h2}>
        What Does a 1:100 Dilution Mean?
      </h2>
      <p className={p}>
        Concentrate : solvent ≈ 0.99% concentrate; concentrate : final = 1%.
      </p>

      <h2 id="formula" className={h2}>
        Dilution Ratio Formula
      </h2>
      <p className={p}>
        With concentrate : solvent a:b: Vc = Vf · a/(a+b), Vs = Vf · b/(a+b).
        With concentrate : final a:b: Vc = Vf · a/b, Vs = Vf − Vc. Percentages:
        Pc = 100 · Vc/Vf, Ps = 100 · Vs/Vf.
      </p>

      <h2 id="factor" className={h2}>
        Dilution Factor Explained
      </h2>
      <p className={p}>
        Dilution factor DF = Vf / Vc. A factor of 10 means the concentrate volume
        is one-tenth of the finished solution. For concentrate : solvent 1:4, DF
        = 5.
      </p>

      <h2 id="percentage" className={h2}>
        Dilution Percentage Formula
      </h2>
      <p className={p}>
        Pc = (Vc / Vf) × 100 and Ps = (Vs / Vf) × 100. For 200 mL concentrate in
        1000 mL final: 20% concentrate and 80% solvent.
      </p>

      <h2 id="how-dilute" className={h2}>
        How to Dilute Concentrated Solutions
      </h2>
      <p className={p}>
        Confirm the ratio convention, choose a final volume, measure concentrate
        first when practical, then add solvent to reach the target. Follow the
        product’s order of addition and PPE guidance.
      </p>

      <h2 id="ratio-to-pct" className={h2}>
        How to Convert Dilution Ratios Into Percentages
      </h2>
      <p className={p}>
        For concentrate : solvent a:b, Pc = 100 · a/(a+b). For concentrate :
        final a:b, Pc = 100 · a/b. Solvent percentage is 100 − Pc under additive
        mixing.
      </p>

      <h2 id="prep-liter" className={h2}>
        How to Prepare a 1-Liter Diluted Solution
      </h2>
      <p className={p}>
        Set final volume to 1000 mL (or 1 L), pick the ratio and convention, then
        measure the displayed concentrate and water amounts. Example 1:4
        concentrate-to-solvent: 200 mL + 800 mL.
      </p>

      <h2 id="prep-gallon" className={h2}>
        How to Prepare a 1-Gallon Diluted Solution
      </h2>
      <p className={p}>
        Select US gallon (3.785411784 L) or Imperial gallon (4.54609 L)—never
        interchange them—then apply the same ratio math to the gallon final
        volume.
      </p>

      <h2 id="from-concentrate" className={h2}>
        How to Calculate a Dilution From a Known Concentrate Volume
      </h2>
      <p className={p}>
        Use “From concentrate + ratio” mode. Example: 500 mL concentrate at 1:4
        concentrate-to-solvent → 2000 mL solvent and 2500 mL final.
      </p>

      <h2 id="chart" className={h2}>
        Dilution Reference Chart
      </h2>
      <p className={p}>
        The interactive chart lists common ratios for your chosen convention and
        chart volume. Export CSV when you want an offline mixing sheet. Presets
        are mathematical options, not product recommendations.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Dilution Calculation Mistakes
      </h2>
      <p className={p}>
        Mixing up concentrate : solvent with concentrate : final; confusing US
        and Imperial gallons; assuming volumes never contract; treating dilution
        factor as interchangeable with every ratio label; and ignoring label
        safety limits.
      </p>

      <h2 id="safety" className={h2}>
        Safe Handling of Household Concentrates
      </h2>
      <p className={p}>
        This calculator determines mixing quantities only. Always follow product
        label instructions and safety requirements. Never mix chemicals unless
        the manufacturer explicitly permits it. Use suitable containers, rinse
        tools, and store labeled solutions out of reach of children and pets.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Dilution Ratio Calculator
      </h2>
      <p className={p}>
        1) Choose the ratio convention. 2) Pick a calculation mode. 3) Select
        units and enter known values or a preset ratio. 4) Read concentrate,
        solvent, percentages, dilution factor, instructions, and the reference
        chart. 5) Copy or share results if needed.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <p className={p}>
        See{' '}
        <Link
          href="/tools/gas-oil-ratio-calculator"
          className="text-primary underline"
        >
          Gas Oil Ratio Calculator
        </Link>
        ,{' '}
        <Link
          href="/tools/compression-ratio-calculator"
          className="text-primary underline"
        >
          Compression Ratio Calculator
        </Link>
        ,{' '}
        <Link
          href="/tools/absence-percentage-calculator"
          className="text-primary underline"
        >
          Absence Percentage Calculator
        </Link>
        , and{' '}
        <Link
          href="/tools/data-usage-calculator"
          className="text-primary underline"
        >
          Data Usage Calculator
        </Link>{' '}
        for related ratio and planning tools. Catalog related links may also
        appear when available.
      </p>

      <h2 id="dr-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...DILUTION_RATIO_FAQS]} />
      </div>
    </article>
  );
}
