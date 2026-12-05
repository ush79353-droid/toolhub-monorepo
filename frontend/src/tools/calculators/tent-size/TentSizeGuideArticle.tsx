import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TENT_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function TentSizeGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Tent Size Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planning tool that estimates event tent floor area
        from guest count, seating style, service stations, and optional extras
        such as dance floors or stages.
      </p>

      <h2 id="why" className={h2}>
        Why Tent Sizing Matters
      </h2>
      <p className={p}>
        Undersized tents feel crowded and can block egress; oversized tents waste
        budget and heat. A transparent area build-up helps conversations with
        rental companies.
      </p>

      <h2 id="choose" className={h2}>
        How to Choose the Right Tent Size
      </h2>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-muted-foreground">
        <li>Pick a seating style and guest count.</li>
        <li>Add bars, buffets, and waiter stations.</li>
        <li>Include dance floor, stage, and other zones you truly need.</li>
        <li>Apply a small contingency if furniture is unknown.</li>
        <li>Compare required area to example tent dimensions—then verify layout.</li>
      </ol>

      <h2 id="per-guest" className={h2}>
        Tent Area Per Guest
      </h2>
      <p className={p}>
        Planning factors commonly range from about 7 sq ft (standing cocktail) to
        20 sq ft (conference). Defaults here are editable labels, not occupancy
        law.
      </p>

      <h2 id="theater" className={h2}>
        Theater-Style Seating
      </h2>
      <p className={p}>
        Rows facing a focal point. Default planning: 8 sq ft per guest.
      </p>

      <h2 id="banquet" className={h2}>
        Banquet-Style Seating
      </h2>
      <p className={p}>
        Dining tables with service space. Default planning: 12 sq ft per guest.
      </p>

      <h2 id="cocktail" className={h2}>
        Cocktail Reception Layouts
      </h2>
      <p className={p}>
        Mostly standing with limited seating. Default planning: 7 sq ft per guest.
      </p>

      <h2 id="classroom" className={h2}>
        Classroom Seating
      </h2>
      <p className={p}>
        Tables facing forward for notes or meals. Default planning: 15 sq ft per
        guest.
      </p>

      <h2 id="conference" className={h2}>
        Conference Seating
      </h2>
      <p className={p}>
        Boardroom or hollow-square styles need more circulation. Default
        planning: 20 sq ft per guest.
      </p>

      <h2 id="tables" className={h2}>
        Rectangular vs Round Dining Tables
      </h2>
      <p className={p}>
        Rectangular dining default here is 10 sq ft per guest. Round banquet
        tables often behave closer to the banquet factor—override as needed.
      </p>

      <h2 id="weddings" className={h2}>
        Tent Size for Weddings
      </h2>
      <p className={p}>
        Plan for dinner seating plus dance floor, cake/photo areas, and bars.
        Head tables and sweetheart setups also consume floor.
      </p>

      <h2 id="parties" className={h2}>
        Tent Size for Birthday Parties
      </h2>
      <p className={p}>
        Guest mix and kids’ play space vary widely—use cocktail or banquet
        defaults and add a custom zone for activities.
      </p>

      <h2 id="corporate" className={h2}>
        Tent Size for Corporate Gatherings
      </h2>
      <p className={p}>
        Mix theater or classroom for program time with banquet for meals; run
        both scenarios if the agenda shifts.
      </p>

      <h2 id="dinners" className={h2}>
        Tent Size for Outdoor Dinners
      </h2>
      <p className={p}>
        Banquet factors plus buffet/bar footprints are a solid starting point;
        wind and flooring may change usable area.
      </p>

      <h2 id="dance" className={h2}>
        Dance Floor Requirements
      </h2>
      <p className={p}>
        Size by dimensions or by estimated dancers × sq ft per dancer. Not
        everyone dances simultaneously.
      </p>

      <h2 id="stage" className={h2}>
        Stage Requirements
      </h2>
      <p className={p}>
        Stage area = length × width. Leave wing space if performers enter from
        the side.
      </p>

      <h2 id="buffet" className={h2}>
        Buffet Station Requirements
      </h2>
      <p className={p}>
        Default 100 sq ft per station includes working and guest approach space—
        adjust for double-sided lines.
      </p>

      <h2 id="bar" className={h2}>
        Bar and Service Area Requirements
      </h2>
      <p className={p}>
        Default 100 sq ft per bar is a planning placeholder. Mobile carts need
        less; full bars with ice wells need more.
      </p>

      <h2 id="waiter" className={h2}>
        Catering and Waiter Stations
      </h2>
      <p className={p}>
        Default 20 sq ft per waiter station covers tray landing and quick
        staging—confirm with your caterer.
      </p>

      <h2 id="density" className={h2}>
        Seating Density and Guest Comfort
      </h2>
      <p className={p}>
        Higher density saves tent cost but reduces comfort and accessibility.
        Prefer slightly more space for long events.
      </p>

      <h2 id="safety" className={h2}>
        Tent Size Safety Considerations
      </h2>
      <p className={p}>
        Anchoring, wind ratings, flame certification, and electrical loads are
        outside this calculator—discuss them with licensed installers.
      </p>

      <h2 id="access" className={h2}>
        Accessible Circulation Routes
      </h2>
      <p className={p}>
        Wheelchair routes and clear paths may require extra width beyond generic
        per-guest factors—raise contingency when unsure.
      </p>

      <h2 id="exits" className={h2}>
        Emergency Exits
      </h2>
      <p className={p}>
        Exit counts and widths follow local rules. Area alone does not prove
        compliance.
      </p>

      <h2 id="weather" className={h2}>
        Weather Considerations
      </h2>
      <p className={p}>
        Sidewalls, heaters, and flooring change usable interior space and guest
        comfort; plan power and drainage with the site owner.
      </p>

      <h2 id="site" className={h2}>
        Site Measurements and Tent Installation
      </h2>
      <p className={p}>
        Measure clear, level ground; mark underground utilities; confirm delivery
        access for stakes or water barrels.
      </p>

      <h2 id="convert" className={h2}>
        Tent Size Conversion Between Feet and Meters
      </h2>
      <pre className={pre}>{`1 ft = 0.3048 m
1 sq ft = 0.09290304 m²
1 m² ≈ 10.7639104167 sq ft`}</pre>

      <h2 id="table" className={h2}>
        Standard Tent Size Reference Table
      </h2>
      <p className={p}>
        Example catalog used by this tool includes 10×10 through 40×100 ft
        footprints. Labels are illustrations—not guaranteed stock.
      </p>

      <h2 id="manual" className={h2}>
        How to Calculate Tent Area Manually
      </h2>
      <pre className={pre}>{`Guest area = guests × sq ft per guest
Service = bars×bar_ft² + buffets×buffet_ft² + waiters×waiter_ft²
Additional = dance + stage + DJ + photo + entrance + custom
Total = (guest + service + additional) × (1 + contingency%/100)`}</pre>

      <h2 id="example" className={h2}>
        Example Tent Calculations
      </h2>
      <p className={p}>
        50 banquet guests × 12 sq ft = 600; plus 100+100+20 service = 820 sq ft
        total. Smallest listed example tent that fits: 30×30 ft (900 sq ft).
      </p>

      <h2 id="limits" className={h2}>
        Calculator Assumptions and Limitations
      </h2>
      <ul className={ul}>
        <li>Internal math uses square feet; displays convert for convenience.</li>
        <li>Recommendations ignore pole locations and irregular sites.</li>
        <li>Not a substitute for professional layout or permit review.</li>
      </ul>

      <h2 id="tent-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TENT_FAQS]} />
      </div>
    </article>
  );
}
