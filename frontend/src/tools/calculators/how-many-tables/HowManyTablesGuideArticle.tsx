import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HOW_MANY_TABLES_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function HowManyTablesGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a How Many Tables Calculator?
      </h2>
      <p className={p}>
        Estimate how many people fit at rectangular or round tables, how many
        tables you need for a guest list, and approximate dimensions for a target
        seat count. Omega Calculators also supports mixed inventories, optional
        rental budgets, and preliminary venue footprints.
      </p>

      <h2 id="rect-people" className={h2}>
        How Many People Can Sit at a Rectangular Table?
      </h2>
      <p className={p}>
        Seats per long side = ⌊length ÷ space per person⌋. Multiply by accessible
        long sides, then add end seats if those ends are open. Corners are not
        double-counted when you use long-side floor division plus discrete end
        seats.
      </p>

      <h2 id="round-people" className={h2}>
        How Many People Can Sit at a Round Table?
      </h2>
      <p className={p}>
        Circumference C = πD. Seats = ⌊C ÷ space per person⌋. Treat this as a
        geometric estimate—chairs and place settings can reduce practical counts.
      </p>

      <h2 id="how-capacity" className={h2}>
        How to Calculate Table Seating Capacity
      </h2>
      <p className={p}>
        Convert all lengths to centimeters, apply the rectangular or round
        formula, and keep people as whole numbers with Math.floor. Comfort
        presets (50 / 60 / 75 cm) are editable planning assumptions.
      </p>

      <h2 id="wedding" className={h2}>
        How Many Tables Are Needed for a Wedding?
      </h2>
      <p className={p}>
        Tables needed = ⌈guests ÷ seats per table⌉. Add reserved seats per table
        if you keep empty places. Event type labels do not change the math unless
        you change the inputs.
      </p>

      <h2 id="guests-50" className={h2}>
        How Many Tables Are Needed for 50 Guests?
      </h2>
      <p className={p}>
        At 8 seats/table → ⌈50/8⌉ = 7 tables (56 seats). At 10/table → 5 tables.
      </p>

      <h2 id="guests-100" className={h2}>
        How Many Tables Are Needed for 100 Guests?
      </h2>
      <p className={p}>
        At 8/table → 13 tables (104 seats, 4 unused). At 10/table → 10 tables.
      </p>

      <h2 id="guests-150" className={h2}>
        How Many Tables Are Needed for 150 Guests?
      </h2>
      <p className={p}>
        At 8/table → 19; at 10/table → 15. Mixed fleets: sum each group’s
        quantity × seats.
      </p>

      <h2 id="guests-200" className={h2}>
        How Many Tables Are Needed for 200 Guests?
      </h2>
      <p className={p}>
        At 8/table → 25; at 10/table → 20. Check unused seats and occupancy after
        rounding up whole tables.
      </p>

      <h2 id="standard-dims" className={h2}>
        Standard Dining Table Dimensions
      </h2>
      <p className={p}>
        Common banquet rectangles include 6 ft and 8 ft lengths; round banquet
        tables often fall near 60–72 in. Always measure your actual furniture.
      </p>

      <h2 id="round-sizes" className={h2}>
        Round Table Sizes Explained
      </h2>
      <p className={p}>
        Larger diameters increase circumference linearly. Capacity jumps in
        whole seats when πD crosses another multiple of your spacing.
      </p>

      <h2 id="rect-sizes" className={h2}>
        Rectangular Table Sizes Explained
      </h2>
      <p className={p}>
        Length drives long-side seats; width mainly influences place settings and
        aisle clearances in layout planning.
      </p>

      <h2 id="space-person" className={h2}>
        How Much Space Does Each Person Need?
      </h2>
      <p className={p}>
        Compact ~50 cm, standard ~60 cm, spacious ~75 cm are common planning
        buckets. They are not mandatory codes—adjust for your chairs and service
        style.
      </p>

      <h2 id="comfort" className={h2}>
        Comfortable Seating Arrangements
      </h2>
      <p className={p}>
        Wider spacing lowers capacity but improves elbow room. Switch presets to
        see capacity update instantly.
      </p>

      <h2 id="reception" className={h2}>
        Planning Wedding Reception Tables
      </h2>
      <p className={p}>
        Combine guest count, reserved seats, and available inventory. Use mixed
        mode when round and rectangular tables share the room.
      </p>

      <h2 id="restaurant" className={h2}>
        Restaurant Seating Layouts
      </h2>
      <p className={p}>
        Restaurants often mix two-tops and four-tops. Enter each size as its own
        group rather than forcing one average table.
      </p>

      <h2 id="banquet" className={h2}>
        Banquet Seating Arrangements
      </h2>
      <p className={p}>
        Banquets favor uniform rounds or long banquet tables. Calculate capacity
        first, then apply clearance footprints only as a coarse area screen.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Calculator
      </h2>
      <p className={p}>
        Choose seating capacity, tables needed, reverse size, or mixed plan.
        Enter dimensions and spacing, review the SVG diagram, then optionally open
        rental or venue sections. Copy or share the summary when ready.
      </p>

      <h2 id="ex-rect-8" className={h2}>
        Example: Eight-Seater Rectangular Table
      </h2>
      <p className={p}>
        Length 240 cm, space 60 cm, two long sides, no ends → 4 × 2 = 8 seats.
      </p>

      <h2 id="ex-round-8" className={h2}>
        Example: Eight-Seater Round Table
      </h2>
      <p className={p}>
        Required diameter ≈ (8 × 60) / π ≈ 152.8 cm. A 180 cm table at 60 cm
        spacing seats about 9.
      </p>

      <h2 id="round-vs-rect" className={h2}>
        Choosing Between Round and Rectangular Tables
      </h2>
      <p className={p}>
        Compare seats, unused places after guest ceil, rental cost, and
        footprint—not a single “best” shape for every event.
      </p>

      <h2 id="rental" className={h2}>
        Table Rental Budget Planning
      </h2>
      <p className={p}>
        Cost = tables × rate + chairs × rate + fees − discount + tax. Currency is
        denomination-only in this tool.
      </p>

      <h2 id="spacing" className={h2}>
        Planning Space Between Tables
      </h2>
      <p className={p}>
        Footprint = (L+2c)×(W+2c) or π(r+c)². Summing footprints is not a
        compliance certificate for exits, aisles, or accessibility.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Table Seating Mistakes
      </h2>
      <p className={p}>
        Using fractional people, forgetting unit conversion, double-counting
        corners, inventing market averages, and treating area math as a fire-code
        approval.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc space-y-1 pl-5`}>
        <li>
          <Link
            href="/tools/balloon-arch-calculator"
            className="text-primary underline"
          >
            Balloon Arch Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/tablecloth-size-calculator"
            className="text-primary underline"
          >
            Tablecloth Size Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/circle-skirt-calculator"
            className="text-primary underline"
          >
            Circle Skirt Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/budget-calculator" className="text-primary underline">
            Budget Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/wedding-budget-calculator"
            className="text-primary underline"
          >
            Wedding Budget Calculator
          </Link>
        </li>
      </ul>

      <h2 id="how-many-tables-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...HOW_MANY_TABLES_FAQS]} />
      </div>
    </article>
  );
}
