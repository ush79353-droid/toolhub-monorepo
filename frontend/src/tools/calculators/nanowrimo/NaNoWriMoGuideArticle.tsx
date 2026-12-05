import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { NANO_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function NaNoWriMoGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The NaNoWriMo Calculator helps writers set a word-count goal, plan a
          writing window, track manuscript progress, and estimate the daily
          pace and writing time needed to finish. Use it for a classic 50,000-word
          challenge or any custom goal. It is an independent educational planner
          and is not an official NaNoWriMo product.
        </p>
        <p className="mt-3 text-muted-foreground">
          Enter your goal and dates, log words written through a tracking date,
          then review completion percentage, average daily speed, required daily
          words, on-track status, projected finish date, and time estimates at
          your words-per-minute rate.
        </p>
      </section>

      <section id="nano-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is NaNoWriMo?
        </h2>
        <p className="mt-3 text-muted-foreground">
          NaNoWriMo (National Novel Writing Month) is historically known as a
          writing challenge focused on drafting about 50,000 words of a
          manuscript—often during November. Participants typically aim for
          consistent daily writing, creative momentum, and a complete rough draft
          rather than a polished final book.
        </p>
        <p className="mt-3 text-muted-foreground">
          Core themes include a clear word goal, a finite writing period, daily
          targets, progress tracking, and the discipline of showing up to write.
          Organizational names, events, and participation rules can change over
          time; treat the historical challenge idea as educational context, not a
          claim about any current official program.
        </p>
        <div className={calloutClass}>
          A common planning baseline is 50,000 words over 30 inclusive days ≈
          1,667 words per day (displayed whole-word target).
        </div>
      </section>

      <section id="nano-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why a NaNoWriMo calculator?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A writing calculator turns vague motivation into measurable schedule
          math. It helps you:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Set a realistic total word goal for your available days.</li>
          <li>Calculate a daily word target from goal ÷ writing days.</li>
          <li>Track progress as a percentage of the goal.</li>
          <li>Monitor your average words written per elapsed day.</li>
          <li>See whether you are ahead, on track, or behind expected pace.</li>
          <li>Estimate a completion date from your current average.</li>
          <li>Convert remaining words into hours and daily writing time.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Updating inputs immediately refreshes dependent results so you can
          adjust before the deadline slips away.
        </p>
      </section>

      <section id="nano-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the NaNoWriMo calculator?
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Step 1: Goal setting
        </h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted-foreground">
          <li>Enter the total word-count goal (default 50,000).</li>
          <li>Select start and end dates for your writing window.</li>
          <li>Review the calculated target words per day.</li>
        </ul>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Step 2: Progress until now
        </h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted-foreground">
          <li>Set “Today in…” to the last day you are counting progress for.</li>
          <li>Enter your current word count.</li>
          <li>
            Review completed percentage, average words per day, and projected
            finish date.
          </li>
        </ul>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Step 3: Are you on track?
        </h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted-foreground">
          <li>Check days left, words left, and required daily words.</li>
          <li>
            Read the status (ahead, on track, behind, completed, or deadline
            passed) based on expected cumulative words for elapsed days.
          </li>
        </ul>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Step 4: How much time do you need to finish?
        </h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted-foreground">
          <li>Enter your average words per minute (default 15).</li>
          <li>
            Review remaining writing time, daily dedication, and total writing
            time for the full goal.
          </li>
        </ul>
        <div className={formulaBox}>
          <p>Target daily words: G ÷ D (display rounds up to whole words)</p>
          <p>Progress %: (C ÷ G) × 100</p>
          <p>Expected words: G × (elapsed ÷ total days)</p>
          <p>Required daily: words left ÷ days left (display rounds up)</p>
          <p>Hours: words ÷ (WPM × 60)</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Date convention: start and end are inclusive writing days. The tracking
          date is the last day whose progress is recorded—elapsed includes that
          day; days left are the remaining days after it.
        </p>
      </section>

      <section id="nano-behind" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          I&apos;m falling behind, help!
        </h2>
        <p className="mt-3 text-muted-foreground">
          If status shows behind schedule, use the required daily words figure as
          your recovery target—not as a demand for unhealthy all-nighters. Practical
          adjustments include:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Recalculate after updating your word count and tracking date.</li>
          <li>Split large sessions into shorter timed blocks.</li>
          <li>Protect consistent writing windows on your calendar.</li>
          <li>Reduce distractions during those blocks.</li>
          <li>Draft forward—save deep editing for later.</li>
          <li>Set reachable daily milestones and review progress often.</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Prefer sustainable pace changes over sleep deprivation or unsustainable
          schedules. Extending the end date or adjusting the goal is always an
          option for personal projects.
        </p>
      </section>

      <section id="nano-after" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          NaNoWriMo is over. What now?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Hitting (or missing) a word goal is a milestone, not the end of the
          writing process. After the challenge window:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Celebrate finishing a substantial draft, if you did.</li>
          <li>Note the final word count and take a short break.</li>
          <li>Organize scenes, characters, and story structure.</li>
          <li>Begin revision: fill gaps, strengthen arcs, and polish prose.</li>
          <li>Set a new goal—editing pass, second draft, or next project.</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          50,000 words can be a complete draft or a strong start. Use this
          calculator again whenever you want fresh schedule math for the next
          stretch of work.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/age-calculator"
              className="text-primary hover:underline"
            >
              Age Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/date-calculator"
              className="text-primary hover:underline"
            >
              Date Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="nano-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...NANO_FAQS]} />
        </div>
      </section>
    </article>
  );
}
