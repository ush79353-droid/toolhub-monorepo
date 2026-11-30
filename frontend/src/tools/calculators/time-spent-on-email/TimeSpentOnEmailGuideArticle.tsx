import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TIME_SPENT_ON_EMAIL_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function TimeSpentOnEmailGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Time Spent on Email Calculator?
      </h2>
      <p className={p}>
        It estimates how long you spend reading, writing, and checking email on
        a working day, then scales to weeks, years, and optional career
        projections—with savings and optional time-value estimates.
      </p>

      <h2 id="why-track" className={h2}>
        Why Track Email Time?
      </h2>
      <p className={p}>
        Email can quietly consume a large share of a workday. Tracking
        separates reading, writing, and interruption overhead so you can target
        real reductions.
      </p>

      <h2 id="daily" className={h2}>
        How to Calculate Daily Email Time
      </h2>
      <p className={p}>
        T_daily = reading + replies + new emails + checking overhead. Example:
        45 + 60 + 40 + 5 = 150 minutes (2 h 30 m).
      </p>

      <h2 id="employees" className={h2}>
        How Much Time Do Employees Spend on Email?
      </h2>
      <p className={p}>
        Figures vary by job and culture. Prefer your own counts and times over
        generic “average employee” claims.
      </p>

      <h2 id="weekly" className={h2}>
        How to Calculate Weekly Email Time
      </h2>
      <p className={p}>
        Daily hours × working days per week. 2.5 h × 5 = 12.5 h/week.
      </p>

      <h2 id="annual" className={h2}>
        How to Calculate Annual Email Time
      </h2>
      <p className={p}>
        Weekly hours × working weeks per year. 12.5 × 48 = 600 h/year ≈ 75
        eight-hour days.
      </p>

      <h2 id="lifetime" className={h2}>
        How to Estimate Lifetime Email Usage
      </h2>
      <p className={p}>
        Career: annual hours × remaining working years. Optional lifetime uses
        ages you enter explicitly—not inferred demographics.
      </p>

      <h2 id="reading" className={h2}>
        Understanding Email Reading Time
      </h2>
      <p className={p}>
        Reading time = emails read × average read duration. Received volume
        alone is not enough—set percent read.
      </p>

      <h2 id="writing" className={h2}>
        Understanding Email Writing Time
      </h2>
      <p className={p}>
        Separate replies from newly composed messages; each can have a different
        average duration.
      </p>

      <h2 id="checking" className={h2}>
        Email Checking vs Email Reading
      </h2>
      <p className={p}>
        Checks are how often you open the inbox. Overhead covers switch/scan
        cost and must not double-count reading or writing.
      </p>

      <h2 id="context" className={h2}>
        The Productivity Cost of Context Switching
      </h2>
      <p className={p}>
        Frequent checks interrupt deep work. Modeling overhead makes that cost
        visible even when each glance feels short.
      </p>

      <h2 id="reduce-checks" className={h2}>
        How to Reduce Email Checking Frequency
      </h2>
      <p className={p}>
        Schedule fixed windows, mute noncritical alerts, and try the “5
        checks/day” scenario to estimate savings.
      </p>

      <h2 id="batching" className={h2}>
        Email Batching Techniques
      </h2>
      <p className={p}>
        Process email in blocks (for example morning/afternoon) instead of
        continuous monitoring.
      </p>

      <h2 id="templates" className={h2}>
        Using Email Templates
      </h2>
      <p className={p}>
        Templates shorten repeated replies. Model writing-time reductions with
        the templates scenario.
      </p>

      <h2 id="folders" className={h2}>
        Organizing Inbox Folders
      </h2>
      <p className={p}>
        Labels, filters, and archive habits reduce scanning time—reflected
        mainly via lower check overhead or faster reads.
      </p>

      <h2 id="automation" className={h2}>
        Email Automation
      </h2>
      <p className={p}>
        Rules and autoresponders can cut volume or triage. Adjust received/read
        or writing inputs to match.
      </p>

      <h2 id="boundaries" className={h2}>
        Setting Email Boundaries
      </h2>
      <p className={p}>
        Clear expectations about response times reduce after-hours checking and
        interrupt-driven work.
      </p>

      <h2 id="savings" className={h2}>
        Understanding Email Time Savings
      </h2>
      <p className={p}>
        Savings are potential—not guaranteed. A 20% cut of 150 minutes is 30
        minutes/day → 120 h/year at 5×48.
      </p>

      <h2 id="money" className={h2}>
        Estimating the Monetary Value of Time
      </h2>
      <p className={p}>
        Annual hours × hourly value (denomination only; No FX). Treat as
        estimated time value, not cash recovered.
      </p>

      <h2 id="remote" className={h2}>
        Email Productivity for Remote Workers
      </h2>
      <p className={p}>
        Remote roles may lean more on async email. Track checks carefully—home
        environments can increase glance frequency.
      </p>

      <h2 id="students" className={h2}>
        Email Productivity for Students
      </h2>
      <p className={p}>
        Course lists and admin mail still consume time. Use school-week
        assumptions for weeks/year.
      </p>

      <h2 id="freelancers" className={h2}>
        Email Productivity for Freelancers
      </h2>
      <p className={p}>
        Client mail can be billable coordination. Optional hourly value helps
        frame opportunity cost without claiming invoiced revenue.
      </p>

      <h2 id="habits" className={h2}>
        Current vs Improved Email Habits
      </h2>
      <p className={p}>
        Compare current totals with savings or combined scenarios (fewer checks,
        faster reads, less volume, templates) without double-counting levers.
      </p>

      <h2 id="use-time" className={h2}>
        How to Use Saved Time Effectively
      </h2>
      <p className={p}>
        Optional comparisons (books, exercise, learning, family, media) show
        equivalents—you choose how to spend any recovered time.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Email Time Estimates
      </h2>
      <p className={p}>
        Averages hide message length variance; meetings and chat are excluded;
        future habits change. Results are planning aids, not predictions.
      </p>

      <h2 id="tse-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TIME_SPENT_ON_EMAIL_FAQS]} />
      </div>
    </article>
  );
}
