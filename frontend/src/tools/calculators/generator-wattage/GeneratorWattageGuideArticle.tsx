import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GENERATOR_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function GeneratorWattageGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Generator Wattage Calculator?
      </h2>
      <p className={p}>
        This tool estimates the generator capacity needed to run a list of
        electrical appliances by totaling simultaneous running watts, modeling
        starting/surge demand, applying a safety margin, and optionally checking
        compatibility with a generator you already own.
      </p>

      <h2 id="running" className={h2}>
        What Are Running Watts?
      </h2>
      <p className={p}>
        Running (continuous) watts are the power an appliance draws after it has
        started and is operating normally. Generator continuous ratings must
        cover the sum of appliances you expect to run at the same time.
      </p>

      <h2 id="surge" className={h2}>
        What Are Starting or Surge Watts?
      </h2>
      <p className={p}>
        Many motors briefly demand more power at startup. Enter starting watts as
        the total watts at startup. Additional surge above running is
        max(0, start − run), multiplied by quantity.
      </p>

      <h2 id="difference" className={h2}>
        Difference Between Running Watts and Surge Watts
      </h2>
      <p className={p}>
        Running watts size continuous capacity. Surge watts size the short
        peak. A generator can often deliver higher surge watts for a few seconds
        than its continuous rating.
      </p>

      <h2 id="why" className={h2}>
        Why Generator Sizing Matters
      </h2>
      <p className={p}>
        Undersizing causes trips, brownouts, and stalled motors. Extreme
        oversizing wastes money and fuel. Correct sizing balances reliability and
        cost for the loads that matter.
      </p>

      <h2 id="calc-running" className={h2}>
        How to Calculate Total Running Wattage
      </h2>
      <p className={p}>
        P<sub>running</sub> = Σ (P<sub>i</sub> × Q<sub>i</sub>) for every
        appliance included in the simultaneous load. Example: 700 + 150 + 80 =
        930 W.
      </p>

      <h2 id="calc-start" className={h2}>
        How to Estimate Starting Wattage
      </h2>
      <p className={p}>
        For staggered starts, peak ≈ running load + the largest additional surge.
        For simultaneous group starts, add extras for that group, then take the
        worst group. Do not blindly sum every appliance’s starting watts.
      </p>

      <h2 id="calc-gen" className={h2}>
        How to Calculate Generator Wattage
      </h2>
      <p className={p}>
        Recommended continuous ≈ running × (1 + margin). Recommended surge ≈
        peak × (1 + surge margin). Convert to kW by dividing by 1,000; optional
        kVA ≈ kW / power factor.
      </p>

      <h2 id="choose" className={h2}>
        How to Choose the Right Generator Size
      </h2>
      <p className={p}>
        Build a realistic simultaneous load list, include motor starts, apply
        margin, then pick a unit whose continuous and surge ratings both clear
        those targets under your altitude and temperature conditions.
      </p>

      <h2 id="home" className={h2}>
        Generator Wattage for Home Appliances
      </h2>
      <p className={p}>
        Lights, electronics, and resistive heaters are usually straightforward;
        motors (fridge, well pump, HVAC) dominate surge. Prioritize essential
        circuits for portable backup.
      </p>

      <h2 id="fridge" className={h2}>
        Generator Wattage for Refrigerators
      </h2>
      <p className={p}>
        Compressors create a short surge when they kick on. Keep the fridge on
        the simultaneous list and ensure surge capacity covers that start while
        other essentials are already running.
      </p>

      <h2 id="ac" className={h2}>
        Generator Wattage for Air Conditioners
      </h2>
      <p className={p}>
        Air conditioners are often the largest residential load. Soft-start kits
        can reduce surge; without them, size carefully from the nameplate.
      </p>

      <h2 id="pump" className={h2}>
        Generator Wattage for Water Pumps
      </h2>
      <p className={p}>
        Pump motors can demand high starting current. Model them with realistic
        start watts and decide whether they start alone or with other loads.
      </p>

      <h2 id="tools" className={h2}>
        Generator Wattage for Power Tools
      </h2>
      <p className={p}>
        Saws, compressors, and similar tools may spike at startup. Jobsite
        generators should cover the worst tool start plus other running tools.
      </p>

      <h2 id="simultaneous" className={h2}>
        How to Calculate Simultaneous Appliance Load
      </h2>
      <p className={p}>
        Only count appliances that will be on together. Uncheck items that are
        exclusive (for example, not running a dryer and a welder at once) to
        avoid oversizing.
      </p>

      <h2 id="margin" className={h2}>
        What Is a Generator Safety Margin?
      </h2>
      <p className={p}>
        A planning buffer (often 10–30%) above calculated demand. It is not a
        warranty and does not replace manufacturer derating guidance.
      </p>

      <h2 id="capacity" className={h2}>
        Generator Running Capacity vs Surge Capacity
      </h2>
      <p className={p}>
        Continuous rating covers steady load. Surge rating covers brief peaks.
        Both must pass for a compatible result in this calculator.
      </p>

      <h2 id="pf" className={h2}>
        Understanding Power Factor
      </h2>
      <p className={p}>
        Power factor relates real power (kW) to apparent power (kVA). When
        unknown, 0.8 is a common illustrative default—replace it with the
        generator’s published PF when available.
      </p>

      <h2 id="units" className={h2}>
        Watts vs Kilowatts vs kVA
      </h2>
      <p className={p}>
        1 kW = 1,000 W. kVA = kW / PF for the assumed single-phase relationship
        used here. Always label which quantity you mean.
      </p>

      <h2 id="overload" className={h2}>
        Generator Overloading Risks
      </h2>
      <p className={p}>
        Overload can trip breakers, drop voltage, overheat windings, and damage
        electronics. If loads grow, re-run the sizing list instead of stacking
        more devices onto a marginal unit.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Generator Sizing Mistakes
      </h2>
      <p className={p}>
        Ignoring surge, summing every start at once, using generic watts instead
        of labels, forgetting quantities, and skipping transfer-switch safety
        for building wiring.
      </p>

      <h2 id="backup" className={h2}>
        Generator Sizing for Home Backup Power
      </h2>
      <p className={p}>
        Decide critical loads (fridge, medical devices, lights, communications),
        size for that set, and plan fuel. Whole-house standby is a different
        design problem from a portable essentials kit.
      </p>

      <h2 id="portable" className={h2}>
        Portable Generator vs Standby Generator
      </h2>
      <p className={p}>
        Portables are movable and usually lower capacity; standby units can
        auto-start and cover more circuits. Both need correct wattage and safe
        installation practices.
      </p>

      <h2 id="labels" className={h2}>
        How to Read Appliance Power Labels
      </h2>
      <p className={p}>
        Prefer watts; if only amps and volts are listed, watts ≈ amps × volts
        for simple resistive estimates (motors need rated watts or measured
        values). Note LRA/RLA style motor data when present.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Generator Wattage Calculator
      </h2>
      <p className={p}>
        Add appliances (or presets), set running/starting watts and quantities,
        choose staggered or group startup, set margins, then review recommended
        continuous and surge ratings. Optionally check an existing generator or
        estimate kWh over time. Reload restores defaults.
      </p>
      <p className={p}>
        Safety: connecting a generator to building wiring requires an appropriate
        transfer arrangement and qualified installation. Portable generators must
        never be operated indoors or near openings because of carbon monoxide
        hazards.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc space-y-1 pl-5`}>
        <li>
          <Link
            href="/tools/appliance-wattage-calculator"
            className="text-primary underline"
          >
            Appliance Wattage Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/electricity-cost-calculator"
            className="text-primary underline"
          >
            Electricity Cost Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/electricity-cost-single-usage-calculator"
            className="text-primary underline"
          >
            Electricity Cost – Single Usage Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/gas-vs-electric-dryer-calculator"
            className="text-primary underline"
          >
            Gas vs Electric Dryer Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/eui-calculator-energy-use-intensity"
            className="text-primary underline"
          >
            EUI Calculator – Energy Use Intensity
          </Link>
        </li>
      </ul>

      <h2 id="generator-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...GENERATOR_FAQS]} />
      </div>
    </article>
  );
}
