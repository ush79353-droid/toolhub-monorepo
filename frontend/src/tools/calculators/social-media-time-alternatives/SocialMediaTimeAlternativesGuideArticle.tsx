import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SOCIAL_MEDIA_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function SocialMediaTimeAlternativesGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is the Social Media Time Alternatives Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planning tool that estimates how daily social media
        habits add up over a chosen period and explores what you could do with a
        share of that time—without shaming normal social use.
      </p>

      <h2 id="how-works" className={h2}>
        How Does the Calculator Work?
      </h2>
      <pre className={pre}>{`Daily minutes = checks × minutes/check  (or direct daily minutes)
Period days = value × unit (week=7; month=365.2425/12; year=365.2425)
Total minutes = daily × period days
Reclaimed = total × reduction% / 100
Activity minutes = reclaimed × allocation% / 100`}</pre>

      <h2 id="calc-usage" className={h2}>
        How to Calculate Social Media Usage
      </h2>
      <p className={p}>
        Use check-in mode when many short opens dominate, or paste daily minutes
        from a screen-time report in direct mode. Do not mix conflicting active
        values—only one mode drives the result.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Time Do People Spend on Social Media?
      </h2>
      <p className={p}>
        Published averages vary by country, age, and platform. Your own logs beat
        headlines. This tool scales whatever daily figure you provide.
      </p>

      <h2 id="screen" className={h2}>
        Understanding Screen Time
      </h2>
      <p className={p}>
        Total screen time includes messaging, work, maps, and video. Social media
        time is a subset. Confusing the two overstates or understates the habit
        you mean to change.
      </p>

      <h2 id="checkins" className={h2}>
        Social Media Check-Ins and Daily Habits
      </h2>
      <p className={p}>
        Frequent micro-checks can quietly exceed a few intentional sessions.
        Counting opens × average duration makes that pattern visible.
      </p>

      <h2 id="measure" className={h2}>
        How to Measure Actual Screen Time
      </h2>
      <ul className={ul}>
        <li>Use OS screen-time or digital wellbeing reports.</li>
        <li>Filter to social apps when possible.</li>
        <li>Track a typical week, not a single outlier day.</li>
      </ul>

      <h2 id="goals" className={h2}>
        How to Set Realistic Reduction Goals
      </h2>
      <p className={p}>
        Modest, durable cuts beat extreme bans that rebound. Keep valued uses
        (family chats, communities, learning) and trim mindless scrolling first.
      </p>

      <h2 id="intentional" className={h2}>
        Benefits of Intentional Social Media Use
      </h2>
      <p className={p}>
        Intention means opening with a purpose and leaving when done—preserving
        connection while reducing autopilot use.
      </p>

      <h2 id="downsides" className={h2}>
        Potential Downsides of Excessive Screen Time
      </h2>
      <p className={p}>
        Some people notice sleep disruption, distraction, or less time for
        offline priorities. Experiences differ; this is not a clinical diagnosis
        tool.
      </p>

      <h2 id="not-waste" className={h2}>
        Is Social Media Always a Waste of Time?
      </h2>
      <p className={p}>
        No. Platforms can support friendship, mutual aid, creativity, news, and
        careers. Opportunity cost is about trade-offs, not moral failure.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Unnecessary Scrolling
      </h2>
      <ul className={ul}>
        <li>Batch checks instead of continuous refresh.</li>
        <li>Remove infinite-scroll apps from the home screen.</li>
        <li>Turn off non-essential notifications.</li>
        <li>Decide the next action before unlocking the phone.</li>
      </ul>

      <h2 id="habits" className={h2}>
        How to Build Healthier Digital Habits
      </h2>
      <p className={p}>
        Pair limits with a ready alternative. Empty time often snaps back to old
        apps; a book, walk, or practice session needs a low-friction start.
      </p>

      <h2 id="reading" className={h2}>
        Reading Instead of Scrolling
      </h2>
      <p className={p}>
        Reading estimates use words per minute and book length assumptions.
        Comprehension and content difficulty change real progress.
      </p>

      <h2 id="exercise" className={h2}>
        Using Extra Time for Exercise
      </h2>
      <p className={p}>
        Fitness hours and MET-based calories are approximate. Suitability varies;
        seek professional advice for health conditions. No guaranteed weight
        loss.
      </p>

      <h2 id="language" className={h2}>
        Learning Another Language
      </h2>
      <p className={p}>
        Study hours help track effort toward a goal. Fluency needs practice
        quality, feedback, and time—not hours alone.
      </p>

      <h2 id="music" className={h2}>
        Practicing Music
      </h2>
      <p className={p}>
        Guitar (or any instrument) practice hours estimate sessions available.
        Skill still depends on deliberate practice, not stopwatch totals.
      </p>

      <h2 id="projects" className={h2}>
        Working on Personal Projects
      </h2>
      <p className={p}>
        Project-hour equivalents show capacity, not completion. Scope, energy,
        and interruptions matter.
      </p>

      <h2 id="family" className={h2}>
        Spending More Time with Family
      </h2>
      <p className={p}>
        Use the custom activity slot for family time, shared meals, or play.
        Presence quality beats minute counting.
      </p>

      <h2 id="skills" className={h2}>
        Developing New Skills
      </h2>
      <p className={p}>
        Reclaimed blocks can fund courses, portfolios, or hobbies—schedule them
        like appointments so they survive busy weeks.
      </p>

      <h2 id="wellbeing" className={h2}>
        Digital Well-Being and Balanced Screen Time
      </h2>
      <p className={p}>
        Balance includes rest and entertainment. Not every reclaimed minute must
        be “productive.”
      </p>

      <h2 id="expectations" className={h2}>
        How to Avoid Unrealistic Productivity Expectations
      </h2>
      <p className={p}>
        A year of theoretical books or project hours is an upper bound. Life
        has sick days, caregiving, and downtime—plan gently.
      </p>

      <h2 id="opportunity" className={h2}>
        Understanding Opportunity Cost
      </h2>
      <p className={p}>
        Opportunity cost is what you forgo by choosing one use of time over
        another. Naming alternatives makes trade-offs concrete without demanding
        perfection.
      </p>

      <h2 id="routine" className={h2}>
        How to Create a Sustainable Digital Routine
      </h2>
      <p className={p}>
        Review weekly, keep social uses you value, protect sleep, and adjust
        reduction targets when stress rises instead of abandoning the plan.
      </p>

      <h2 id="limits" className={h2}>
        Calculator Assumptions and Limitations
      </h2>
      <ul className={ul}>
        <li>Average month/year day counts (365.2425) are calendar approximations.</li>
        <li>Allocations must not exceed 100% of reclaimed time.</li>
        <li>Activity outcomes are illustrative models, not guarantees.</li>
        <li>No personal usage data is stored by this calculator.</li>
      </ul>

      <h2 id="sm-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SOCIAL_MEDIA_FAQS]} />
      </div>
    </article>
  );
}
