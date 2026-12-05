import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { OT_FAQS } from './content';

export function OlgaTokarczukBooksGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Olga Tokarczuk Books Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Olga Tokarczuk’s novels and essayistic fiction have drawn international
          readers since her Nobel Prize recognition, and English translations—from{' '}
          <em>Flights</em> to the monumental <em>The Books of Jacob</em>—make a
          large share of her work available beyond Polish. This planner estimates
          reading time from edition page counts, your pages-per-minute pace, and
          daily hours so you can decide whether to tackle the whole English
          catalog or a shorter subset. Related:{' '}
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

      <section id="who-is-olga" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Who is the Polish Nobel Prize laureate?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Olga Tokarczuk is a Polish author whose fiction often mixes myth,
          history, ecology, and contemporary life. She received the 2018 Nobel
          Prize in Literature (announced in 2019) “for a narrative imagination
          that with encyclopedic passion represents the crossing of boundaries as
          a form of life.” English-language publishers have issued major works
          including <em>Primeval and Other Times</em>,{' '}
          <em>House of Day, House of Night</em>, <em>Flights</em>,{' '}
          <em>Drive Your Plow Over the Bones of the Dead</em>,{' '}
          <em>The Books of Jacob</em>, and <em>The Empusium</em>. Themes of
          travel, community, and moral ambiguity help explain why international
          readers keep discovering her backlog.
        </p>
      </section>

      <section id="how-calculator-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does our calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Choose whether you want to plan <strong className="text-accent">everything</strong>{' '}
            or only a <strong className="text-accent">few books</strong> that fit
            your window.
          </li>
          <li>Set a starting date and total reading period (days or weeks).</li>
          <li>Pick Slow, Average, or Fast—or type your own pages per minute.</li>
          <li>Enter how many hours you usually read each day.</li>
          <li>Choose a book order (chronological, length, or rating sorts).</li>
          <li>
            Review the table: titles, publisher page counts, and estimated
            duration.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Available minutes = days × hours/day × 60. Available pages = minutes ×
          pages/minute. Each book’s minutes = pages ÷ pages/minute. In “few
          books” mode the planner walks the sorted list and keeps every title
          that still fits the page budget (deterministic greedy packing—not a
          claim of global optimality).
        </p>
        <div
          className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-sm text-amber-950"
          role="note"
        >
          Reading speed varies by reader, language, and book density. Treat the
          presets as planning defaults and adjust pages/minute for denser prose
          or slower sessions.
        </div>
      </section>

      <section id="read-all-books" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          I want to read ALL the books!
        </h2>
        <p className="mt-3 text-muted-foreground">
          “Plenty of time” mode lists the full supported English catalog, sums
          pages and reading minutes, and compares that total with your available
          window. If the window is too short, the summary shows additional time
          needed and an estimated completion date at your daily pace—books are
          never silently dropped in this mode.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Worked example
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Reading speed: 0.5 pages/minute</li>
          <li>Daily reading: 1 hour</li>
          <li>Available period: 15 days</li>
          <li>Available reading time: 15 hours (900 minutes)</li>
          <li>Available pages: 450</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Raise daily hours, extend the period, or switch to “few books” mode if
          you want a shorter challenge. Lengthen the schedule until the full
          catalog fits, or keep a personal reading challenge across months.
        </p>
        <div
          className="mt-4 rounded-xl border border-sky-200 bg-sky-50 px-3 py-3 text-sm text-sky-950"
          role="note"
        >
          A multi-month Tokarczuk challenge is a great way to pace long titles
          like <em>The Books of Jacob</em> without rushing denser passages.
        </div>
      </section>

      <section id="literary-nobel" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Literary Nobel — what even is it?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Nobel Prize in Literature recognizes outstanding literary work as
          judged by the Swedish Academy. Awards often introduce authors writing
          in less widely translated languages to new audiences. Tokarczuk’s
          recognition accelerated English-language interest in her earlier books
          and later translations—useful context when you are deciding how deep to
          go into her bibliography.
        </p>
      </section>

      <section id="olga-tokarczuk-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...OT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
