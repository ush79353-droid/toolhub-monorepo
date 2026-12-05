import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RS_FAQS } from './content';

export function ReadingSpeedGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Reading Speed Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Reading is growing as a daily habit, but speed and duration are
          different ideas. Duration asks how long a book takes; speed asks how
          many pages or words you cover per minute. This calculator measures
          pace from a timed sample, then projects daily pages or words and
          estimated books per year from your daily reading habit. Related:{' '}
          <Link
            href="/tools/reading-time-calculator"
            className="text-primary hover:underline"
          >
            Reading Time Calculator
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
            href="/tools/olga-tokarczuk-books-calculator"
            className="text-primary hover:underline"
          >
            Olga Tokarczuk Books Calculator
          </Link>
          .
        </p>
        <div
          className="mt-4 rounded-xl border border-sky-200 bg-sky-50 px-3 py-3 text-sm text-sky-950"
          role="note"
        >
          If you prefer listening instead, our{' '}
          <Link
            href="/tools/audiobook-speed-calculator"
            className="font-medium text-primary hover:underline"
          >
            Audiobook Speed Calculator
          </Link>{' '}
          can show how long titles take at different playback speeds.
        </div>
      </section>

      <section id="methods" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Page-reading and word-reading methods
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Page-reading time</strong> uses pages
          finished in a timed session: pages/minute = pages ÷ minutes. Daily
          pages = speed × daily minutes. Books/year = daily pages × 365 ÷
          average pages per book (default 220).
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Word-reading time</strong> uses the
          same structure with words: words/minute, words/day, and books/year
          against average words per book (default 80,000). Do not treat page and
          word results as interchangeable—layouts and word density differ by
          edition.
        </p>
        <div className="mt-3 rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm text-accent">
          Speed = amount ÷ session minutes
          <br />
          Daily amount = speed × daily minutes
          <br />
          Books/year = daily amount × 365 ÷ average book length
        </div>
      </section>

      <section id="using-estimates" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using the estimates
        </h2>
        <p className="mt-3 text-muted-foreground">
          Pick an average book length that matches the kinds of books you
          usually finish. Dense nonfiction may need a slower sample; light
          fiction may read faster. Compare page-based and word-based modes only
          after measuring each with its own sample. Treat yearly book counts as
          planning guides, not strict targets—breaks, rereads, and difficulty
          all shift real output.
        </p>
      </section>

      <section id="reading-speed-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...RS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
