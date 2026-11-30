import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SOCIAL_MEDIA_BAN_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function SocialMediaBanImpactGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Social Media Ban Impact Calculator?
      </h2>
      <p className={p}>
        It estimates how much time is associated with current social media habits
        and how much might be freed under a stated reduction. It does not prove
        that bans create income or economic growth.
      </p>

      <h2 id="measured" className={h2}>
        How Social Media Usage Is Measured
      </h2>
      <p className={p}>
        Prefer device reports and personal logs. Separate overlapping sessions so
        totals stay realistic.
      </p>

      <h2 id="daily" className={h2}>
        How to Estimate Daily Screen Time
      </h2>
      <p className={p}>
        Enter hours or minutes per day, or break usage into platforms that sum to
        your true daily total (≤ 24 hours).
      </p>

      <h2 id="annual" className={h2}>
        How to Calculate Annual Social Media Usage
      </h2>
      <p className={p}>
        Annual hours = daily × days/week × (365 / 7) on a documented 365-day
        reference year.
      </p>

      <h2 id="savings" className={h2}>
        How to Calculate Potential Time Savings
      </h2>
      <p className={p}>
        Recoverable = usage × reduction%. Example: 1,095 × 60% = 657 hours.
      </p>

      <h2 id="reduced" className={h2}>
        What Happens When Social Media Use Is Reduced?
      </h2>
      <p className={p}>
        Hours on those apps may fall, but people often substitute other screens
        or activities. Track substitutions separately.
      </p>

      <h2 id="partial" className={h2}>
        Complete Restrictions vs. Partial Reductions
      </h2>
      <p className={p}>
        Partial cuts are often more sustainable. Model any percentage from 0–100
        without treating bans as the only path.
      </p>

      <h2 id="teens" className={h2}>
        Social Media Usage Among Teenagers
      </h2>
      <p className={p}>
        Teen patterns vary. Discuss goals and safety without collecting child
        identities in this tool.
      </p>

      <h2 id="school" className={h2}>
        Screen Time and School Activities
      </h2>
      <p className={p}>
        Homework and learning apps differ from social scrolling. Count only what
        you intend to reduce.
      </p>

      <h2 id="attention" className={h2}>
        Social Media and Attention
      </h2>
      <p className={p}>
        Notifications can interrupt deep work for many people. Individual
        sensitivity differs.
      </p>

      <h2 id="sleep" className={h2}>
        Social Media and Sleep
      </h2>
      <p className={p}>
        Evening use may compete with sleep. This calculator does not diagnose
        sleep disorders.
      </p>

      <h2 id="productivity" className={h2}>
        Social Media and Productivity
      </h2>
      <p className={p}>
        Freeing hours does not guarantee output. Productivity needs intentional
        reallocation.
      </p>

      <h2 id="wellbeing" className={h2}>
        Social Media and Mental Well-Being
      </h2>
      <p className={p}>
        Effects are mixed and personal. Seek professional help for mental health
        concerns—do not rely on a time calculator.
      </p>

      <h2 id="benefits" className={h2}>
        Potential Benefits of Reduced Screen Time
      </h2>
      <p className={p}>
        Some people report more sleep, focus, or offline hobbies. Results are not
        guaranteed.
      </p>

      <h2 id="drawbacks" className={h2}>
        Potential Drawbacks of Social Media Restrictions
      </h2>
      <p className={p}>
        Overly rigid bans can cut useful communities or learning. Balance matters.
      </p>

      <h2 id="connection" className={h2}>
        Social Connection and Online Communities
      </h2>
      <p className={p}>
        Platforms can sustain friendships and support groups. Count beneficial
        use separately from reducible use.
      </p>

      <h2 id="literacy" className={h2}>
        Digital Literacy and Online Learning
      </h2>
      <p className={p}>
        Skills for evaluating information remain valuable whether or not social
        apps are limited.
      </p>

      <h2 id="parents" className={h2}>
        How Parents Can Discuss Screen Time
      </h2>
      <p className={p}>
        Collaborate on goals, model habits, and review numbers together. This
        calculator never asks for a child’s name.
      </p>

      <h2 id="not-wasted" className={h2}>
        Why All Social Media Time Is Not Wasted Time
      </h2>
      <p className={p}>
        Creativity, news, and community are legitimate. Label only the share you
        want to reduce.
      </p>

      <h2 id="econ" className={h2}>
        Estimating the Economic Value of Time
      </h2>
      <p className={p}>
        Optional valuation uses your hourly figure × reallocated recovered hours.
        Denomination only (No FX). Illustrative—not earnings.
      </p>

      <h2 id="income" className={h2}>
        Personal Time Value vs. Actual Income
      </h2>
      <p className={p}>
        A time-value scenario is not a paycheck. Age is not used to invent wages.
      </p>

      <h2 id="goals" className={h2}>
        How to Set Realistic Screen-Time Goals
      </h2>
      <p className={p}>
        Start with a modest reduction percentage and revisit weekly.
      </p>

      <h2 id="alts" className={h2}>
        Alternatives to Social Media Activities
      </h2>
      <p className={p}>
        Plan replacements—exercise, reading, hobbies—so recovered hours are not
        idle defaults.
      </p>

      <h2 id="assumptions" className={h2}>
        Understanding Calculator Assumptions
      </h2>
      <p className={p}>
        Steady weekly patterns, a 365-day year, and user-supplied rates. No
        automatic wage tables.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Social Media Ban Predictions
      </h2>
      <p className={p}>
        Cannot foresee substitutions, wellbeing outcomes, or income. Group totals
        are hour multiples, not GDP.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Calculator
      </h2>
      <p className={p}>
        Enter usage, days/week, and reduction %, choose a period, optionally add
        platforms or valuation, then copy or share the labeled summary.
      </p>

      <h2 id="examples" className={h2}>
        Practical Examples
      </h2>
      <p className={p}>
        2 h/day × 7 × 100% → 730 h/year recovered. 3 h/day × 60% → 657 h. Weekday
        2 h × 5 × 50% → about 260.71 h/year.
      </p>

      <h2 id="sm-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SOCIAL_MEDIA_BAN_FAQS]} />
      </div>
    </article>
  );
}
