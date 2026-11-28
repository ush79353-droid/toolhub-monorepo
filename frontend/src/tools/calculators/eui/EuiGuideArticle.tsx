import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EUI_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function EuiGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        EUI Calculator – Energy Use Intensity
      </h2>
      <p className={p}>
        Calculate building Energy Use Intensity from annual energy consumption
        and floor area, convert metric and imperial units, compare buildings, and
        estimate savings from a target EUI—without inventing universal
        benchmarks.
      </p>

      <h2 id="what" className={h2}>
        What Is EUI?
      </h2>
      <p className={p}>
        EUI (Energy Use Intensity) is annual building energy use divided by
        floor area. It normalizes total consumption so buildings of different
        sizes can be compared carefully.
      </p>

      <h2 id="meaning" className={h2}>
        What Does Energy Use Intensity Mean?
      </h2>
      <p className={p}>
        It answers: how much energy does this building use each year per square
        meter or square foot? Lower values mean less energy per area—not
        automatically better design without context.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate EUI
      </h2>
      <p className={p}>
        Convert annual energy and area into consistent units, then divide energy
        by area. Reverse modes solve for energy or area when EUI is known.
      </p>

      <h2 id="formula" className={h2}>
        EUI Formula
      </h2>
      <p className={p}>
        EUI = E / A. Example: 200,000 kBtu ÷ 10,000 ft² = 20 kBtu/ft²/year.
      </p>

      <h2 id="annual" className={h2}>
        How to Measure Annual Building Energy Consumption
      </h2>
      <p className={p}>
        Sum metered electricity, gas, district energy, and other fuels for a full
        year after converting each stream into one energy unit. Decide whether
        you report site or source energy.
      </p>

      <h2 id="area" className={h2}>
        How to Determine Total Floor Area
      </h2>
      <p className={p}>
        Use the area definition required by your program—often gross floor area.
        Mixing conditioned-only area with whole-building energy distorts EUI.
      </p>

      <h2 id="units" className={h2}>
        EUI Units Explained
      </h2>
      <p className={p}>
        Metric programs often use kWh/m²/year or MJ/m²/year. Many North American
        tools report kBtu/ft²/year. Always label the unit.
      </p>

      <h2 id="kwh-vs-kbtu" className={h2}>
        kWh/m²/year vs. kBtu/ft²/year
      </h2>
      <p className={p}>
        Same intensity concept, different energy and area bases. Convert via
        consistent constants (this calculator uses kWh and m² internally).
      </p>

      <h2 id="convert" className={h2}>
        How to Convert EUI Units
      </h2>
      <p className={p}>
        Convert energy and area to a common base, then re-express. Rough guide:
        100 kWh/m²/year ≈ 31.7 kBtu/ft²/year.
      </p>

      <h2 id="good" className={h2}>
        What Is a Good EUI?
      </h2>
      <p className={p}>
        “Good” depends on building type, climate, hours, and standard. Use
        verified regional benchmarks rather than a single global target.
      </p>

      <h2 id="high" className={h2}>
        What Is Considered a High EUI?
      </h2>
      <p className={p}>
        High relative to peer buildings of the same type and climate may signal
        inefficient systems, long operating hours, or process loads—not always
        waste.
      </p>

      <h2 id="factors" className={h2}>
        What Factors Affect Building EUI?
      </h2>
      <p className={p}>
        Climate, envelope, HVAC, lighting, plug loads, occupancy schedules,
        process equipment, and whether renewables are netted in the accounting.
      </p>

      <h2 id="residential" className={h2}>
        EUI for Residential Buildings
      </h2>
      <p className={p}>
        Homes vary widely with climate and fuel. Intensity helps compare homes of
        different sizes but should not replace bill analysis.
      </p>

      <h2 id="commercial" className={h2}>
        EUI for Commercial Buildings
      </h2>
      <p className={p}>
        Retail, offices, and warehouses have different typical intensities. Peer
        groups matter more than cross-category averages.
      </p>

      <h2 id="office" className={h2}>
        EUI for Office Buildings
      </h2>
      <p className={p}>
        Office EUI responds strongly to operating hours, IT loads, and HVAC
        strategy. Normalize when comparing portfolios.
      </p>

      <h2 id="schools" className={h2}>
        EUI for Schools and Hospitals
      </h2>
      <p className={p}>
        Schools often show seasonal schedules; hospitals run continuously with
        high process loads—direct comparisons need care.
      </p>

      <h2 id="compare" className={h2}>
        How to Compare EUI Between Buildings
      </h2>
      <p className={p}>
        Use matching units and boundaries. Percentage difference = (EUI_B −
        EUI_A) / EUI_A × 100. Lower intensity is not automatic superiority.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Building EUI
      </h2>
      <p className={p}>
        Efficiency upgrades, controls, schedule optimization, and load reduction
        cut annual energy; verify with post-retrofit meters.
      </p>

      <h2 id="vs-eff" className={h2}>
        EUI vs. Energy Efficiency
      </h2>
      <p className={p}>
        EUI is an intensity outcome. Efficiency describes how effectively systems
        convert inputs—related but not identical concepts.
      </p>

      <h2 id="vs-cons" className={h2}>
        EUI vs. Energy Consumption
      </h2>
      <p className={p}>
        Consumption is absolute (kWh/year). EUI normalizes by area so size does
        not dominate comparisons.
      </p>

      <h2 id="site-source" className={h2}>
        Site EUI vs. Source EUI
      </h2>
      <p className={p}>
        Site uses delivered energy; source applies upstream factors for
        generation and delivery. Do not mix them in one comparison.
      </p>

      <h2 id="weather" className={h2}>
        Weather-Normalized EUI
      </h2>
      <p className={p}>
        Adjusts for atypical weather so year-to-year scores reflect building
        performance rather than a hot or cold year alone.
      </p>

      <h2 id="examples" className={h2}>
        EUI Calculation Examples
      </h2>
      <p className={p}>
        100,000 kWh ÷ 2,000 m² = 50 kWh/m²/year. 80 kWh/m²/year × 500 m² =
        40,000 kWh/year.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the EUI Calculator
      </h2>
      <p className={p}>
        Choose a mode, enter energy and/or area and EUI as needed, pick units,
        optionally compare buildings or model a target EUI, then review steps.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of EUI Analysis
      </h2>
      <p className={p}>
        EUI ignores cost, carbon intensity, indoor environmental quality, and
        occupancy productivity. It is one lens among many for building
        performance.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <p className={p}>
        See{' '}
        <Link
          href="/tools/electricity-cost-calculator"
          className="text-primary underline"
        >
          Electricity Cost Calculator
        </Link>
        ,{' '}
        <Link
          href="/tools/electricity-cost-single-usage-calculator"
          className="text-primary underline"
        >
          Electricity Cost – Single Usage Calculator
        </Link>
        ,{' '}
        <Link
          href="/tools/appliance-wattage-calculator"
          className="text-primary underline"
        >
          Appliance Wattage Calculator
        </Link>
        , and{' '}
        <Link
          href="/tools/appliance-depreciation-calculator"
          className="text-primary underline"
        >
          Appliance Depreciation Calculator
        </Link>
        .
      </p>

      <h2 id="eui-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...EUI_FAQS]} />
      </div>
    </article>
  );
}
