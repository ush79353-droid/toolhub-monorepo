import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SLACK_TIME_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function SlackTimeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is Slack Time in Project Management?
      </h2>
      <p className={p}>
        Slack time measures how much an activity’s start can move between its
        earliest and latest allowable starts. In CPM language it is usually
        total float: LS − ES.
      </p>

      <h2 id="why" className={h2}>
        Why Is Slack Time Important?
      </h2>
      <p className={p}>
        Positive slack signals buffer. Zero or negative slack flags activities
        that threaten the finish date or expose schedule conflicts.
      </p>

      <h2 id="formula" className={h2}>
        Slack Time Formula
      </h2>
      <p className={p}>
        S = LST − EST. When finish times are consistent with the same schedule
        conventions, total float also equals LF − EF. Lags, calendars, and
        software rules can change real-world results.
      </p>

      <h2 id="est" className={h2}>
        Earliest Start Time Explained
      </h2>
      <p className={p}>
        Earliest Start (ES/EST) is the soonest an activity may begin after
        predecessors and constraints are satisfied.
      </p>

      <h2 id="lst" className={h2}>
        Latest Start Time Explained
      </h2>
      <p className={p}>
        Latest Start (LS/LST) is the latest start that still meets the relevant
        project finish requirement under the schedule model.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Slack Time
      </h2>
      <p className={p}>
        Subtract earliest from latest using calendar days, working days, or a
        shared duration unit. Example: EST 2027-03-01 and LST 2027-03-14 → 13
        calendar days.
      </p>

      <h2 id="positive" className={h2}>
        Positive Slack Explained
      </h2>
      <p className={p}>
        When S &gt; 0 the activity has start flexibility equal to that
        difference—useful contingency if assumptions hold.
      </p>

      <h2 id="zero" className={h2}>
        Zero Slack Explained
      </h2>
      <p className={p}>
        S = 0 means no start buffer between EST and LST. In a complete network
        this often marks a critical activity; dates alone do not prove the path.
      </p>

      <h2 id="negative" className={h2}>
        Negative Slack Explained
      </h2>
      <p className={p}>
        S &lt; 0 means LST precedes EST. Treat it as a conflict or infeasibility
        signal, not as a usable buffer. Example: EST May 20 and LST May 15 → −5
        days.
      </p>

      <h2 id="vs-float" className={h2}>
        Slack Time vs. Float
      </h2>
      <p className={p}>
        Many teams use the words interchangeably for total float. Always confirm
        which definition your software and stakeholders apply.
      </p>

      <h2 id="total-free" className={h2}>
        Total Float vs. Free Float
      </h2>
      <p className={p}>
        Total float protects the project finish. Free float protects successors’
        earliest starts. Free float needs successor information this calculator
        does not collect.
      </p>

      <h2 id="cpm" className={h2}>
        Slack Time and the Critical Path Method
      </h2>
      <p className={p}>
        CPM forward/backward passes produce ES, EF, LS, and LF. Paths of
        near-zero float drive the finish. This tool only subtracts the start
        times you provide—it is not a full CPM solver.
      </p>

      <h2 id="construction" className={h2}>
        Slack Time in Construction Projects
      </h2>
      <p className={p}>
        Weather calendars, inspections, and trade sequencing change working-day
        float. Align day basis with the project calendar before acting on slack.
      </p>

      <h2 id="software" className={h2}>
        Slack Time in Software Development
      </h2>
      <p className={p}>
        Dependencies across teams create float on some stories and none on
        others. Negative slack often appears after fixed release dates are
        imposed without replanning scope.
      </p>

      <h2 id="manufacturing" className={h2}>
        Slack Time in Manufacturing
      </h2>
      <p className={p}>
        Machine calendars and shift patterns define working time. Use duration
        mode for hour-based starts when days are too coarse.
      </p>

      <h2 id="scheduling" className={h2}>
        Slack Time in Project Scheduling
      </h2>
      <p className={p}>
        Planners watch float erosion as the project progresses. Consuming slack
        quietly can turn a flexible activity into a finish-date risk.
      </p>

      <h2 id="dates" className={h2}>
        How to Calculate Slack Time Using Dates
      </h2>
      <p className={p}>
        Enter ISO calendar dates for EST and LST. The calculator uses UTC
        date-only math so daylight saving does not shift whole-day results.
      </p>

      <h2 id="hours" className={h2}>
        How to Calculate Slack Time Using Hours
      </h2>
      <p className={p}>
        Choose duration mode and Hours (or minutes/weeks). Example: ES 6 hours,
        LS 18 hours → 12 hours slack.
      </p>

      <h2 id="working" className={h2}>
        Working Days vs. Calendar Days
      </h2>
      <p className={p}>
        Calendar days count every date. Working-day mode skips weekends (and
        listed holidays). Organization calendars may differ—state the basis on
        reports.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Scheduling Mistakes
      </h2>
      <p className={p}>
        Mixing calendars, ignoring lags, forcing negatives to zero, and treating
        EST/LST subtraction as free float are frequent errors.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Slack Time Calculator
      </h2>
      <p className={p}>
        Pick date or duration mode, enter earliest and latest starts, choose a
        day basis if needed, then read slack, status, and the timeline.
      </p>

      <h2 id="examples" className={h2}>
        Practical Scheduling Examples
      </h2>
      <p className={p}>
        Positive: March 1 → March 14, 2027 = 13 days. Zero: same-day EST/LST.
        Cross-month: Jan 28 → Feb 5, 2027 = 8 days. Leap span: Feb 27 → Mar 2,
        2028 = 4 days.
      </p>

      <h2 id="limits" className={h2}>
        Slack Time Calculation Limitations
      </h2>
      <p className={p}>
        Results are only as good as the EST/LST inputs. The tool does not
        discover predecessors, compute free float, or certify critical paths.
      </p>

      <h2 id="slack-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SLACK_TIME_FAQS]} />
      </div>
    </article>
  );
}
