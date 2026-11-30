import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MEETING_COST_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function MeetingCostGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is-calc"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Meeting Cost Calculator?
      </h2>
      <p className={p}>
        A meeting cost calculator turns attendee compensation, meeting length,
        preparation time, and optional cash expenses into an estimated total.
        It answers “what does this gathering consume in paid time and extras?”
        rather than inventing ROI claims.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Does a Meeting Cost?
      </h2>
      <p className={p}>
        Cost rises with headcount, pay rates, and duration. A half-hour stand-up
        for ten people at $24/hour is about $120 in labor alone; the same group
        for an hour doubles that labor figure before prep or room fees.
      </p>

      <h2 id="why-matter" className={h2}>
        Why Meeting Costs Matter
      </h2>
      <p className={p}>
        Calendar time is paid capacity. Seeing a dollar estimate helps teams
        choose async updates, shorter agendas, or smaller invite lists when the
        expected outcome does not justify the burn.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Meeting Costs
      </h2>
      <p className={p}>
        1) Convert pay to hourly rates. 2) Multiply combined rates by meeting
        hours for labor. 3) Add preparation for the people who actually prep.
        4) Add cash expenses once (total or detailed, not both). 5) Sum for
        total meeting cost.
      </p>

      <h2 id="labor-formula" className={h2}>
        Meeting Labor Cost Formula
      </h2>
      <p className={p}>
        Average mode: <code>N × R × T</code> where N is attendees, R is average
        hourly pay, and T is hours. Individual mode:{' '}
        <code>T × Σ Rᵢ</code>. Example: 10 × 24 × 0.5 = 120.
      </p>

      <h2 id="avg-vs-ind" className={h2}>
        Average Salary vs. Individual Salary
      </h2>
      <p className={p}>
        Average mode is fast when roles are similar. Individual mode fits mixed
        seniority or contractors. Switching modes keeps your attendee rows so you
        can refine without retyping.
      </p>

      <h2 id="hourly-conv" className={h2}>
        Hourly Salary Conversion
      </h2>
      <p className={p}>
        Daily ÷ hours/day; weekly ÷ (days/week × hours/day); monthly × 12 ÷
        annual working hours; annual ÷ annual working hours. Defaults are 8, 5,
        and 52 (2,080 hours/year)—edit them to match your workplace.
      </p>

      <h2 id="annual-hourly" className={h2}>
        Annual Salary to Hourly Rate
      </h2>
      <p className={p}>
        <code>Hourly = Annual ÷ (hours/day × days/week × weeks/year)</code>. A
        $208,000 salary at 2,080 hours is $100/hour. This is an estimate for
        opportunity cost, not a payroll engine.
      </p>

      <h2 id="prep-costs" className={h2}>
        Meeting Preparation Costs
      </h2>
      <p className={p}>
        Prep cost is Σ (hourly rate × prep hours) for organizers or a chosen
        subset. Example: organizer at $30/hour for 45 minutes → $22.50. Do not
        assume every invitee spends the same prep time unless that is true.
      </p>

      <h2 id="hidden" className={h2}>
        Hidden Costs of Meetings
      </h2>
      <p className={p}>
        Context switching, late starts, follow-up docs, and unused invitees are
        easy to miss. Labor estimates capture calendar time; cash extras capture
        rooms, catering, and tools—still not every soft cost.
      </p>

      <h2 id="room-rental" className={h2}>
        Meeting Room Rental Costs
      </h2>
      <p className={p}>
        Enter venue fees under additional expenses. They are incremental cash
        outlays, unlike salary-based opportunity cost for salaried staff already
        on payroll.
      </p>

      <h2 id="one-vs-rec" className={h2}>
        One-Time vs. Recurring Meetings
      </h2>
      <p className={p}>
        One-time mode focuses on a single occurrence. Recurring mode multiplies
        cost per meeting by frequency so standing rituals show weekly, monthly
        (annual ÷ 12), and annual totals.
      </p>

      <h2 id="weekly" className={h2}>
        Weekly Meeting Cost
      </h2>
      <p className={p}>
        Weekly cost = cost per meeting × meetings per week. Three meetings at
        $200 each → $600/week.
      </p>

      <h2 id="monthly" className={h2}>
        Monthly Meeting Cost
      </h2>
      <p className={p}>
        This tool annualizes then divides by 12 so monthly is not confused with
        “weeks × 4.” That keeps weekly×52 and monthly figures internally
        consistent for planning.
      </p>

      <h2 id="annual" className={h2}>
        Annual Meeting Cost
      </h2>
      <p className={p}>
        For weekly cadence: weekly cost × working weeks/year. Example: $600 × 52
        = $31,200. For a yearly count: cost × meetings/year.
      </p>

      <h2 id="per-attendee" className={h2}>
        How to Calculate Meeting Cost Per Attendee
      </h2>
      <p className={p}>
        Divide total cost by attendee count when count &gt; 0. A $190 meeting
        with 10 people is $19 each—useful for invite hygiene, not billing.
      </p>

      <h2 id="per-minute" className={h2}>
        How to Calculate Cost Per Meeting Minute
      </h2>
      <p className={p}>
        Total cost ÷ minutes. Overruns raise this metric quickly when many people
        are present.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Meeting Costs
      </h2>
      <p className={p}>
        Cut attendees to decision-makers, timebox, publish agendas, prefer async
        status, and review standing meetings quarterly. Small cuts compound on
        recurring series.
      </p>

      <h2 id="efficiency" className={h2}>
        How to Improve Meeting Efficiency
      </h2>
      <p className={p}>
        Start on time, end early when done, assign owners, and compare planned
        vs. actual duration to see overrun labor—without treating dollars as a
        productivity score.
      </p>

      <h2 id="duration" className={h2}>
        Meeting Duration and Its Impact
      </h2>
      <p className={p}>
        Labor scales linearly with hours for a fixed invite list. Halving length
        roughly halves labor if rates stay the same.
      </p>

      <h2 id="size" className={h2}>
        Effects of Meeting Size
      </h2>
      <p className={p}>
        Each added person adds their hourly rate for the full duration. Large
        all-hands meetings are expensive even when short.
      </p>

      <h2 id="remote" className={h2}>
        Remote vs. In-Person Meeting Costs
      </h2>
      <p className={p}>
        Remote often removes room and travel cash costs; labor still depends on
        who is present and for how long. Software fees may replace venue fees.
      </p>

      <h2 id="compare" className={h2}>
        Meeting Cost Comparison
      </h2>
      <p className={p}>
        Savings = original − revised; percent = savings ÷ original × 100 when
        original &gt; 0. Example: 500 → 300 saves 200 (40%).
      </p>

      <h2 id="worth-it" className={h2}>
        When Are Meetings Worth the Cost?
      </h2>
      <p className={p}>
        When live discussion unlocks a decision, reduces risk, or aligns work that
        email cannot. Cost is a filter, not a substitute for judgment about
        outcomes.
      </p>

      <h2 id="examples" className={h2}>
        Meeting Cost Calculation Examples
      </h2>
      <p className={p}>
        Basic: 10 × $24 × 0.5 h = $120. One hour: 8 × $35 = $280. Individual
        rates 20+30+40+50 for 2 h = $280. Prep $30 × 0.75 h = $22.50. Total
        120+20+50 = $190. Recurring $200 × 3 × 52 = $31,200/year.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Meeting Cost Calculation Mistakes
      </h2>
      <p className={p}>
        Double-counting total and detailed expenses, assuming everyone preps,
        mixing weeks×4 with annual÷12, treating opportunity cost as cash burn,
        or dividing by zero attendees.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Meeting Cost Calculator
      </h2>
      <p className={p}>
        Choose one-time or recurring, average or individual salaries, set
        duration and prep, add expenses in one mode only, then read the
        breakdown. Optional tools compare scenarios, analyze overruns, and run a
        live labor timer.
      </p>

      <h2 id="cost-vs-value" className={h2}>
        Meeting Cost vs. Meeting Value
      </h2>
      <p className={p}>
        Cost measures resource use. Value is the decision quality or progress
        gained. A cheap meeting can still waste time; an expensive one can be
        justified by a clear outcome.
      </p>

      <h2 id="productivity" className={h2}>
        Meetings and Employee Productivity
      </h2>
      <p className={p}>
        Time in meetings displaces focused work. Tracking cost makes that trade
        visible, but dollar totals do not measure engagement or output quality.
      </p>

      <h2 id="budget" className={h2}>
        How to Estimate a Meeting Budget
      </h2>
      <p className={p}>
        Model a typical occurrence, multiply by planned frequency, and add known
        venue or tooling fees. Revisit assumptions when headcount or length
        changes.
      </p>

      <h2 id="mc-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...MEETING_COST_FAQS]} />
      </div>
    </article>
  );
}
