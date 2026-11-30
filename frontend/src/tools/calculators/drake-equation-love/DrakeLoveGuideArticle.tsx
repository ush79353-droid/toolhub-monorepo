import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DRAKE_LOVE_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function DrakeLoveGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is the Drake Equation for Love?
      </h2>
      <p className={p}>
        A lighthearted analogy that multiplies a population by successive
        “filters” (age band, preference share, availability, mutual interest,
        lifestyle, values, and other factors) to produce an illustrative expected
        count of potentially compatible people.
      </p>

      <h2 id="how-works" className={h2}>
        How Does the Drake Equation for Love Work?
      </h2>
      <p className={p}>
        You supply every fraction. The calculator multiplies them, shows a funnel
        of remaining people after each stage, and optionally compares scenarios or
        an encounter probability. Nothing is scraped from your device location.
      </p>

      <h2 id="original" className={h2}>
        The Original Drake Equation
      </h2>
      <p className={p}>
        Frank Drake proposed a product of astronomical and sociological factors
        to estimate how many detectable civilizations might exist in the Milky
        Way. It organizes uncertainty; it does not prove a census of aliens.
      </p>

      <h2 id="differs" className={h2}>
        How the Love Equation Differs from the Original
      </h2>
      <p className={p}>
        Here the “galaxy” is a human population you enter, and the factors are
        dating assumptions. The spirit—transparent multiplication of uncertain
        terms—is shared; the domain is not science of romance.
      </p>

      <h2 id="formula" className={h2}>
        Drake Equation for Love Formula
      </h2>
      <p className={p}>
        N = P × A × G × R × M × L × V × C, with each letter a fraction from 0 to
        1 (entered as 0–100% in the form).
      </p>

      <h2 id="variables" className={h2}>
        Understanding Each Formula Variable
      </h2>
      <ul className={ul}>
        <li>P — population of the labeled area</li>
        <li>A — age-eligibility fraction</li>
        <li>G — gender-preference demographic fraction</li>
        <li>R — available-for-dating fraction</li>
        <li>M — mutual-interest fraction</li>
        <li>L — lifestyle compatibility</li>
        <li>V — shared values</li>
        <li>C — additional preferences</li>
      </ul>

      <h2 id="estimate" className={h2}>
        How to Estimate Potential Partners
      </h2>
      <p className={p}>
        Pick a population source, set adult age preferences, enter honest
        fractions, and read N as an expected count under those assumptions—not a
        list of real people.
      </p>

      <h2 id="age" className={h2}>
        How Age Preferences Affect the Dating Pool
      </h2>
      <p className={p}>
        Narrower age bands usually imply a smaller A if your data supports it.
        This tool will not invent A from min/max ages without a demographic table.
      </p>

      <h2 id="location" className={h2}>
        How Location Affects the Dating Pool
      </h2>
      <p className={p}>
        Location matters mainly through P. Moving from a village to a metro can
        raise N even if fractions stay constant.
      </p>

      <h2 id="gender" className={h2}>
        Gender Preferences and Mutual Attraction
      </h2>
      <p className={p}>
        Demographic eligibility (who matches a preference label) is separate from
        mutual attraction (M). Do not assume everyone in a gender category is
        interested in you—or vice versa.
      </p>

      <h2 id="availability" className={h2}>
        Relationship Availability
      </h2>
      <p className={p}>
        Availability (R) is your estimate of who might be open to dating. Defaults
        here are illustrative, not city statistics.
      </p>

      <h2 id="lifestyle" className={h2}>
        Lifestyle Compatibility
      </h2>
      <p className={p}>
        Routines, social energy, and long-term plans can be compressed into L for
        exploration—not a judgment of anyone’s lifestyle.
      </p>

      <h2 id="values" className={h2}>
        Shared Values and Relationship Goals
      </h2>
      <p className={p}>
        V captures how selective you want to be about priorities. Relationship
        goal dropdowns do not secretly rescale the math.
      </p>

      <h2 id="how-to" className={h2}>
        How to Use the Calculator
      </h2>
      <ul className={ul}>
        <li>Enter population and adult ages (18+).</li>
        <li>Set preference labels and each percentage factor.</li>
        <li>Optional: encounter model or Scenario B comparison.</li>
        <li>Read the funnel and disclaimers before sharing.</li>
      </ul>

      <h2 id="example" className={h2}>
        Step-by-Step Calculation Example
      </h2>
      <p className={p}>
        P = 1,000,000; A = 20%; G = 50%; R = 30%; M = 20%; L = 50%; V = 40%; C =
        50% → N = 600. Funnel: 1,000,000 → 200,000 → 100,000 → 30,000 → 6,000 →
        3,000 → 1,200 → 600.
      </p>

      <h2 id="probability" className={h2}>
        Finding Love Using Probability Models
      </h2>
      <p className={p}>
        Models clarify assumptions. They do not replace consent, communication, or
        luck. Treat numbers as conversation starters, not destiny.
      </p>

      <h2 id="meeting" className={h2}>
        What Is the Probability of Meeting a Compatible Person?
      </h2>
      <p className={p}>
        If each independent encounter has probability q of mutual compatibility,
        then P(at least one in n trials) = 1 − (1 − q)ⁿ. Real social life rarely
        meets that i.i.d. ideal.
      </p>

      <h2 id="interpret" className={h2}>
        How to Interpret Your Results
      </h2>
      <p className={p}>
        A larger N means your assumptions leave more people in the pool—not that
        you will meet them, like them, or form a relationship.
      </p>

      <h2 id="not-prediction" className={h2}>
        Why the Estimate Is Not a Prediction
      </h2>
      <p className={p}>
        Inputs are uncertain, factors correlate, and romance is not a random draw
        from a census table.
      </p>

      <h2 id="limits" className={h2}>
        Statistical Limitations of the Model
      </h2>
      <ul className={ul}>
        <li>No automatic joint demographic tables</li>
        <li>Fractional expected counts are mathematical, not half-people</li>
        <li>Zero factors wipe the pool by design</li>
      </ul>

      <h2 id="independence" className={h2}>
        Independence Assumptions and Correlated Factors
      </h2>
      <p className={p}>
        Multiplying marginal percentages assumes a conditional structure that may
        be wrong. Prefer joint data when you have it.
      </p>

      <h2 id="data" className={h2}>
        Population Data and Data Quality
      </h2>
      <p className={p}>
        Garbage in, garbage out. Cite your population source privately; this tool
        does not certify datasets.
      </p>

      <h2 id="more-than-numbers" className={h2}>
        Why Compatibility Is More Than Numbers
      </h2>
      <p className={p}>
        Kindness, timing, safety, and shared effort matter more than any funnel
        remainder.
      </p>

      <h2 id="vs-real" className={h2}>
        Drake Equation for Love vs. Real-Life Dating
      </h2>
      <p className={p}>
        Apps, friends, workplaces, and hobbies structure who you meet. The model
        ignores network topology on purpose.
      </p>

      <h2 id="explore" className={h2}>
        Using the Calculator for Educational Exploration
      </h2>
      <p className={p}>
        Change one factor at a time, compare scenarios, and notice how quickly
        products shrink. Keep the tone curious—never coercive.
      </p>

      <h2 id="dl-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...DRAKE_LOVE_FAQS]} />
      </div>
    </article>
  );
}
