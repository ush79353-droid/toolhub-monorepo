import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PEV_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnClass =
  'mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-950';

export function PokerEvGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Poker EV Calculator estimates the Expected Value of a simple
          two-outcome decision from your chance to win, profit if you win, chance
          to lose, and loss if you lose. It helps separate long-run mathematics
          from any single result.
        </p>
        <div className={warnClass}>
          Omega Calculators does not endorse gambling. If you feel that you or
          someone you know is at risk of gambling, seek professional help and
          consider setting limits. Always gamble responsibly.
        </div>
      </section>

      <section id="pev-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is EV in poker?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Expected Value (EV) is the average financial outcome you would expect
          from a decision if the same situation repeated many times under the same
          probabilities and payoffs. Positive EV means a favorable long-run
          expectation; negative EV means the opposite; zero EV is break-even.
          Positive EV does not guarantee winning any individual hand.
        </p>
      </section>

      <section id="pev-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate the EV in poker?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Estimate your chance of winning and losing.</li>
          <li>Estimate profit if you win and loss if you lose.</li>
          <li>Convert percentages to decimals (divide by 100).</li>
          <li>Multiply win probability by win profit.</li>
          <li>Multiply lose probability by loss amount.</li>
          <li>Subtract expected losses from expected gains.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>EV = (Pw × Vw) − (Pl × Vl)</strong>
          </p>
          <p>Pw, Pl — probabilities (use decimals in the formula)</p>
          <p>Vw — profit if you win</p>
          <p>Vl — amount lost if you lose</p>
        </div>
        <div className={calloutClass}>
          Example: 60% × 500 − 40% × 200 = 300 − 80 = <strong>+220</strong>.
        </div>
      </section>

      <section id="pev-dice" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          An example using dice
        </h2>
        <p className="mt-3 text-muted-foreground">
          Suppose a fair six-sided die pays 5 units on two winning faces (2/6 ≈
          33.33%) and costs 2 units on the other four faces (4/6 ≈ 66.67%):
        </p>
        <div className={formulaBox}>
          <p>EV ≈ (0.3333 × 5) − (0.6667 × 2) ≈ 1.6665 − 1.3334 ≈ 0.33</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          About +0.33 units per roll on average—even though most rolls lose. That
          is the same idea as positive EV in poker.
        </p>
      </section>

      <section id="pev-poker" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Back to poker</h2>
        <p className="mt-3 text-muted-foreground">
          Poker decisions reuse the same structure: estimate win/lose chances and
          the money made or lost in each case, then compute EV. Real decisions
          may also involve pot size, money already invested, future streets, rake,
          and more than two outcomes. This calculator is a teaching aid for the
          two-outcome formula—not a complete poker solver.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/matched-betting-calculator"
              className="text-primary hover:underline"
            >
              Matched Betting Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/percentage-calculator"
              className="text-primary hover:underline"
            >
              Percentage Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="pev-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PEV_FAQS]} />
        </div>
      </section>
    </article>
  );
}
