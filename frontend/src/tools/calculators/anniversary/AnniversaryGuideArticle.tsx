import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ANN_FAQS, ANN_GIFT_ROWS } from './content';

export function AnniversaryGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is an Anniversary?
        </h2>
        <p className="mt-3 text-muted-foreground">
          An anniversary marks the yearly return of an important date—weddings,
          relationships, jobs, businesses, and other milestones.
        </p>
      </section>

      <section id="calculator" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Anniversary Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter the original date to see how long you have been celebrating, when
          the next annual date falls, and which milestones are still ahead.
        </p>
      </section>

      <section id="wedding-when" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          When Is My Wedding Anniversary?
        </h2>
        <p className="mt-3 text-muted-foreground">
          It is the next occurrence of your wedding month and day. If that date
          already passed this year, the next one is next year.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate an Anniversary
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Record the original event date.</li>
          <li>Compute calendar years, months, and days to today.</li>
          <li>Find the next annual observance and count the days remaining.</li>
        </ol>
      </section>

      <section id="traditional" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Traditional Anniversary Gifts
        </h2>
        <p className="mt-3 text-muted-foreground">
          Traditional lists associate years with materials such as paper, wood,
          silver, and gold. They are cultural references, not requirements.
        </p>
      </section>

      <section id="modern" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Modern Anniversary Gifts
        </h2>
        <p className="mt-3 text-muted-foreground">
          Modern lists update those themes with clocks, china, jewelry, and other
          contemporary ideas. Use them as inspiration.
        </p>
      </section>

      <section id="milestones" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Wedding Anniversary Milestones
        </h2>
        <p className="mt-3 text-muted-foreground">
          Common checkpoints include 1, 5, 10, 25, 50, and 60 years. The
          calculator lists dates and whether each milestone is still upcoming.
        </p>
      </section>

      <section id="married" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Long Have We Been Married?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enable wedding context and enter the wedding date. Elapsed time is
          calendar-exact; gift suggestions appear for the next anniversary number.
        </p>
      </section>

      <section id="next" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate the Next Anniversary
        </h2>
        <p className="mt-3 text-muted-foreground">
          Compare today’s date with this year’s observance. If today is on or
          before that date, use it; otherwise use next year.
        </p>
      </section>

      <section id="ymd" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Years, Months, and Days Together
        </h2>
        <p className="mt-3 text-muted-foreground">
          Subtract with borrow across months of real length—the same calendar
          engine as Omega’s Age Calculator.
        </p>
      </section>

      <section id="example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Anniversary Calculation Example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Wedding date June 15, 2020. As of November 27, 2026 you have completed{' '}
          <strong className="text-accent">6 years, 5 months, 12 days</strong>.
          The next anniversary is June 15, 2027 (7th), with a traditional gift
          theme of wool or copper and a modern desk-set theme on common lists.
        </p>
      </section>

      <section id="why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why Anniversary Dates Matter
        </h2>
        <p className="mt-3 text-muted-foreground">
          They help people plan celebrations, gifts, and workplace recognition.
          Accurate calendars prevent missing leap-year and month-end edge cases.
        </p>
      </section>

      <section id="world" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Anniversary Celebrations Around the World
        </h2>
        <p className="mt-3 text-muted-foreground">
          Gift materials and milestone names vary by culture and era. Treat any
          table as one regional convention among many.
        </p>
      </section>

      <section id="gift-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Traditional & Modern Gift Reference
        </h2>
        <p className="mt-3 text-muted-foreground">
          Illustrative English-language associations—not a universal standard.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-accent">
                <th className="py-2 pr-3 font-semibold">Year</th>
                <th className="py-2 pr-3 font-semibold">Traditional</th>
                <th className="py-2 font-semibold">Modern</th>
              </tr>
            </thead>
            <tbody>
              {ANN_GIFT_ROWS.map((row) => (
                <tr key={row.year} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums text-accent">
                    {row.year}
                  </td>
                  <td className="py-2 pr-3 text-muted-foreground">
                    {row.traditional}
                  </td>
                  <td className="py-2 text-muted-foreground">{row.modern}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ann-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...ANN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
