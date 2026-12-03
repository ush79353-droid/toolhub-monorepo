import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BCAD_FAQS } from './content';

export function BcToAdGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-means" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Do BC and AD Stand For?
        </h2>
        <p className="mt-3 text-muted-foreground">
          BC means Before Christ; AD means Anno Domini. BCE (Before Common Era)
          and CE (Common Era) use the same year numbers with secular labels. BC
          years count backward toward 1 BC; AD years count forward from 1 AD.
          There is no year zero in this traditional system.
        </p>
      </section>

      <section id="timeline" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">BC and AD Timeline</h2>
        <p className="mt-3 text-muted-foreground">
          Chronological order near the era change:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 p-3 font-mono text-xs text-accent sm:text-sm">
{`5 BC
4 BC
3 BC
2 BC
1 BC
1 AD
2 AD
3 AD
4 AD
5 AD`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          The jump from 1 BC to 1 AD is one year of elapsed time—not two years
          with a zero in between.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate the Time Difference Between BC and AD
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use the missing-year-zero rule:
        </p>
        <p className="mt-3 font-mono text-sm text-accent">
          Time difference = BC year + AD year − 1
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the BC/BCE year as a positive whole number.</li>
          <li>Enter the AD/CE year as a positive whole number.</li>
          <li>Choose years, centuries, or millennia for the primary display.</li>
        </ol>
      </section>

      <section id="examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Historical Year Calculation Examples
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>100 BC → 2022 AD: 100 + 2022 − 1 = 2,121 years.</li>
          <li>500 BC → 500 AD: 500 + 500 − 1 = 999 years.</li>
          <li>44 BC → 2026 AD: 44 + 2026 − 1 = 2,069 years.</li>
          <li>1 BC → 1 AD: 1 + 1 − 1 = 1 year.</li>
          <li>1000 BC → 2000 AD: 1000 + 2000 − 1 = 2,999 years.</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Illustrative examples only—always recompute from your chosen years.
        </p>
      </section>

      <section id="no-zero" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why Is There No Year Zero?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Historical BC/AD labels grew from medieval Christian chronology and
          never included a year 0. Astronomers often map 1 BC to year 0 and 2 BC
          to year −1 for math, then convert back for display. This calculator
          keeps traditional labels while applying BC + AD − 1.
        </p>
      </section>

      <section id="bce-ce" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          BC, BCE, AD, and CE Explained
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-accent">
                <th className="py-2 pr-3 font-semibold">Traditional</th>
                <th className="py-2 pr-3 font-semibold">Alternative</th>
                <th className="py-2 font-semibold">Meaning</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">BC</td>
                <td className="py-2 pr-3">BCE</td>
                <td className="py-2">Before Common Era</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">AD</td>
                <td className="py-2 pr-3">CE</td>
                <td className="py-2">Common Era</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          Both systems share numbering. “100 BC” and “100 BCE” are the same
          year; “2026 AD” and “2026 CE” are the same year.
        </p>
      </section>

      <section id="bcad-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BCAD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
