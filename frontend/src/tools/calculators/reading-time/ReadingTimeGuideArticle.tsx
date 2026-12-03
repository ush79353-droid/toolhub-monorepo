import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RT_FAQS } from './content';

export function ReadingTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Reading Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Reading time is the estimated minutes or hours needed to finish a book
          at a chosen pace. Faster readers finish sooner; denser prose or a
          second language can slow the same page count. This calculator turns
          book length and pages-per-minute (or pages-per-hour) into total time,
          then divides by your daily reading habit to estimate calendar days.
          Related:{' '}
          <Link
            href="/tools/olga-tokarczuk-books-calculator"
            className="text-primary hover:underline"
          >
            Olga Tokarczuk Books Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/audiobook-speed-calculator"
            className="text-primary hover:underline"
          >
            Audiobook Speed Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/time-duration-calculator"
            className="text-primary hover:underline"
          >
            Time Duration Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/time-calculator"
            className="text-primary hover:underline"
          >
            Time Calculator
          </Link>
          .
        </p>
      </section>

      <section id="questions-answered" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Questions this reading time calculator can answer
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>How long will it take to read this book at my pace?</li>
          <li>What is the total reading time in hours and minutes?</li>
          <li>How many days will it take if I read a set amount each day?</li>
          <li>How do Slow, Average, and Quick presets compare?</li>
          <li>What happens if I switch pages/minute to pages/hour?</li>
          <li>How should I set daily reading time for a realistic finish date?</li>
        </ul>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the time to read calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Choose reader type: Slow, Average, Quick, or customize your speed.
          </li>
          <li>
            Confirm or edit average reading speed and its unit (pages/minute or
            pages/hour).
          </li>
          <li>Enter the book&apos;s length in pages for your edition.</li>
          <li>Review total reading time.</li>
          <li>
            Enter daily reading time in hours (minutes stay in sync, or edit
            minutes directly).
          </li>
          <li>Review the period spent reading in days plus any leftover time.</li>
        </ol>
        <div
          className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-sm text-amber-950"
          role="note"
        >
          Pace depends on text difficulty, language, familiarity, and
          concentration. Use results as planning estimates, not rigid deadlines.
        </div>
      </section>

      <section id="worked-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculating reading time — an example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Book length: <strong className="text-accent">300 pages</strong>.
          Reading speed:{' '}
          <strong className="text-accent">0.5 pages per minute</strong>.
        </p>
        <div className="mt-3 rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm text-accent">
          Reading minutes = 300 ÷ 0.5 = 600
          <br />
          Reading hours = 600 ÷ 60 = 10
        </div>
        <p className="mt-3 text-muted-foreground">
          If you read <strong className="text-accent">1 hour per day</strong>{' '}
          (60 minutes):
        </p>
        <div className="mt-3 rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm text-accent">
          Days = 600 ÷ 60 = 10
        </div>
        <p className="mt-3 text-muted-foreground">
          So the same book is about 10 hours of reading—or roughly 10 days at
          one hour a day.
        </p>
      </section>

      <section id="reading-habits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Reading habits and planning
        </h2>
        <p className="mt-3 text-muted-foreground">
          Realistic daily goals beat ambitious streaks you abandon. Adjust speed
          for denser chapters, leave buffer for notes or re-reads, and treat the
          calendar estimate as a guide. Shorter sessions with good focus often
          beat longer distracted ones—update daily minutes when your routine
          changes.
        </p>
      </section>

      <section id="reading-time-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...RT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
