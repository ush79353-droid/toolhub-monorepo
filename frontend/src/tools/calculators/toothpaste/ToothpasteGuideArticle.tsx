export function ToothpasteGuideArticle() {
  return (
    <article className="prose-tool space-y-6 text-sm leading-relaxed text-accent">
      <section id="what-is">
        <h2 className="text-lg font-semibold text-accent">
          What Is a Toothpaste Calculator?
        </h2>
        <p>
          An Omega Calculators planner that estimates how long a tube lasts and
          what a household may spend, from capacity, wastage, portion size, and
          brushing frequency. It is not individualized dental advice.
        </p>
      </section>

      <section id="how-works">
        <h2 className="text-lg font-semibold text-accent">
          How the Toothpaste Calculator Works
        </h2>
        <p>
          Convert capacity to mL (using density when mass is entered), apply
          wastage for usable volume, compute daily use = portion × brushes ×
          people, then durability = usable ÷ daily. Tube counts use ceil().
        </p>
      </section>

      <section id="how-much">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toothpaste Do You Need?
        </h2>
        <p>
          Multiply daily household use by your planning period, then round up to
          whole tubes using usable capacity.
        </p>
      </section>

      <section id="per-brush">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toothpaste Should You Use Per Brushing?
        </h2>
        <p>
          Follow labels and professional guidance for your age. Calculator
          presets only supply approximate volumes for arithmetic.
        </p>
      </section>

      <section id="pea">
        <h2 className="text-lg font-semibold text-accent">
          What Is a Pea-Sized Amount of Toothpaste?
        </h2>
        <p>
          An educational portion often discussed for young children. This tool
          maps it to ≈0.25 mL as a labeled assumption.
        </p>
      </section>

      <section id="children">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toothpaste Should Children Use?
        </h2>
        <p>
          Educational materials commonly mention a rice-grain smear for children
          under 3 and a pea-sized amount for ages about 3–6 with caregiver
          help. Confirm with a clinician; do not treat calculator defaults as
          prescriptions.
        </p>
      </section>

      <section id="daily">
        <h2 className="text-lg font-semibold text-accent">
          Toothpaste Consumption Per Day
        </h2>
        <p>
          Daily mL = amount per brushing × brushes per person × people.
        </p>
      </section>

      <section id="monthly">
        <h2 className="text-lg font-semibold text-accent">
          Toothpaste Consumption Per Month
        </h2>
        <p>
          Uses a fixed 30-day calculation month: daily × 30.
        </p>
      </section>

      <section id="yearly">
        <h2 className="text-lg font-semibold text-accent">
          Toothpaste Consumption Per Year
        </h2>
        <p>Daily × 365 for annual sheet-volume planning.</p>
      </section>

      <section id="how-long">
        <h2 className="text-lg font-semibold text-accent">
          How Long Does a Toothpaste Tube Last?
        </h2>
        <p>
          Example: 100 mL with 10% wastage → 90 usable; at 2 mL/day → 45 days.
        </p>
      </section>

      <section id="durability">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Toothpaste Durability
        </h2>
        <p>
          Durability days = usable mL ÷ daily household mL. Optional start date
          estimates depletion.
        </p>
      </section>

      <section id="wastage">
        <h2 className="text-lg font-semibold text-accent">
          How Toothpaste Wastage Affects Tube Life
        </h2>
        <p>
          Higher wastage lowers usable volume and shortens durability. 100%
          wastage yields zero usable capacity.
        </p>
      </section>

      <section id="reduce-waste">
        <h2 className="text-lg font-semibold text-accent">
          How to Reduce Toothpaste Waste
        </h2>
        <p>
          Use smaller portions, empty tubes more completely, and compare
          improved wastage scenarios via whole-tube purchase differences.
        </p>
      </section>

      <section id="individuals">
        <h2 className="text-lg font-semibold text-accent">
          Toothpaste Use for Individuals
        </h2>
        <p>Set people = 1 and enter your brushes and portion.</p>
      </section>

      <section id="families">
        <h2 className="text-lg font-semibold text-accent">
          Toothpaste Use for Families
        </h2>
        <p>
          Scale people linearly in the base model, or raise portion/brushes if
          habits differ by person.
        </p>
      </section>

      <section id="tubes-needed">
        <h2 className="text-lg font-semibold text-accent">
          How Many Toothpaste Tubes Does a Household Need?
        </h2>
        <p>
          ceil(period consumption ÷ usable capacity). Monthly and yearly tube
          counts use the same rule.
        </p>
      </section>

      <section id="costs">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Toothpaste Costs
        </h2>
        <p>
          Separate prorated consumption cost (usable $/mL × mL used) from
          checkout cost (whole tubes × price).
        </p>
      </section>

      <section id="cost-brush">
        <h2 className="text-lg font-semibold text-accent">
          How Much Does Toothpaste Cost Per Brushing?
        </h2>
        <p>(Price × portion) ÷ usable capacity.</p>
      </section>

      <section id="monthly-cost">
        <h2 className="text-lg font-semibold text-accent">
          Monthly Toothpaste Expenses
        </h2>
        <p>
          Consumption and purchase figures can diverge because of pack rounding.
        </p>
      </section>

      <section id="annual-cost">
        <h2 className="text-lg font-semibold text-accent">
          Annual Toothpaste Expenses
        </h2>
        <p>
          Multiply daily use by 365 for volume, then apply usable $/mL or yearly
          tube ceil × price.
        </p>
      </section>

      <section id="compare">
        <h2 className="text-lg font-semibold text-accent">
          How to Compare Toothpaste Prices
        </h2>
        <p>
          Prefer price per usable mL and annual whole-tube cost under identical
          habits. Formulation quality is out of scope.
        </p>
      </section>

      <section id="per-ml">
        <h2 className="text-lg font-semibold text-accent">
          Price Per Tube vs. Price Per mL
        </h2>
        <p>
          Sticker price hides size differences. Unit cost after wastage is more
          comparable.
        </p>
      </section>

      <section id="bigger">
        <h2 className="text-lg font-semibold text-accent">
          Does a Bigger Toothpaste Tube Offer Better Value?
        </h2>
        <p>
          Only if usable $/mL is lower and you will finish it before quality or
          expiration suffers.
        </p>
      </section>

      <section id="density">
        <h2 className="text-lg font-semibold text-accent">
          Toothpaste Density and Unit Conversions
        </h2>
        <p>
          Grams are not milliliters. Mass→volume uses your density (default 1.3
          g/mL is illustrative).
        </p>
      </section>

      <section id="mistakes">
        <h2 className="text-lg font-semibold text-accent">
          Common Toothpaste Calculation Mistakes
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Equating g and mL without density.</li>
          <li>Treating pea/rice volumes as universal medical orders.</li>
          <li>Ignoring wastage when estimating durability.</li>
          <li>Confusing prorated cost with whole-tube checkout cost.</li>
        </ul>
      </section>

      <section id="budget">
        <h2 className="text-lg font-semibold text-accent">
          Practical Toothpaste Budget Planning
        </h2>
        <p>
          Set a planning period, read both consumption and purchase totals, and
          restock before estimated depletion.
        </p>
      </section>

      <section id="ages">
        <h2 className="text-lg font-semibold text-accent">
          Toothpaste Usage for Different Age Groups
        </h2>
        <p>
          Younger children often need smaller portions; adults may use more.
          Adjust Custom portion rather than forcing one preset on everyone.
        </p>
      </section>

      <section id="storage">
        <h2 className="text-lg font-semibold text-accent">
          Toothpaste Storage and Expiration
        </h2>
        <p>
          Store capped and dry; respect labeled dates. This calculator does not
          track chemistry or fluoride potency over time.
        </p>
      </section>

      <section id="buying">
        <h2 className="text-lg font-semibold text-accent">
          Toothpaste Buying Tips
        </h2>
        <p>
          Compare usable unit price, match tube size to durability, and avoid
          bulk that expires unused.
        </p>
      </section>

      <section id="limits">
        <h2 className="text-lg font-semibold text-accent">
          Toothpaste Calculator Limitations
        </h2>
        <p>
          No clinical dosing, no brand efficacy ranking, and density defaults
          are editable illustrations—not lab assays for every paste.
        </p>
      </section>
    </article>
  );
}
