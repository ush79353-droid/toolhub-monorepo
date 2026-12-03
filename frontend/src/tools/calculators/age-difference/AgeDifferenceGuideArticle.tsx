import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AD_FAQS } from './content';

export function AgeDifferenceGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is an Age Difference?
        </h2>
        <p className="mt-3 text-muted-foreground">
          An age difference (or age gap) is how far apart two people are in
          chronological age—usually expressed in years, months, and days.
        </p>
      </section>

      <section id="calculator" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age Difference Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Choose From age, From dates of birth, or From years of birth. Only the
          date-of-birth path is calendar-exact for months and days.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Age Difference
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify who was born first (or who has the larger age).</li>
          <li>Compute the absolute calendar or duration gap.</li>
          <li>Report older/younger and state the precision of your inputs.</li>
        </ol>
      </section>

      <section id="example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Worked Example: Alex and Jordan
        </h2>
        <p className="mt-3 text-muted-foreground">
          Alex was born June 15, 1995. Jordan was born September 20, 2000. Alex
          was born first. Calendar difference:{' '}
          <strong className="text-accent">5 years, 3 months, 5 days</strong>.
          Subtracting rounded ages (for example “30” vs “25”) can miss months and
          days—use birth dates when you need exactness.
        </p>
      </section>

      <section id="ymd" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Do I Calculate Age Difference in Years, Months, and Days?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Prefer dates of birth. Subtract with month/day borrow the same way you
          compute exact age between two dates.
        </p>
      </section>

      <section id="relationships" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age Difference in Relationships
        </h2>
        <p className="mt-3 text-muted-foreground">
          People discuss age gaps socially; this calculator only measures time.
          It does not advise on relationships.
        </p>
      </section>

      <section id="gap" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate the Age Gap Between Two People
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter both identities’ data under one method and read the primary
          difference plus older/younger labels.
        </p>
      </section>

      <section id="from-dob" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Age Difference From Dates of Birth
        </h2>
        <p className="mt-3 text-muted-foreground">
          Select From dates of birth, pick both DOBs, and review exact Y/M/D plus
          total days and clock units (days×24).
        </p>
      </section>

      <section id="from-years" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Age Difference From Years of Birth
        </h2>
        <p className="mt-3 text-muted-foreground">
          |Y₁ − Y₂| years, labeled approximate because months and days are
          unknown.
        </p>
      </section>

      <section id="compare" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Compare Two People’s Ages
        </h2>
        <p className="mt-3 text-muted-foreground">
          From-age mode accepts years, months, and days for each person. Results
          match the precision you typed.
        </p>
      </section>

      <section id="older" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding Older and Younger Ages
        </h2>
        <p className="mt-3 text-muted-foreground">
          “Older” means born earlier (or currently having lived longer under the
          entered ages). Equal inputs yield a zero gap.
        </p>
      </section>

      <section id="leap" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Leap Years Affect Age Difference
        </h2>
        <p className="mt-3 text-muted-foreground">
          Leap days change February’s length and total-day counts between birth
          dates. Year-only mode ignores them.
        </p>
      </section>

      <section id="exact-dates" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why Exact Dates Matter When Calculating Age Difference
        </h2>
        <p className="mt-3 text-muted-foreground">
          Without months and days, two people born in 1995 and 2000 might be
          closer to four years apart or almost six—dates settle the question.
        </p>
      </section>

      <section id="ad-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...AD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
