export function ToiletPaperGuideArticle() {
  return (
    <article className="prose-tool space-y-6 text-sm leading-relaxed text-accent">
      <section id="what-is">
        <h2 className="text-lg font-semibold text-accent">
          What Is a Toilet Paper Calculator?
        </h2>
        <p>
          An Omega Calculators planning tool that converts household size and an
          illustrative usage rate into sheets, whole rolls, packs, stock
          duration, and optional costs. It is a supply planner—not a claim about
          how every household uses paper.
        </p>
      </section>

      <section id="how-much">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toilet Paper Do I Need?
        </h2>
        <p>
          Decide the people who share the supply, how many days you want to
          cover, and your product’s sheets per roll. Presets give a starting
          sheets-per-day rate; Custom lets you enter measured habits.
        </p>
      </section>

      <section id="how-calc">
        <h2 className="text-lg font-semibold text-accent">
          How Toilet Paper Consumption Is Calculated
        </h2>
        <p>
          Daily household sheets = people × sheets per person per day. Period
          sheets = daily × days. Rolls = ceil(sheets ÷ sheets per roll). Packs =
          ceil(rolls ÷ rolls per pack). Intermediate sheet math stays unrounded.
        </p>
      </section>

      <section id="one-person">
        <h2 className="text-lg font-semibold text-accent">
          How Many Rolls Does One Person Use?
        </h2>
        <p>
          Presets assume 1, 2, or 4 reference (200-sheet) rolls per person per
          30-day month. That is about 6.7, 13.3, or 26.7 sheets per day. Larger
          retail rolls reduce the physical roll count for the same sheet demand.
        </p>
      </section>

      <section id="family">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toilet Paper Does a Family Need?
        </h2>
        <p>
          Scale people linearly in the base model. Guests and uneven personal
          habits are best handled with Custom sheets/day or a safety-stock
          buffer.
        </p>
      </section>

      <section id="roll-life">
        <h2 className="text-lg font-semibold text-accent">
          How Long Does One Toilet Paper Roll Last?
        </h2>
        <p>
          Sheets on the roll ÷ household daily sheets. A 200-sheet roll lasting
          80 sheets/day lasts 2.5 days. Partial rolls use a remaining % in
          inventory mode.
        </p>
      </section>

      <section id="sheets">
        <h2 className="text-lg font-semibold text-accent">
          How Many Sheets Are in a Toilet Paper Roll?
        </h2>
        <p>
          Always read the package. The 200-sheet figure here is only the
          reference used to turn roll/month presets into sheets/day.
        </p>
      </section>

      <section id="packs">
        <h2 className="text-lg font-semibold text-accent">
          How Many Rolls Are in a Pack?
        </h2>
        <p>
          Enter rolls per pack from the multipack you buy. Purchase advice
          always rounds up to whole packs.
        </p>
      </section>

      <section id="supplies">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Toilet Paper Supplies
        </h2>
        <p>
          Use rolls-needed mode: people, usage, days, sheets/roll, rolls/pack.
          Optional safety stock expands the sheet target before rounding.
        </p>
      </section>

      <section id="duration">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Toilet Paper Stock Duration
        </h2>
        <p>
          Available sheets ÷ daily household use. Combine full rolls, partial
          fractions, and unopened packs without counting the same paper twice.
          Optional start date estimates a depletion day.
        </p>
      </section>

      <section id="7-days">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toilet Paper Is Needed for 7 Days?
        </h2>
        <p>
          One week of sheets = 7 × people × sheets/person/day. Convert with your
          roll size and round packs up.
        </p>
      </section>

      <section id="14-days">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toilet Paper Is Needed for 14 Days?
        </h2>
        <p>
          Example: 4 people × 20 sheets/day × 14 = 1,120 sheets → 6 rolls at 200
          sheets/roll.
        </p>
      </section>

      <section id="30-days">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toilet Paper Is Needed for 30 Days?
        </h2>
        <p>
          This tool’s “month” is a fixed 30-day block for consistent math—not
          calendar-month length.
        </p>
      </section>

      <section id="90-days">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toilet Paper Is Needed for 90 Days?
        </h2>
        <p>
          Triple a 30-day sheet total, then apply pack rounding and any reserve
          %. Storage space often limits emergency stock more than the formula.
        </p>
      </section>

      <section id="family-four">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toilet Paper Does a Family of Four Use?
        </h2>
        <p>
          At the average preset, four people use about 53.3 sheets/day (~1,600
          sheets per 30 days). Adjust Custom if your measured rate differs.
        </p>
      </section>

      <section id="large-families">
        <h2 className="text-lg font-semibold text-accent">
          Toilet Paper for Large Families
        </h2>
        <p>
          Linear scaling is a start; teenagers, guests, and bathroom counts can
          push usage higher—raise the preset or Custom rate rather than guessing
          roll counts alone.
        </p>
      </section>

      <section id="offices">
        <h2 className="text-lg font-semibold text-accent">
          Toilet Paper for Offices
        </h2>
        <p>
          Map expected occupants to people and prefer Custom usage from
          facilities experience. Duration mode helps size closet inventory
          between deliveries.
        </p>
      </section>

      <section id="schools">
        <h2 className="text-lg font-semibold text-accent">
          Toilet Paper for Schools
        </h2>
        <p>
          Peak daytime occupancy and visitor traffic dominate. Use shorter day
          windows with higher custom sheets/day rather than home presets.
        </p>
      </section>

      <section id="events">
        <h2 className="text-lg font-semibold text-accent">
          Toilet Paper for Events
        </h2>
        <p>
          Enter guest count and event length in days (or a fraction of a day via
          smaller day counts). Add safety stock for unpredictable peaks.
        </p>
      </section>

      <section id="camping">
        <h2 className="text-lg font-semibold text-accent">
          Toilet Paper for Camping
        </h2>
        <p>
          Compact rolls may have fewer sheets—enter the true count. Plan for the
          trip length plus a small reserve; leave-no-trace rules may apply.
        </p>
      </section>

      <section id="emergency">
        <h2 className="text-lg font-semibold text-accent">
          Toilet Paper for Emergency Preparedness
        </h2>
        <p>
          Choose a day target, run rolls-needed with reserve %, and store dry.
          Presets are planning aids, not official readiness standards.
        </p>
      </section>

      <section id="cost">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Toilet Paper Cost
        </h2>
        <p>
          Pack purchase cost = packs required × price per pack. Consumption cost
          (daily/monthly) multiplies sheets used by price per sheet and can
          differ from what you spend when buying whole packs.
        </p>
      </section>

      <section id="compare">
        <h2 className="text-lg font-semibold text-accent">
          How to Compare Toilet Paper Prices
        </h2>
        <p>
          Compare price per 100 sheets across products with different roll and
          pack sizes. Optional A/B mode estimates packs and totals for the same
          sheet demand.
        </p>
      </section>

      <section id="per-roll">
        <h2 className="text-lg font-semibold text-accent">
          Price Per Roll vs. Price Per Sheet
        </h2>
        <p>
          Price per roll ignores sheet count. Prefer price per 100 sheets when
          rolls differ. Sheet area comparisons need dimensions you supply
          yourself.
        </p>
      </section>

      <section id="roll-size">
        <h2 className="text-lg font-semibold text-accent">
          Why Roll Size Matters
        </h2>
        <p>
          Sheet demand is the true driver. Doubling sheets per roll halves rolls
          needed for the same preset—exactly why presets are sheet-normalized.
        </p>
      </section>

      <section id="ply">
        <h2 className="text-lg font-semibold text-accent">
          Toilet Paper Ply and Sheet Count
        </h2>
        <p>
          Higher ply can reduce sheets per use but is not auto-modeled. Capture
          the effect by lowering Custom sheets/day after you observe it.
        </p>
      </section>

      <section id="waste">
        <h2 className="text-lg font-semibold text-accent">
          Toilet Paper Waste Reduction
        </h2>
        <p>
          Buy closer to measured need, finish open packs, and avoid humidity
          damage that forces disposal.
        </p>
      </section>

      <section id="recycled">
        <h2 className="text-lg font-semibold text-accent">
          Recycled Toilet Paper
        </h2>
        <p>
          Recycled content can change fiber sourcing impacts. Verify claims on
          packaging or manufacturer reports rather than assuming a fixed savings
          factor.
        </p>
      </section>

      <section id="environment">
        <h2 className="text-lg font-semibold text-accent">
          Toilet Paper Production and Environmental Impact
        </h2>
        <p>
          Optional mass estimates use your grams-per-sheet input. Water and wood
          factors stay off unless you enter coefficients from a source you
          trust—this tool will not invent universal LCA numbers.
        </p>
      </section>

      <section id="overbuy">
        <h2 className="text-lg font-semibold text-accent">
          How to Avoid Overbuying Toilet Paper
        </h2>
        <p>
          Compare leftover sheets after pack rounding, keep safety stock modest,
          and re-run duration mode after inventory changes.
        </p>
      </section>

      <section id="planning">
        <h2 className="text-lg font-semibold text-accent">
          How to Plan Household Consumable Supplies
        </h2>
        <p>
          Track a few weeks of real use, lock a Custom rate, then schedule
          purchases around packs you prefer to buy.
        </p>
      </section>

      <section id="mistakes">
        <h2 className="text-lg font-semibold text-accent">
          Common Toilet Paper Estimation Mistakes
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Treating roll/month presets as fixed when roll sizes change.</li>
          <li>Double-counting packs and the rolls inside them.</li>
          <li>Buying fractional packs in mental math instead of rounding up.</li>
          <li>Confusing consumption cost with checkout cost for whole packs.</li>
          <li>Citing unverified environmental factors as facts.</li>
        </ul>
      </section>
    </article>
  );
}
