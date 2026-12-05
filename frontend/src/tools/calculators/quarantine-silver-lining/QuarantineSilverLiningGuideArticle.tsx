import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { QUARANTINE_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function QuarantineSilverLiningGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is the Quarantine Silver Lining Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators educational tool for estimating commute time, costs,
        and emissions that might be avoided during remote work or a historical
        lockdown window. It does not claim lockdowns were “worth it,” and it does
        not provide medical advice.
      </p>

      <h2 id="how-works" className={h2}>
        How Does the Calculator Work?
      </h2>
      <pre className={pre}>{`Duration days = value × unit (week=7; month=365.2425/12; year=365.2425)
Avoided commute days = duration days × days/week / 7
Time saved = round-trip minutes × avoided days
Distance avoided = one-way km × 2 × avoided days
CO₂ (kg) ≈ distance × g/km / 1000  (or fuel × kg CO₂/L)
Net money = avoided commute costs − home extras × duration days`}</pre>

      <h2 id="time" className={h2}>
        How to Calculate Commuting Time Avoided
      </h2>
      <p className={p}>
        Use round-trip daily minutes, not one-way. Multiply by the average number
        of avoided commute days in the period.
      </p>

      <h2 id="money" className={h2}>
        How to Estimate Transportation Cost Savings
      </h2>
      <p className={p}>
        Sum daily parking, tolls, tickets, and other commute costs times avoided
        days, plus optional fuel cost if consumption and price are entered.
      </p>

      <h2 id="fuel" className={h2}>
        How to Calculate Potential Fuel Savings
      </h2>
      <p className={p}>
        Fuel liters ≈ avoided km × L/100 km, optionally scaled by a labeled
        congestion multiplier. Multiply by your fuel price for cost savings.
      </p>

      <h2 id="co2" className={h2}>
        How to Estimate CO₂ Emissions Avoided
      </h2>
      <p className={p}>
        Prefer a custom grams-per-km factor. Fuel-based fallbacks use approximate
        kg CO₂ per liter. Electric vehicles are modeled as zero tailpipe CO₂ here;
        grid emissions are not fully included.
      </p>

      <h2 id="remote" className={h2}>
        Remote Work and Reduced Commuting
      </h2>
      <p className={p}>
        Remote and hybrid schedules can cut commute frequency. Employer policy,
        job type, and caregiving duties still shape what is possible.
      </p>

      <h2 id="time-home" className={h2}>
        Why Working From Home May Save Time
      </h2>
      <p className={p}>
        Skipping traffic recovers clock time for some people. That time is not
        automatically restful or productive.
      </p>

      <h2 id="home-costs" className={h2}>
        Possible Additional Costs of Working From Home
      </h2>
      <p className={p}>
        Electricity, heating/cooling, internet upgrades, and equipment can raise
        household bills. Enter daily extras so net savings can go negative when
        appropriate.
      </p>

      <h2 id="env" className={h2}>
        Potential Environmental Benefits
      </h2>
      <p className={p}>
        Fewer car-kilometers can reduce tailpipe CO₂ in simple models. Broader
        footprints depend on home energy and other travel.
      </p>

      <h2 id="limits-em" className={h2}>
        Limitations of Emissions Estimates
      </h2>
      <p className={p}>
        Factors are approximate averages. Production year alone cannot determine
        true emissions.
      </p>

      <h2 id="activities" className={h2}>
        Healthy Ways to Spend Free Time at Home
      </h2>
      <ul className={ul}>
        <li>Short outdoor walks where allowed and safe.</li>
        <li>Stretching or home exercise matched to ability.</li>
        <li>Cooking simple meals and keeping regular sleep.</li>
        <li>Creative hobbies without over-scheduling.</li>
      </ul>

      <h2 id="learning" className={h2}>
        Remote Learning Opportunities
      </h2>
      <p className={p}>
        Online courses can help some learners; others face device, bandwidth, or
        quiet-space barriers. Access is unequal.
      </p>

      <h2 id="social" className={h2}>
        Maintaining Social Connections
      </h2>
      <p className={p}>
        Calls and messages help, but they do not replace every in-person need.
        Loneliness was a major reported harm during many lockdowns.
      </p>

      <h2 id="exercise" className={h2}>
        Exercise and Physical Well-Being
      </h2>
      <p className={p}>
        Movement supports health for many people. Adapt intensity to medical
        guidance—this page is not clinical advice.
      </p>

      <h2 id="mental" className={h2}>
        Mental Health Considerations During Isolation
      </h2>
      <p className={p}>
        Anxiety, grief, and stress rose for many households. Seek professional
        help when needed; a commute calculator cannot assess mental health.
      </p>

      <h2 id="history" className={h2}>
        Historical Context of Pandemic Lockdowns
      </h2>
      <p className={p}>
        During COVID-19 and other emergencies, governments used varied
        restrictions. Experiences differed by country, job, housing, and health
        status.
      </p>

      <h2 id="differ" className={h2}>
        Why Lockdown Effects Differ Between Individuals
      </h2>
      <p className={p}>
        Essential workers, crowded housing, caregiving, disability, and income
        all changed outcomes. A single “silver lining” narrative is incomplete.
      </p>

      <h2 id="terms" className={h2}>
        Quarantine, Isolation, and Remote Work
      </h2>
      <p className={p}>
        These terms are often mixed in casual speech. Use local legal definitions
        when precision matters.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of This Calculator
      </h2>
      <p className={p}>
        It models only the commute-related inputs you provide. It ignores
        morbidity, mortality, education disruption, business closures, and many
        other real costs.
      </p>

      <h2 id="q-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...QUARANTINE_FAQS]} />
      </div>
    </article>
  );
}
