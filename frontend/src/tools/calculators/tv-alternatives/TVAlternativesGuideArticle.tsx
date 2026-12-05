import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TV_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function TVAlternativesGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a TV Alternatives Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planning tool that estimates how TV hours add up,
        how much time a reduction might free, and illustrative ways to spend that
        time on movement, reading, or learning—without treating TV as inherently
        bad.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Time Do People Spend Watching TV?
      </h2>
      <p className={p}>
        Averages vary by country and age. Your own logs beat headlines—enter the
        hours and days that match your week.
      </p>

      <h2 id="weekly" className={h2}>
        How to Calculate Weekly TV Time
      </h2>
      <pre className={pre}>{`Weekly TV hours = daily hours × days per week`}</pre>

      <h2 id="reclaim" className={h2}>
        How Much Time Can You Reclaim?
      </h2>
      <pre className={pre}>{`Stop: reclaim = weekly TV
Hours: reclaim = hours cut × viewing days (capped at weekly TV)
Percent: reclaim = weekly TV × % / 100
Yearly ≈ weekly reclaim × 52`}</pre>

      <h2 id="benefits" className={h2}>
        Benefits of Reducing Screen Time
      </h2>
      <p className={p}>
        Some people notice more time for sleep, hobbies, or movement. Others keep
        intentional shows. Benefits are personal, not guaranteed.
      </p>

      <h2 id="cycling" className={h2}>
        Cycling Instead of Watching TV
      </h2>
      <p className={p}>
        Cycling estimates use approximate MET presets for leisure, moderate, and
        vigorous efforts.
      </p>

      <h2 id="walking" className={h2}>
        Walking Instead of Watching TV
      </h2>
      <p className={p}>
        Walking presets cover slow, normal, and brisk paces with documented
        approximate METs.
      </p>

      <h2 id="jogging" className={h2}>
        Jogging and Running Alternatives
      </h2>
      <p className={p}>
        Higher-intensity presets raise estimated energy expenditure. Match
        intensity to fitness and medical guidance.
      </p>

      <h2 id="calories" className={h2}>
        How Exercise Calories Are Estimated
      </h2>
      <pre className={pre}>{`Gross kcal ≈ MET × weight(kg) × hours
Incremental kcal ≈ (activity MET − ~1.3 TV MET) × kg × hours`}</pre>

      <h2 id="met" className={h2}>
        Understanding MET Values
      </h2>
      <p className={p}>
        A MET (metabolic equivalent) roughly compares activity intensity to
        resting metabolism. Published tables differ slightly by source.
      </p>

      <h2 id="approx" className={h2}>
        Why Calorie Estimates Are Approximate
      </h2>
      <p className={p}>
        Body composition, terrain, temperature, and form change real burn.
        Numbers here are planning aids.
      </p>

      <h2 id="health" className={h2}>
        Physical Activity and Health
      </h2>
      <p className={p}>
        Many studies associate regular activity with better population health
        markers. That is not an individual longevity forecast—this tool does not
        compute “extra years of life.”
      </p>

      <h2 id="reading" className={h2}>
        Reading Instead of Watching TV
      </h2>
      <p className={p}>
        Convert reclaimed hours to minutes, multiply by words per minute, then
        derive pages and book equivalents.
      </p>

      <h2 id="books" className={h2}>
        How Many Books Could You Read?
      </h2>
      <p className={p}>
        Example: 21 reclaimed hours/week all year at 200 WPM, 250 words/page, 240
        pages/book ≈ 218 average-length books—if every hour is actually spent
        reading.
      </p>

      <h2 id="habit" className={h2}>
        Building a Daily Reading Habit
      </h2>
      <p className={p}>
        Smaller daily slots often stick better than ambitious yearly totals.
      </p>

      <h2 id="learning" className={h2}>
        Learning Something New
      </h2>
      <p className={p}>
        Divide yearly learning hours by hours-per-project for an illustrative
        project count—not guaranteed skill mastery.
      </p>

      <h2 id="learn-time" className={h2}>
        How to Estimate Learning Time
      </h2>
      <p className={p}>
        Pick a project size you believe (for example 40 hours), then scale with
        reclaimed hours.
      </p>

      <h2 id="rest" className={h2}>
        Productive vs Restorative Free Time
      </h2>
      <p className={p}>
        Not every reclaimed hour must be “productive.” Rest and entertainment can
        be healthy choices.
      </p>

      <h2 id="enjoy" className={h2}>
        Choosing Activities You Enjoy
      </h2>
      <p className={p}>
        Sustainable swaps beat punishing schedules. Prefer activities you will
        actually do.
      </p>

      <h2 id="schedule" className={h2}>
        Building a Sustainable Weekly Schedule
      </h2>
      <p className={p}>
        Use Allocate mode to split hours, leave some unallocated, and revisit
        weekly.
      </p>

      <h2 id="gradual" className={h2}>
        How to Reduce TV Watching Gradually
      </h2>
      <ul className={ul}>
        <li>Start with a modest percentage cut.</li>
        <li>Keep intentional shows you value.</li>
        <li>Pre-plan the replacement activity.</li>
      </ul>

      <h2 id="balance" className={h2}>
        Balancing Entertainment and Physical Activity
      </h2>
      <p className={p}>
        Movement and media can coexist—batch shows after a walk, or keep one
        dedicated viewing night.
      </p>

      <h2 id="allocation" className={h2}>
        Understanding Time Allocation
      </h2>
      <p className={p}>
        Explore mode compares full-reclaim scenarios. Allocate mode splits the
        same pool so hours are not double-counted.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of the Calculator
      </h2>
      <ul className={ul}>
        <li>52-week year model for monthly/yearly scaling.</li>
        <li>MET and 7,700 kcal/kg figures are illustrative.</li>
        <li>No individual longevity prediction.</li>
        <li>No personal TV logs are stored by this tool.</li>
      </ul>

      <h2 id="tv-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TV_FAQS]} />
      </div>
    </article>
  );
}
