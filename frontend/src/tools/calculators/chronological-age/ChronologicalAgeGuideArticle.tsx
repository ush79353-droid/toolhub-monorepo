import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CHR_FAQS } from './content';

export function ChronologicalAgeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is Chronological Age? What Is Biological Age?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Chronological age is the calendar time that has passed since your date
          of birth. Biological age estimates how a body is aging physiologically
          and is a different concept—this calculator does not compute it. Exact
          chronological age matters for school eligibility, legal age bands,
          birthday planning, and everyday “how old am I?” questions.
        </p>
      </section>

      <section id="how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Is Chronological Age Calculated?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the date of birth.</li>
          <li>Select the comparison (current) date.</li>
          <li>Compute completed years, then months, then remaining days.</li>
          <li>Optionally review total days, weeks, and the next birthday.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: born 15 March 2000, as of 29 November 2025 → 25 years, 8
          months, 14 days.
        </p>
      </section>

      <section id="manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculating Chronological Age Manually
        </h2>
        <p className="mt-3 text-muted-foreground">
          Subtract the birth year from the comparison year, then months and days.
          If the day is smaller, borrow days from the previous month (using that
          month’s length). If months go negative, borrow a year. Leap days change
          February’s length—never treat every month as 30 days.
        </p>
      </section>

      <section id="calculator" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Chronological Age Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter two dates; results update automatically. Use today for current
          age, or pick another date to ask “how old was I then?” or “how old will
          I be then?”
        </p>
      </section>

      <section id="on-date" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Old Was I on This Date?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Set the comparison date to any day on or after your birthdate. The
          years/months/days block is your chronological age on that day.
        </p>
      </section>

      <section id="time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">This Is Your Time!</h2>
        <p className="mt-3 text-muted-foreground">
          Age calculations help mark milestones, birthdays, educational stages,
          work anniversaries, and personal reflection. They describe time lived;
          they do not prescribe what your future holds.
        </p>
      </section>

      <section id="expectancy" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Average Life Expectancy
        </h2>
        <p className="mt-3 text-muted-foreground">
          Life expectancy figures are population averages that vary by country,
          cohort, and methodology. They are not personal forecasts from
          chronological age alone. This tool stays focused on calendar age.
        </p>
      </section>

      <section id="chr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CHR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
