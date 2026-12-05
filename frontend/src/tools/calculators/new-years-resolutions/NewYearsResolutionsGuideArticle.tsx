import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateDailyTarget,
  calculateMonthlyTarget,
  calculateWeeklyTarget,
  generateResolutionsResult,
  roundTarget,
} from './calculation';
import { RESOLUTIONS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const saveExample = generateResolutionsResult({
  categoryId: 'finance',
  name: 'Save $3,600',
  description: '',
  startValue: 0,
  targetValue: 3600,
  currentValue: 0,
  unit: 'USD',
  startDateIso: '2025-01-01',
  endDateIso: '2026-01-01',
  planningMode: 'monthly',
});

const booksExample = generateResolutionsResult({
  categoryId: 'education',
  name: 'Read 24 books',
  description: '',
  startValue: 0,
  targetValue: 24,
  currentValue: 0,
  unit: 'books',
  startDateIso: '2025-01-01',
  endDateIso: '2026-01-01',
  planningMode: 'monthly',
});

const exerciseExample = generateResolutionsResult({
  categoryId: 'exercise',
  name: 'Exercise 3× per week',
  description: '',
  startValue: 0,
  targetValue: 156,
  currentValue: 0,
  unit: 'sessions',
  startDateIso: '2025-01-01',
  endDateIso: '2025-12-31',
  planningMode: 'weekly',
});

export function NewYearsResolutionsGuideArticle() {
  const days365 = 365;
  const daily3600 = calculateDailyTarget(3600, days365)!;
  const weekly3600 = calculateWeeklyTarget(3600, days365)!;

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          New Year&apos;s resolutions turn intentions into plans. This calculator
          helps you set a measurable start and target, choose dates, and see the
          daily, weekly, and monthly effort implied by that window—plus a simple
          schedule you can adjust anytime.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/new-year-countdown-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            New Year Countdown Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/savings-goal-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Savings Goal Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/date-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Date Calculator
          </Link>
          .
        </div>
      </section>

      <section id="nyr-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What are New Year&apos;s resolutions?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Resolutions are personal commitments people often make at the turn of
          the year—fitness, money, learning, career, or relationships. Vague
          wishes (“be healthier”) are harder to track than measurable goals
          (“complete 156 workouts by Dec 31”). Clear numbers and dates make
          progress visible.
        </p>
      </section>

      <section id="nyr-ideas" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Popular New Year&apos;s resolution ideas
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>Health &amp; fitness:</strong> exercise regularly, walk more,
            improve sleep, build sustainable habits.
          </li>
          <li>
            <strong>Financial:</strong> save toward a target, cut spending, build
            an emergency fund, follow a budget.
          </li>
          <li>
            <strong>Education:</strong> read N books, finish a course, practice a
            language for set hours.
          </li>
          <li>
            <strong>Personal development:</strong> journaling, mindfulness
            minutes, hobby practice hours.
          </li>
          <li>
            <strong>Relationships &amp; lifestyle:</strong> scheduled family time,
            volunteering, travel planning, work–life boundaries.
          </li>
        </ul>
      </section>

      <section id="nyr-common" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The most common New Year&apos;s resolutions
        </h2>
        <p className="mt-3 text-muted-foreground">
          Surveys often list exercise, weight management, saving money, and
          learning among frequent themes—but percentages differ by poll, country,
          and year. This page does not invent statistics; use your own priorities
          rather than chasing a leaderboard.
        </p>
        <div className={calloutClass}>
          Tip: pick categories that match your life constraints, then make each
          goal numeric and time-bound in the calculator.
        </div>
      </section>

      <section id="nyr-stick" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to stick to your resolutions
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Set realistic goals.</li>
          <li>Make goals measurable.</li>
          <li>Break large goals into smaller tasks.</li>
          <li>Create a schedule.</li>
          <li>Track progress.</li>
          <li>Build consistent habits.</li>
          <li>Prepare for setbacks.</li>
          <li>Review goals regularly.</li>
          <li>Celebrate milestones.</li>
          <li>Adjust goals when necessary.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>SMART:</strong> Specific · Measurable · Achievable · Relevant
            · Time-bound
          </p>
          <p className="text-xs">
            Example: “Save $3,600 by 31 Dec” beats “save more this year.”
          </p>
        </div>
      </section>

      <section id="nyr-calculator" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          New Year&apos;s resolutions calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Choose a category, name the resolution, enter start/target (and optional
          current progress), set dates, and pick a planning cadence. The engine
          computes remaining amount, calendar span, and required daily/weekly/
          monthly pace, then builds a schedule table.
        </p>
        <div className={formulaBox}>
          <p>Goal difference = |target − start| (direction depends on category)</p>
          <p>Daily target = remaining ÷ days in the date span</p>
          <p>Weekly target = remaining ÷ (days ÷ 7)</p>
          <p>Monthly target = remaining ÷ (days ÷ 30.436875)</p>
        </div>
      </section>

      <section id="nyr-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Examples of using the calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong>Saving money:</strong> $3,600 over 365 days (1 Jan 2025 → 1 Jan
          2026) implies about ${roundTarget(daily3600)}/day, $
          {roundTarget(weekly3600)}/week, and about $
          {saveExample.monthlyTarget}/month.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong>Reading:</strong> 24 books over the same span ≈{' '}
          {booksExample.monthlyTarget} books/month (
          {booksExample.weeklyTarget} /week).
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong>Exercise:</strong> 156 sessions from 1 Jan–31 Dec 2025 ≈{' '}
          {exerciseExample.weeklyTarget} sessions/week (about three per week).
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[28rem]">
            <thead>
              <tr>
                <th className={th}>Example</th>
                <th className={th}>Days</th>
                <th className={th}>Daily</th>
                <th className={th}>Weekly</th>
                <th className={th}>Monthly</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>{saveExample.name}</td>
                <td className={td}>{saveExample.remainingDays}</td>
                <td className={td}>{saveExample.dailyTarget} USD</td>
                <td className={td}>{saveExample.weeklyTarget} USD</td>
                <td className={td}>{saveExample.monthlyTarget} USD</td>
              </tr>
              <tr>
                <td className={td}>{booksExample.name}</td>
                <td className={td}>{booksExample.remainingDays}</td>
                <td className={td}>{booksExample.dailyTarget} books</td>
                <td className={td}>{booksExample.weeklyTarget} books</td>
                <td className={td}>{booksExample.monthlyTarget} books</td>
              </tr>
              <tr>
                <td className={td}>{exerciseExample.name}</td>
                <td className={td}>{exerciseExample.remainingDays}</td>
                <td className={td}>{exerciseExample.dailyTarget} sessions</td>
                <td className={td}>{exerciseExample.weeklyTarget} sessions</td>
                <td className={td}>{exerciseExample.monthlyTarget} sessions</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="nyr-achieve" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to achieve your goals
        </h2>
        <p className="mt-3 text-muted-foreground">
          Resolutions fail when expectations outrun available time, objectives stay
          fuzzy, or progress goes untracked. Prefer one primary goal, schedule the
          implied weekly effort, review monthly, and revise dates instead of
          abandoning the plan after a missed week. Long-term habits beat short
          bursts—consistency compounds.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[22rem]">
            <thead>
              <tr>
                <th className={th}>Period</th>
                <th className={th}>Planned progress</th>
                <th className={th}>Actual progress</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Month 1</td>
                <td className={td}>From schedule row</td>
                <td className={td}>Your log</td>
              </tr>
              <tr>
                <td className={td}>Month 2</td>
                <td className={td}>From schedule row</td>
                <td className={td}>Your log</td>
              </tr>
              <tr>
                <td className={td}>Month 3</td>
                <td className={td}>From schedule row</td>
                <td className={td}>Your log</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="nyr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...RESOLUTIONS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
