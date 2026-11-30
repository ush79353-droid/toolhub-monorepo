import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TIME_CARD_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent sm:text-2xl';
const p = 'mt-3 text-[15px] leading-7 text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1 pl-5 text-[15px] leading-7 text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 p-3 text-sm text-accent';

export function TimeCardGuideArticle() {
  return (
    <article className="max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Time Card Calculator?
      </h2>
      <p className={p}>
        A time card calculator converts daily start and end times into worked
        hours, subtracts unpaid breaks, builds a weekly (or biweekly) timesheet,
        and can estimate regular and overtime gross pay. Omega Calculators uses
        integer minutes internally so totals stay payroll-friendly.
      </p>

      <h2 id="how-works" className={h2}>
        How Does a Time Card Calculator Work?
      </h2>
      <p className={p}>
        You enable workdays, enter clock-in and clock-out times, choose a shared
        or per-day unpaid break, and optionally open Pay &amp; overtime details.
        Results update as you type: daily paid hours, weekly totals, decimal
        hours, and—when enabled—regular/overtime pay.
      </p>

      <h2 id="hours-worked" className={h2}>
        How to Calculate Hours Worked
      </h2>
      <pre className={pre}>{`Gross minutes = clock-out − clock-in
Paid minutes  = gross minutes − unpaid break minutes
Decimal hours = paid minutes ÷ 60`}</pre>

      <h2 id="daily" className={h2}>
        How to Calculate Daily Working Hours
      </h2>
      <p className={p}>
        Example: 08:30–17:15 is 8 hours 45 minutes. A 45-minute unpaid lunch
        leaves 8.00 paid hours for that day.
      </p>

      <h2 id="weekly" className={h2}>
        How to Calculate Weekly Working Hours
      </h2>
      <p className={p}>
        Sum paid minutes across enabled days. Five days of 7 paid hours with a
        one-hour lunch on a 9–5 schedule total 35.00 decimal hours.
      </p>

      <h2 id="breaks" className={h2}>
        How to Subtract Lunch Breaks
      </h2>
      <p className={p}>
        Use the same break each day, or vary breaks by day. Only unpaid break
        minutes are deducted. Paid breaks remain in paid time.
      </p>

      <h2 id="hm" className={h2}>
        How to Calculate Hours and Minutes
      </h2>
      <p className={p}>
        Keep a running minute total, then format as{' '}
        <code className="text-accent">Hh MMm</code> or{' '}
        <code className="text-accent">H:MM</code> for the timesheet table.
      </p>

      <h2 id="decimal" className={h2}>
        How to Convert Time to Decimal Hours
      </h2>
      <p className={p}>
        7 hours 30 minutes → 450 ÷ 60 = 7.50. 8 hours 45 minutes → 8.75. Use the
        conversion helper on the calculator for quick checks.
      </p>

      <h2 id="decimal-vs" className={h2}>
        Decimal Hours vs. Hours and Minutes
      </h2>
      <p className={p}>
        <strong className="text-accent">7:30</strong> means seven hours and thirty
        minutes. <strong className="text-accent">7.30</strong> decimal hours means
        seven hours and eighteen minutes (0.30 × 60 = 18). Confusing the two is a
        common timesheet error.
      </p>

      <h2 id="overnight" className={h2}>
        How to Calculate Overnight Shifts
      </h2>
      <p className={p}>
        When a shift crosses midnight, add 24 hours before subtracting. Example:
        22:00–06:00 = 8 hours gross; with a 30-minute unpaid break, paid time is
        7 hours 30 minutes. Mark Ends next day when start and end clocks are equal
        and you intend a full 24-hour span.
      </p>

      <h2 id="overtime" className={h2}>
        How to Calculate Overtime
      </h2>
      <p className={p}>
        Overtime is hours above a threshold you configure. Defaults such as 40
        hours/week and a 1.5× multiplier are illustrative—not legal advice.
      </p>

      <h2 id="weekly-ot" className={h2}>
        Weekly Overtime Calculation
      </h2>
      <pre className={pre}>{`Paid week = 46 hours
Threshold = 40 hours
OT hours  = 6
Rate      = $20, multiplier = 1.5

Regular pay = 40 × 20 = $800
OT pay      = 6 × 20 × 1.5 = $180
Gross pay   = $980`}</pre>

      <h2 id="daily-ot" className={h2}>
        Daily Overtime Calculation
      </h2>
      <p className={p}>
        With a daily threshold (for example 8 hours), each day&apos;s excess is
        overtime first. In combined mode, weekly overtime applies only to remaining
        regular hours so the same minute is not paid as overtime twice.
      </p>

      <h2 id="gross-pay" className={h2}>
        How to Calculate Gross Pay
      </h2>
      <p className={p}>
        Gross pay here means estimated earnings before tax and deductions:
        regular pay + overtime pay + optional double-time pay.
      </p>

      <h2 id="hourly" className={h2}>
        How to Calculate Hourly Earnings
      </h2>
      <p className={p}>
        Enter an hourly rate and currency label (denomination only—no FX). Totals
        use paid decimal hours derived from minutes.
      </p>

      <h2 id="fill-out" className={h2}>
        How to Fill Out a Time Card
      </h2>
      <ul className={ul}>
        <li>List each workday you were scheduled or worked.</li>
        <li>Record actual clock-in and clock-out times.</li>
        <li>Note unpaid meal breaks separately from paid rest breaks.</li>
        <li>Flag overnight shifts clearly.</li>
        <li>Review weekly totals before submitting payroll.</li>
      </ul>

      <h2 id="track" className={h2}>
        How to Track Employee Hours
      </h2>
      <p className={p}>
        Managers can use Copy Monday to other days for repeating schedules, enable
        weekends when needed, export a CSV timesheet, and keep overtime assumptions
        documented beside the estimate.
      </p>

      <h2 id="examples" className={h2}>
        Weekly Timesheet Examples
      </h2>
      <pre className={pre}>{`Mon–Fri 09:00–17:00, 60 min unpaid lunch
Gross/day  = 8:00
Paid/day   = 7:00
Week paid  = 35:00 (35.00 decimal hours)`}</pre>

      <h2 id="biweekly" className={h2}>
        Biweekly Timesheet Calculation
      </h2>
      <p className={p}>
        Biweekly mode repeats the entered week twice and applies overtime per week
        before summing pay. That mirrors “two separate workweeks” better than
        treating 80 hours as one OT pool.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Time Card Mistakes
      </h2>
      <ul className={ul}>
        <li>Treating decimal hours like HH:MM notation.</li>
        <li>Forgetting unpaid lunch deductions.</li>
        <li>Mis-handling overnight shifts as negative time.</li>
        <li>Double-counting overlapping shifts.</li>
        <li>Assuming one OT rule fits every jurisdiction.</li>
      </ul>

      <h2 id="paid-unpaid" className={h2}>
        Paid vs. Unpaid Breaks
      </h2>
      <p className={p}>
        Unpaid breaks reduce paid hours. Paid breaks do not. Enter only the unpaid
        portion in the break field.
      </p>

      <h2 id="rounding" className={h2}>
        Time Card Rounding
      </h2>
      <p className={p}>
        Some policies round punches to 5-, 6-, or 15-minute increments. This
        calculator uses the exact times you enter and does not auto-round punches.
      </p>

      <h2 id="payroll-ex" className={h2}>
        Payroll Calculation Examples
      </h2>
      <p className={p}>
        Use the built-in “46h week @ $20 OT” preset to reproduce the $800 + $180 =
        $980 gross example, then adjust thresholds to match your policy.
      </p>

      <h2 id="employees" className={h2}>
        Time Card Calculator for Employees
      </h2>
      <p className={p}>
        Cross-check a draft timesheet, convert hours to decimals for online forms,
        and estimate gross pay before payday—without uploading personal data to a
        payroll vendor.
      </p>

      <h2 id="employers" className={h2}>
        Time Card Calculator for Employers
      </h2>
      <p className={p}>
        Sketch schedules, compare weekly vs daily overtime assumptions, and export
        CSV for review. Final wages still follow contracts, collective agreements,
        and applicable labor law.
      </p>

      <h2 id="tc-faq" className={h2}>
        Time Card Calculator FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TIME_CARD_FAQS]} />
      </div>
    </article>
  );
}
