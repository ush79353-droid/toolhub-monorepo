import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DRYER_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function GasVsElectricDryerGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Gas vs Electric Dryer Calculator
      </h2>
      <p className={p}>
        Compare estimated operating costs for gas and electric clothes dryers
        using cycle duration, loads per week, power or measured energy per load,
        and your local electricity and natural-gas prices. Optional modules
        project multi-year operating spend and estimate purchase payback under
        constant-price assumptions.
      </p>

      <h2 id="difference" className={h2}>
        Gas vs. Electric Dryer: What’s the Difference?
      </h2>
      <p className={p}>
        Electric dryers generate heat with resistance elements (or a heat pump).
        Gas dryers burn natural gas or propane for heat while still drawing
        electricity for the drum, controls, and ignition. The appliances dry
        clothes similarly, but energy meters, install requirements, and utility
        bills differ.
      </p>

      <h2 id="how-electric" className={h2}>
        How Electric Dryers Work
      </h2>
      <p className={p}>
        Air is heated electrically, tumbled through the drum, and exhausted
        (vented models) or condensed (ventless/heat-pump designs). Nearly all
        operating energy is electricity, so cost tracks kWh × your electric
        tariff.
      </p>

      <h2 id="how-gas" className={h2}>
        How Gas Dryers Work
      </h2>
      <p className={p}>
        A gas burner supplies most of the heat. Electricity still powers the
        motor and electronics. Operating cost is the sum of electrical kWh and
        gas energy for that cycle, each priced in matching units.
      </p>

      <h2 id="calc-electric" className={h2}>
        How to Calculate Electric Dryer Operating Cost
      </h2>
      <p className={p}>
        E<sub>e</sub> = P<sub>e</sub> × t (kWh/load), then C<sub>e</sub> =
        E<sub>e</sub> × R<sub>e</sub>. Scale by annual loads for yearly cost. Or
        enter a measured kWh/load directly to skip the power × time step.
      </p>

      <h2 id="calc-gas" className={h2}>
        How to Calculate Gas Dryer Operating Cost
      </h2>
      <p className={p}>
        C<sub>g</sub> = (E<sub>g,elec</sub> × R<sub>e</sub>) + (E<sub>gas</sub> ×
        R<sub>g</sub>). Keep gas energy and the gas tariff in consistent units
        (for example both as kWh thermal, or convert therms/Btu/MJ carefully).
      </p>

      <h2 id="elec-energy" className={h2}>
        Electric Dryer Energy Consumption
      </h2>
      <p className={p}>
        Nameplate power times cycle hours estimates energy; moisture sensors,
        fabric, and venting change real use. A plug-in energy meter gives the
        most trustworthy kWh/load for your home.
      </p>

      <h2 id="gas-energy" className={h2}>
        Gas Dryer Energy Consumption
      </h2>
      <p className={p}>
        Use the rated gas heat input (often Btu/h) × cycle hours, or measured
        gas energy per load. Do not treat volume (ft³ or m³) as energy without a
        heating-value assumption.
      </p>

      <h2 id="gas-elec" className={h2}>
        How Much Electricity Does a Gas Dryer Use?
      </h2>
      <p className={p}>
        Typically a few hundred watts—enough for the motor and controls—not the
        multi-kilowatt draw of an electric heating element. Still include it;
        ignoring it understates gas-dryer cost.
      </p>

      <h2 id="gas-fuel" className={h2}>
        How Much Natural Gas Does a Dryer Use?
      </h2>
      <p className={p}>
        Depends on burner rating and cycle length. Convert Btu, therms, MJ, or
        thermal kWh with fixed factors (1 kWh = 3.6 MJ ≈ 3,412.14 Btu; 1 therm =
        100,000 Btu) before applying your gas price.
      </p>

      <h2 id="wattage" className={h2}>
        Understanding Dryer Wattage
      </h2>
      <p className={p}>
        Wattage (or kW) is the power draw while heating or running. Energy is
        power × time. Switching W ↔ kW preserves the physical quantity; only the
        display unit changes.
      </p>

      <h2 id="gas-prices" className={h2}>
        Understanding Natural Gas Prices
      </h2>
      <p className={p}>
        Bills may quote $/therm, $/MMBtu, $/MJ, or an equivalent per kWh thermal.
        Match the price basis to the energy unit you use for consumption, or
        convert both to one internal unit before multiplying.
      </p>

      <h2 id="per-cycle" className={h2}>
        Cost Per Drying Cycle
      </h2>
      <p className={p}>
        Per-load cost is the clearest building block. Weekly, monthly, and annual
        figures are just that cost times the corresponding number of cycles.
      </p>

      <h2 id="weekly" className={h2}>
        Weekly Dryer Operating Costs
      </h2>
      <p className={p}>
        Weekly cost ≈ cost per load × loads per week. Keep loads/week as your
        primary habit input so seasonal changes are easy to model.
      </p>

      <h2 id="monthly" className={h2}>
        Monthly Dryer Operating Costs
      </h2>
      <p className={p}>
        This calculator derives monthly cycles as annual cycles ÷ 12 after
        annualizing with the Gregorian mean year (365.2425 days).
      </p>

      <h2 id="annual" className={h2}>
        Annual Dryer Operating Costs
      </h2>
      <p className={p}>
        Cycles/year = loads/week × 365.2425 / 7. Annual cost = cost/load ×
        cycles/year. Internal math stays unrounded; displays use appropriate
        precision.
      </p>

      <h2 id="compare" className={h2}>
        Gas vs. Electric Dryer Cost Comparison
      </h2>
      <p className={p}>
        Primary result is annual electric operating cost minus annual gas
        operating cost. Positive means gas looks cheaper under your assumptions;
        negative means electric does. Percentage difference uses electric cost as
        the explicit baseline.
      </p>

      <h2 id="cheaper" className={h2}>
        Are Gas Dryers Cheaper to Operate?
      </h2>
      <p className={p}>
        Often, where gas heat is inexpensive relative to electricity—but not
        universally. High gas prices, cheap electricity, short efficient electric
        cycles, or heat-pump dryers can flip the result. Never assume a winner.
      </p>

      <h2 id="purchase" className={h2}>
        Gas vs. Electric Dryer Purchase Costs
      </h2>
      <p className={p}>
        Purchase and install costs can erase years of operating savings. Optional
        payback divides extra initial gas cost by annual operating savings when
        savings are positive. Negative payback figures are not shown.
      </p>

      <h2 id="install" className={h2}>
        Installation Considerations
      </h2>
      <p className={p}>
        Gas models need a proper gas supply, shutoff, and venting. Electric models
        need an appropriate circuit. Factor any incremental gas-hookup cost into
        the purchase comparison.
      </p>

      <h2 id="safety" className={h2}>
        Gas Dryer Safety and Ventilation
      </h2>
      <p className={p}>
        Follow local codes, keep vents clear of lint, and ensure combustion air
        and exhaust paths are correct. Carbon monoxide detectors and professional
        installation reduce risk. This calculator does not assess safety
        compliance.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Dryer Energy Consumption
      </h2>
      <p className={p}>
        Clean filters and ducts, spin clothes well in the washer, avoid
        over-drying, use sensor dry, and air-dry when practical. Lower energy per
        load cuts cost for both fuel types.
      </p>

      <h2 id="heat-pump" className={h2}>
        Heat Pump Dryers vs. Conventional Dryers
      </h2>
      <p className={p}>
        Heat-pump dryers recycle heat and often use much less electricity than
        resistance electric dryers, sometimes with longer cycles. Model them as
        electric dryers with a lower measured kWh/load.
      </p>

      <h2 id="labels" className={h2}>
        Dryer Efficiency and Energy Labels
      </h2>
      <p className={p}>
        Energy labels and estimated annual kWh help compare models under standard
        test loads. Your home’s moisture, fabrics, and habits still differ—use
        labels as a starting point, then refine with measured data.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Calculator
      </h2>
      <p className={p}>
        Set cycle time and weekly loads, enter electric and gas dryer energy
        (from power or measured), add utility prices, then review per-load,
        weekly, monthly, and annual costs. Optionally expand long-term totals or
        purchase payback. Reload restores defaults; clear empties fields.
      </p>

      <h2 id="examples" className={h2}>
        Calculation Examples and Assumptions
      </h2>
      <p className={p}>
        Default illustration: 60 min cycle, 5 loads/week; electric 3 kW at
        $0.12/kWh → 3 kWh and $0.36/load; gas 0.3 kW electric + 6.448 kW thermal
        at $0.03/kWh thermal → about $0.22944/load; ~260.89 loads/year → roughly
        $93.92 vs $59.86 annually (~$34 savings for gas under these assumptions).
        Figures are illustrative, not guaranteed appliance costs. Currency is
        denomination-only (no FX).
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc space-y-1 pl-5`}>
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
            href="/tools/appliance-wattage-calculator"
            className="text-primary underline"
          >
            Appliance Wattage Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/gas-calculator" className="text-primary underline">
            Gas Calculator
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
        <li>
          <Link
            href="/tools/appliance-depreciation-calculator"
            className="text-primary underline"
          >
            Appliance Depreciation Calculator
          </Link>
        </li>
      </ul>

      <h2 id="dryer-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...DRYER_FAQS]} />
      </div>
    </article>
  );
}
