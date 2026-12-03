import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PD_FAQS } from './content';

export function PalindromeDateGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Palindrome Date Finder
        </h2>
        <p className="mt-3 text-muted-foreground">
          A palindrome date reads the same forward and backward once you write
          it in a chosen format and drop the separators. This finder searches a
          date range, respects DD-MM-YYYY / MM-DD-YYYY / YYYY-MM-DD and 2- or
          4-digit years, and only keeps real Gregorian calendar days.
        </p>
        <p className="mt-3 text-muted-foreground">
          Example (four-digit DD-MM-YYYY):{' '}
          <strong className="text-accent">12-02-2021</strong> → digits{' '}
          <strong className="text-accent">12022021</strong> (12 February 2021).
          The same idea in YYYY-MM-DD highlights a different day:{' '}
          <strong className="text-accent">2021-12-02</strong> →{' '}
          <strong className="text-accent">20211202</strong> (2 December 2021).
        </p>
      </section>

      <section id="what-are" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What are palindromes?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A palindrome is a sequence that matches its reverse—words like
          “level,” numbers like 12321, or date digit strings like 12022021.
          Date palindromes inherit that digit test, but only after you pick how
          day, month, and year are ordered on the page. Change the format and
          you change the string under test.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this palindrome date finder?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Open preferences and choose a date format.</li>
          <li>Select a 4-digit or 2-digit year representation.</li>
          <li>Enter the starting date.</li>
          <li>Enter the ending date (must not be earlier than the start).</li>
          <li>Read the match count, calendar card, and results table.</li>
          <li>Use Previous/Next to move through every match.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/date-calculator"
            className="text-primary hover:underline"
          >
            Date Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          ,{' '}
          <Link
            href="/tools/leap-year-calculator"
            className="text-primary hover:underline"
          >
            Leap Year Calculator
          </Link>
          .
        </p>
      </section>

      <section id="why-care" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why do we care about palindromes?
        </h2>
        <p className="mt-3 text-muted-foreground">
          People notice symmetry—in language, integers, and calendars. Palindrome
          dates become memorable markers for anniversaries, classroom demos, or
          social posts. The fascination is cultural and mathematical: the day is
          ordinary; the written pattern is special.
        </p>
      </section>

      <section id="beauty-math" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Palindromic numbers — the beauty in math
        </h2>
        <p className="mt-3 text-muted-foreground">
          Integer palindromes reverse cleanly (7, 121, 3443). Even-length and
          odd-length forms both work; the center digit is free in odd lengths.
          Date finders reuse that reverse-and-compare idea on a constrained
          digit layout (six or eight digits after separators are removed) and
          then demand a valid month, day, and leap-year-aware February.
        </p>
      </section>

      <section id="celebrate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How can you celebrate palindrome days?
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Save upcoming matches from your preferred format.</li>
          <li>Plan a small themed note, photo, or classroom puzzle.</li>
          <li>Compare how many hits each format yields in the same year.</li>
          <li>Share the digit string alongside the calendar date to avoid format confusion.</li>
          <li>
            Explore neighboring tools like{' '}
            <Link
              href="/tools/month-calculator"
              className="text-primary hover:underline"
            >
              Month Calculator
            </Link>{' '}
            or{' '}
            <Link
              href="/tools/day-of-the-year-calculator"
              className="text-primary hover:underline"
            >
              Day of the Year Calculator
            </Link>
            .
          </li>
        </ul>
      </section>

      <section id="palindrome-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
