import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AT_FAQS } from './content';

export function AddTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is an Add Time Calculator?
        </h2>
        <p className="mt-3 text-muted-foreground">
          An add time calculator sums durations expressed in hours, minutes, and
          seconds. It converts each row to seconds, adds them, and normalizes the
          total so minutes and seconds stay in range—without wrapping at 24 hours.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the Add Time Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter hours, minutes, and seconds for Time 1 and Time 2.</li>
          <li>Optionally add more rows with + Add another time.</li>
          <li>Pick a result format (HMS, decimal hours, minutes, or seconds).</li>
          <li>Open the breakdown to see how the total was built.</li>
        </ol>
      </section>

      <section id="manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Add Time Without the Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert each duration to seconds with{' '}
          <span className="font-mono text-accent">3600H + 60M + S</span>, add the
          integers, then reverse the conversion. Working in one unit avoids
          carrying mistakes when minutes or seconds overflow.
        </p>
      </section>

      <section id="hms" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Add Hours, Minutes, and Seconds
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example: 2h 35m 40s + 1h 45m 30s. Seconds 40 + 30 = 70 → 1m 10s.
          Minutes 35 + 45 + 1 = 81 → 1h 21m. Hours 2 + 1 + 1 = 4. Result:{' '}
          <strong className="text-accent">4h 21m 10s</strong> (15,670 seconds).
        </p>
      </section>

      <section id="days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Adding Days, Hours, and Minutes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Treat a day as 24 hours of duration. Two days and 3 hours become 51
          hours in the hours field, then add remaining minutes as usual.
        </p>
      </section>

      <section id="min-to-hr" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Add Minutes to Hours
        </h2>
        <p className="mt-3 text-muted-foreground">
          Put hours in the hours column and minutes in the minutes column, or
          enter 90 minutes alone and let normalization produce 1h 30m before or
          after summing with other rows.
        </p>
      </section>

      <section id="sec-to-min" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Add Seconds to Minutes
        </h2>
        <p className="mt-3 text-muted-foreground">
          50s + 20s = 70s → 1m 10s. Extra seconds always feed minutes; extra
          minutes feed hours.
        </p>
      </section>

      <section id="hr-to-min" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Convert Hours into Minutes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Multiply by 60. Two hours = 120 minutes. Use the optional unit
          converter for quick one-off conversions.
        </p>
      </section>

      <section id="min-to-sec" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Convert Minutes into Seconds
        </h2>
        <p className="mt-3 text-muted-foreground">
          Multiply by 60. Five minutes = 300 seconds.
        </p>
      </section>

      <section id="multiple" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Add Multiple Time Values
        </h2>
        <p className="mt-3 text-muted-foreground">
          Each row is independent. Summing ten 6-minute clips equals 60 minutes
          (1 hour). Keep at least two rows; remove extras when you no longer need
          them.
        </p>
      </section>

      <section id="decimal" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Add Decimal Hours
        </h2>
        <p className="mt-3 text-muted-foreground">
          1.5 hours = 1h 30m; 2.25 hours = 2h 15m. Decimal hours are converted to
          seconds (rounded) before addition so the total stays integer-based.
        </p>
      </section>

      <section id="total" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Total Time
        </h2>
        <p className="mt-3 text-muted-foreground">
          Primary display follows your result format. Secondary metrics always
          show decimal hours, decimal minutes, and total seconds from the same
          integer total.
        </p>
      </section>

      <section id="units" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Add Time Values with Different Units
        </h2>
        <p className="mt-3 text-muted-foreground">
          Mix units across columns freely—one row can be mostly minutes, another
          mostly hours—because every row collapses to seconds first.
        </p>
      </section>

      <section id="normalize" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding Time Normalization
        </h2>
        <p className="mt-3 text-muted-foreground">
          Normalization is carrying: 70 seconds → 1 minute 10 seconds; 81 minutes
          → 1 hour 21 minutes. The hour field may grow past 24 because this tool
          reports duration length, not a clock face.
        </p>
      </section>

      <section id="mistakes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Common Mistakes When Adding Time
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Treating 80 minutes as 80 on a clock instead of 1h 20m.</li>
          <li>Wrapping a 26-hour total back to 2:00 as if it were a clock.</li>
          <li>Mixing clock times (9:00 AM) with durations without converting.</li>
        </ul>
      </section>

      <section id="examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Real-Life Examples of Time Addition
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>1h 30m + 2h 15m = 3h 45m</li>
          <li>45m + 30m = 1h 15m</li>
          <li>10h 30m + 15h 45m = 26h 15m</li>
        </ul>
      </section>

      <section id="work" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time Addition for Work Hours
        </h2>
        <p className="mt-3 text-muted-foreground">
          Sum shift lengths or billable blocks as rows. For unpaid break
          adjustments on a single shift end time, use a dedicated shift
          calculator instead.
        </p>
      </section>

      <section id="projects" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time Addition for Project Durations
        </h2>
        <p className="mt-3 text-muted-foreground">
          Estimate each task, add the rows, and export the total in decimal hours
          for planning spreadsheets.
        </p>
      </section>

      <section id="travel" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time Addition for Travel Durations
        </h2>
        <p className="mt-3 text-muted-foreground">
          Add flight, layover, and transfer durations as separate rows to see
          door-to-door elapsed travel time (still a duration sum, not a timetable).
        </p>
      </section>

      <section id="at-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...AT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
