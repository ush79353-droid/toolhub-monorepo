import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PO_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnClass =
  'mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-950';

const HANDS: Array<{ name: string; blurb: string; example: string }> = [
  {
    name: 'Royal Flush',
    blurb: 'A-K-Q-J-10 of the same suit—the highest straight flush.',
    example: 'A♠ K♠ Q♠ J♠ 10♠',
  },
  {
    name: 'Straight Flush',
    blurb: 'Five consecutive ranks, all the same suit.',
    example: '9♥ 8♥ 7♥ 6♥ 5♥',
  },
  {
    name: 'Four of a Kind',
    blurb: 'Four cards of the same rank plus one kicker.',
    example: 'A♣ A♦ A♥ A♠ K♣',
  },
  {
    name: 'Full House',
    blurb: 'Three of one rank and two of another.',
    example: 'K♠ K♥ K♦ 9♣ 9♥',
  },
  {
    name: 'Flush',
    blurb: 'Five cards of the same suit, not consecutive.',
    example: 'A♦ J♦ 9♦ 4♦ 2♦',
  },
  {
    name: 'Straight',
    blurb: 'Five consecutive ranks, mixed suits (Ace can be high or low).',
    example: '9♣ 8♦ 7♥ 6♠ 5♣',
  },
  {
    name: 'Three of a Kind',
    blurb: 'Three cards of the same rank plus two kickers.',
    example: 'Q♠ Q♥ Q♦ 9♣ 2♥',
  },
  {
    name: 'Two Pair',
    blurb: 'Two different pairs plus one kicker.',
    example: 'J♣ J♦ 4♥ 4♠ A♦',
  },
  {
    name: 'One Pair',
    blurb: 'Two cards of the same rank plus three kickers.',
    example: '10♠ 10♥ A♦ K♣ 2♣',
  },
  {
    name: 'High Card',
    blurb: 'No pair or better—highest cards decide.',
    example: 'A♠ K♦ Q♣ J♥ 9♠',
  },
];

export function PokerOddsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Poker Odds Calculator estimates Texas Hold’em win, tie, and lose
          probabilities plus hand equity from your hole cards, known community
          cards, and the number of opponents. Unknown cards are drawn from the
          remaining deck by exact enumeration or Monte Carlo simulation.
        </p>
        <div className={warnClass}>
          Omega Calculators does not endorse gambling. If you feel that you or
          someone you know is at risk of gambling, we encourage you to seek
          professional help and consider setting limits. You should always
          gamble responsibly and know when to stop.
        </div>
      </section>

      <section id="po-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the poker equity calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the two hole cards you were dealt.</li>
          <li>Choose how many opponents you face.</li>
          <li>
            If you know any opponent hole cards, enable “Set their cards” and
            enter them.
          </li>
          <li>Select known community cards (flop, turn, and/or river).</li>
          <li>Leave unknown cards as Unknown.</li>
          <li>
            Read win, tie, lose, and equity percentages—results update when the
            hand is valid.
          </li>
        </ol>
        <div className={calloutClass}>
          Preflop, flop, turn, and river are all supported. You do not need all
          five community cards before calculating.
        </div>
      </section>

      <section id="po-equity" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is equity in poker?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Equity is the estimated share of the pot you expect over many repeated
          outcomes with the same known cards. An outright win contributes 100% of
          that outcome; a two-way tie contributes 50%; a three-way tie about
          33.3%. Equity is not a guarantee that you will win the current hand.
        </p>
      </section>

      <section id="po-ev" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the difference between equity and EV in poker?
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong>Equity</strong> is your estimated share of the pot from card
          outcomes. <strong>Expected value (EV)</strong> is the average monetary
          result of a decision (call, fold, raise) given probabilities and
          payoffs. They are related but not the same: equity helps size your pot
          claim; EV evaluates whether a specific action makes money long-term.
        </p>
        <p className="mt-3 text-muted-foreground">
          For a simple two-outcome EV worksheet, see the{' '}
          <Link
            href="/tools/poker-ev-calculator"
            className="text-primary hover:underline"
          >
            Poker EV Calculator
          </Link>
          .
        </p>
      </section>

      <section id="po-odds" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate poker odds?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify known hole cards and community cards.</li>
          <li>List the remaining unknown cards in the deck.</li>
          <li>Enumerate or simulate legal completions without replacement.</li>
          <li>Evaluate each player’s best five-card hand from seven cards.</li>
          <li>Compare hands to classify win, loss, or tie.</li>
          <li>Convert counts into percentages and equity.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>P(Win) = (Winning outcomes / Total outcomes) × 100</strong>
          </p>
          <p>
            Equity = average pot share across outcomes (ties split the share).
          </p>
          <p>P(Win) + P(Tie) + P(Lose) ≈ 100% (minor rounding allowed).</p>
        </div>
      </section>

      <section id="po-hands" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What are the different poker hands?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Standard high-hand rankings from strongest to weakest:
        </p>
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-muted-foreground">
          {HANDS.map((h) => (
            <li key={h.name}>
              <strong className="text-accent">{h.name}.</strong> {h.blurb}{' '}
              Example: <span className="tabular-nums">{h.example}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/poker-ev-calculator"
              className="text-primary hover:underline"
            >
              Poker EV Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/matched-betting-calculator"
              className="text-primary hover:underline"
            >
              Matched Betting Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="po-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PO_FAQS]} />
        </div>
      </section>
    </article>
  );
}
