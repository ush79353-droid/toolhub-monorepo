import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MB_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function MatchedBettingGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Matched betting pairs a bookmaker back bet with an opposing exchange
          lay bet so the two possible results are financially balanced (after
          commission). This calculator estimates the optimal lay stake,
          liability, qualifying loss, or free-bet conversion for entered
          decimal odds. It is a maths helper—not a betting account or automated
          placer.
        </p>
      </section>

      <section id="mb-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is Matched Betting?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A <strong>back</strong> bet profits if the selection wins. A{' '}
          <strong>lay</strong> bet profits if it loses. By choosing a lay stake
          that offsets the bookmaker position, you can turn a promotion into a
          known small loss (qualifying) or a conversion profit (free bet).
          Exchange commission on net lay winnings changes the exact lay stake
          required.
        </p>
        <div className={calloutClass}>
          Example: £10 at 2.00 backed and laid near 2.10 with 2% commission
          needs about £9.62 lay stake and shows roughly £0.58 qualifying loss
          either way.
        </div>
      </section>

      <section id="mb-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Matched Betting Calculator — How to Calculate Matched Betting
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Qualifying, Free bet (SNR), or Free bet (SR).</li>
          <li>Enter the back stake or free-bet face value.</li>
          <li>Enter bookmaker back odds (decimal).</li>
          <li>Enter exchange lay odds.</li>
          <li>Enter exchange commission %.</li>
          <li>Read the optimal lay stake and liability.</li>
          <li>Review matched loss or conversion profit and both outcomes.</li>
        </ol>
        <div className={formulaBox}>
          <p>Qualifying / SR lay stake: LS = S × B / (L − c)</p>
          <p>SNR lay stake: LS = S × (B − 1) / (L − c)</p>
          <p>Liability: LL = LS × (L − 1)</p>
          <p>Qualifying loss: S − LS × (1 − c)</p>
          <p>Free-bet conversion: LS × (1 − c)</p>
        </div>
      </section>

      <section id="mb-risk" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is No-Risk Matched Betting? Is It Risk-Free?
        </h2>
        <p className="mt-3 text-muted-foreground">
          “No-risk” marketing usually means the two outcomes are balanced on
          paper. Real-world risks remain: odds moving before both sides are
          matched, partial fills, market suspension, voids, different
          settlement rules, delays, betting limits, and account restrictions.
          Commission and human error also matter. This tool does not guarantee
          profit.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/net-profit-margin-calculator"
              className="text-primary hover:underline"
            >
              Net Profit Margin Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/salary-calculator"
              className="text-primary hover:underline"
            >
              Salary Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="mb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
