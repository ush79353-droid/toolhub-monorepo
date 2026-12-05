import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LA_FAQS } from './content';

export function LunarAgeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Lunar Age Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Lunar age means counting years with a lunar (or lunisolar) calendar
          instead of—or in addition to—the Gregorian completed-years system.
          This calculator supports traditional Chinese age conventions and Hijri
          (Islamic) completed years as separate modes so their rules never mix.
        </p>
      </section>

      <section id="what-means" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What does lunar age mean?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Western age usually counts completed birthdays on the Gregorian
          calendar. Traditional Chinese age often starts at one and increases at
          Chinese New Year. Hijri age counts completed years on a lunar
          calendar of about 354–355 days. Calling all of these “lunar age” is
          convenient, but the conventions are not interchangeable.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Lunar age calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Chinese calendar or Hijri calendar.</li>
          <li>
            For Chinese: pick current age (simplified) or date of birth
            (relatedYear boundaries).
          </li>
          <li>
            If using simplified Chinese age, set whether Chinese New Year has
            already occurred.
          </li>
          <li>For Hijri: enter date of birth and as-of date.</li>
          <li>Read the labeled result and method note.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/korean-age-calculator"
            className="text-primary hover:underline"
          >
            Korean Age Calculator
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/age-calculator"
            className="text-primary hover:underline"
          >
            Age Calculator
          </Link>
          .
        </p>
      </section>

      <section id="basis" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The basis of how to calculate lunar age
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Chinese traditional age
        </h3>
        <p className="mt-2 text-muted-foreground">
          Simplified current-age method: Chinese age = Gregorian age + 1 if New
          Year has occurred, else + 2. Birth-date method: Chinese age = current
          Chinese relatedYear − birth relatedYear + 1 (ICU Chinese calendar).
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">Hijri age</h3>
        <p className="mt-2 text-muted-foreground">
          Convert birth and as-of Gregorian dates to Umm al-Qura Hijri dates,
          then compute completed years with Hijri month/day birthday rules. This
          is not the Chinese New Year formula.
        </p>
      </section>

      <section id="what-is-mine" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is my lunar age?
        </h2>
        <p className="mt-3 text-muted-foreground">
          It depends on the system you select. Chinese traditional age and Hijri
          age answer different cultural and religious calendar questions. Always
          check the method line on the result card.
        </p>
      </section>

      <section id="chinese-lunar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is my Chinese lunar age?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example (simplified): current age 24 with New Year already occurred →
          Chinese lunar age 25. If New Year has not occurred → 26. For boundaries
          near Chinese New Year, prefer date-of-birth mode so the calendar—not
          the checkbox—decides whether the new lunar year has started.
        </p>
      </section>

      <section id="lunar-age-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...LA_FAQS]} />
        </div>
      </section>
    </article>
  );
}
