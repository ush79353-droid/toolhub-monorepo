export function EightHourShiftGuideArticle() {
  return (
    <article className="prose-tool space-y-6 text-sm leading-relaxed text-accent">
      <section id="what-is">
        <h2 className="text-lg font-semibold text-accent">
          What Is an 8-Hour Shift Calculator?
        </h2>
        <p>
          An Omega Calculators tool that finds when a shift ends from a start
          time, duration, and breaks—and can estimate weekly paid hours. It is
          not a substitute for local labor rules.
        </p>
      </section>

      <section id="how-works">
        <h2 className="text-lg font-semibold text-accent">
          How Does an 8-Hour Shift Work?
        </h2>
        <p>
          Eight paid hours plus unpaid breaks means more than eight hours between
          clock-in and clock-out. Example: 9:00 AM + 8h + 30m unpaid → 5:30 PM.
        </p>
      </section>

      <section id="end-time">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Shift End Time
        </h2>
        <p>
          Convert the start to minutes past midnight, add elapsed minutes, then
          format the clock with day offset = floor(total ÷ 1440).
        </p>
      </section>

      <section id="working-hours">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Working Hours
        </h2>
        <p>
          Choose whether the entered duration is paid work or total elapsed time,
          then apply unpaid breaks accordingly.
        </p>
      </section>

      <section id="paid-vs-elapsed">
        <h2 className="text-lg font-semibold text-accent">
          Paid Working Hours vs. Elapsed Hours
        </h2>
        <p>
          Paid hours are compensable work time in this model. Elapsed hours are
          the wall-clock span including unpaid breaks.
        </p>
      </section>

      <section id="breaks-affect">
        <h2 className="text-lg font-semibold text-accent">
          How Breaks Affect Shift End Time
        </h2>
        <p>
          Unpaid breaks extend the finish when duration is paid work. Paid breaks
          do not add extra clock time beyond the paid duration in that mode.
        </p>
      </section>

      <section id="30-min">
        <h2 className="text-lg font-semibold text-accent">
          How Long Is an 8-Hour Shift With a 30-Minute Break?
        </h2>
        <p>8 hours 30 minutes elapsed if the break is unpaid.</p>
      </section>

      <section id="1-hour">
        <h2 className="text-lg font-semibold text-accent">
          How Long Is an 8-Hour Shift With a 1-Hour Break?
        </h2>
        <p>9 hours elapsed for unpaid lunch with 8 paid hours.</p>
      </section>

      <section id="8am">
        <h2 className="text-lg font-semibold text-accent">
          What Time Does an 8 AM Shift End?
        </h2>
        <p>4:00 PM with no unpaid break; 4:30 PM with 30 unpaid minutes.</p>
      </section>

      <section id="9am">
        <h2 className="text-lg font-semibold text-accent">
          What Time Does a 9 AM Shift End?
        </h2>
        <p>5:00 PM with no unpaid break; 5:30 PM with 30 unpaid minutes.</p>
      </section>

      <section id="10am">
        <h2 className="text-lg font-semibold text-accent">
          What Time Does a 10 AM Shift End?
        </h2>
        <p>6:00 PM flat; 6:45 PM with 45 unpaid minutes.</p>
      </section>

      <section id="11pm">
        <h2 className="text-lg font-semibold text-accent">
          What Time Does an 11 PM Shift End?
        </h2>
        <p>
          With 8 paid hours and 30 unpaid minutes: 7:30 AM the next calendar day.
        </p>
      </section>

      <section id="overnight">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Overnight Shifts
        </h2>
        <p>
          Do not force same-day ends. Keep absolute minutes, then map to the next
          day’s clock with an offset.
        </p>
      </section>

      <section id="multiple-breaks">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Multiple Breaks
        </h2>
        <p>Sum unpaid and paid minutes separately—never double-count.</p>
      </section>

      <section id="paid-unpaid">
        <h2 className="text-lg font-semibold text-accent">
          Paid Breaks vs. Unpaid Breaks
        </h2>
        <p>
          Paid breaks remain inside paid working time here. Unpaid breaks change
          either finish time or paid minutes depending on mode.
        </p>
      </section>

      <section id="weekly">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Weekly Working Hours
        </h2>
        <p>
          Multiply daily paid minutes by workdays, or sum enabled days in the
          planner. A classic pattern is 5 × 8 = 40 paid hours.
        </p>
      </section>

      <section id="monthly">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Monthly Working Hours
        </h2>
        <p>
          This calculator uses weekly × 52 ÷ 12 as an illustration—not a payroll
          month calendar.
        </p>
      </section>

      <section id="duration">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Shift Duration
        </h2>
        <p>
          Prefer integer minutes: hours × 60 + minutes. Defaults start at 8 hours
          but any custom length is allowed.
        </p>
      </section>

      <section id="midnight">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Time Across Midnight
        </h2>
        <p>
          Clock = totalMinutes mod 1440. Day offset = floor(totalMinutes / 1440).
        </p>
      </section>

      <section id="planner">
        <h2 className="text-lg font-semibold text-accent">
          How to Plan a Weekly Work Schedule
        </h2>
        <p>
          Enable weekdays you work, set starts and durations, leave rest days
          off. Totals roll into weekly and illustrative monthly paid hours.
        </p>
      </section>

      <section id="mistakes">
        <h2 className="text-lg font-semibold text-accent">
          Common Shift Calculation Mistakes
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Forgetting unpaid lunch extends the finish clock.</li>
          <li>Treating paid and unpaid breaks the same.</li>
          <li>Assuming overnight shifts end the same calendar day.</li>
          <li>Using a calculator as a legal overtime/break authority.</li>
        </ul>
      </section>

      <section id="lengths">
        <h2 className="text-lg font-semibold text-accent">
          Understanding Different Shift Lengths
        </h2>
        <p>
          4–12 hour and custom shifts use the same formulas—only the duration
          input changes.
        </p>
      </section>

      <section id="how-to-use">
        <h2 className="text-lg font-semibold text-accent">
          How to Use the 8-Hour Shift Calculator
        </h2>
        <p>
          Pick a mode, enter start and duration, add breaks, then read end time,
          paid vs elapsed totals, and optional weekly estimates.
        </p>
      </section>

      <section id="limits">
        <h2 className="text-lg font-semibold text-accent">
          Calculator Assumptions and Limitations
        </h2>
        <p>
          Integer minutes, no automatic DST adjustment, and no jurisdiction-specific
          meal rules. Confirm compliance with your labor authority.
        </p>
      </section>
    </article>
  );
}
