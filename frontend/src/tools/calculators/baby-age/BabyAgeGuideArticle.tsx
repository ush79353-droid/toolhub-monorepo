import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BA_FAQS } from './content';

export function BabyAgeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is a Baby Age Calculator?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A baby age calculator turns a birthdate into chronological age in
          years, months, and days—plus weeks, total days, and monthly milestone
          dates.
        </p>
      </section>

      <section id="why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why Are Baby Month and Baby Age Charts Important?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Charts help parents anticipate monthly birthdays, well visits, and
          approximate development windows. They are planning aids, not medical
          diagnoses.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Do I Use the Baby Age Calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your baby&apos;s birthdate.</li>
          <li>Read exact age, weeks, and total days.</li>
          <li>Open the baby month calendar for upcoming milestones.</li>
        </ol>
      </section>

      <section id="days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Your Baby&apos;s Age in Days
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example: October 1 to October 10 is{' '}
          <strong className="text-accent">9 days</strong>. Track 100-, 500-, and
          1,000-day milestones from the same day count.
        </p>
      </section>

      <section id="weeks" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Many Weeks Old Is My Baby?
        </h2>
        <p className="mt-3 text-muted-foreground">
          ⌊days ÷ 7⌋ completed weeks. Sixty days →{' '}
          <strong className="text-accent">8 weeks and 4 days</strong>.
        </p>
      </section>

      <section id="months" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Many Months Old Is My Baby?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use calendar months from the birthdate. January 15 to April 15 is 3
          completed months; January 15 to April 10 is 2 months and leftover days.
        </p>
      </section>

      <section id="weeks-to-months" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Baby Age in Weeks to Months
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert weeks to days, then apply calendar age—or compare both outputs
          side by side in the results panel.
        </p>
      </section>

      <section id="calendar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Baby Month Calendar</h2>
        <p className="mt-3 text-muted-foreground">
          Each row adds one calendar month to the birthdate. If the birth day
          does not exist in the target month (January 31 → February), the date
          clamps to the last day of that month.
        </p>
      </section>

      <section id="milestones" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Baby Development Milestones
        </h2>
        <p className="mt-3 text-muted-foreground">
          Common reference ages include newborn, 1–4 months, 6, 9, 12, 18, and 24
          months. Babies develop on unique timelines—contact a pediatrician with
          concerns rather than treating charts as strict requirements.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Newborn: first weeks of life</li>
          <li>2–4 months: early social smiles and head control ranges</li>
          <li>6 months: sitting with support for many babies</li>
          <li>9–12 months: crawling/cruising ranges; first birthday</li>
          <li>18–24 months: toddler language and motor ranges</li>
        </ul>
      </section>

      <section id="birthday" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Your Baby&apos;s First Birthday
        </h2>
        <p className="mt-3 text-muted-foreground">
          The first birthday is the 12-month milestone—the same month and day one
          year later (with Feb 29 rules when applicable).
        </p>
      </section>

      <section id="leap" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Leap Years Affect Baby Age
        </h2>
        <p className="mt-3 text-muted-foreground">
          Leap days change total day counts and February month-end clamps for
          late-January births.
        </p>
      </section>

      <section id="manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Your Baby&apos;s Age Manually
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example: birth October 10, 2025 and reference December 3, 2026 →{' '}
          <strong className="text-accent">1 year, 1 month, 23 days</strong> after
          calendar borrow.
        </p>
      </section>

      <section id="ba-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...BA_FAQS]} />
        </div>
      </section>
    </article>
  );
}
