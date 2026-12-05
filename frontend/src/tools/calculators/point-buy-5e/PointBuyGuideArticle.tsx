import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { POINT_BUY_COST_TABLE } from './abilities';
import { PB_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function PointBuyGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Point Buy Calculator 5e helps you build Dungeons &amp; Dragons 5th
          Edition ability scores with the standard 27-point budget. Purchase
          scores from 8 to 15 using the official cost table, apply racial or
          species bonuses, and read final scores with ability modifiers.
        </p>
      </section>

      <section id="pb-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the point buy calculator for 5e?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Confirm the point budget (default 27) and score limits.</li>
          <li>Set each of the six base ability scores.</li>
          <li>Review the point cost next to every score.</li>
          <li>Check total points spent and remaining budget.</li>
          <li>Select a race or species (or Custom for flexible ASIs).</li>
          <li>Review racial bonuses, final totals, and modifiers.</li>
        </ol>
        <div className={calloutClass}>
          Default 5e point-buy budget is <strong>27 points</strong>. Scores are
          purchased between 8 and 15 before racial bonuses.
        </div>
      </section>

      <section id="pb-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is DnD point buy?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Point buy lets every character spend the same budget of points on
          ability scores instead of rolling randomly. Higher scores cost more,
          so strong dumps and high primaries are a trade-off. Compared with the
          standard array (15, 14, 13, 12, 10, 8) or 4d6-drop-lowest rolling, point
          buy emphasizes fairness and predictable power.
        </p>
      </section>

      <section id="pb-rules" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What are the rules for DnD 5e point buy?
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Buy six ability scores between 8 and 15 inclusive.</li>
          <li>Start with 27 points (unless your table changes the budget).</li>
          <li>Spend no more than the available budget.</li>
          <li>Apply racial/species ASIs after purchasing base scores.</li>
        </ul>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Score</th>
                <th className="px-3 py-2 font-semibold">Point cost</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(POINT_BUY_COST_TABLE).map(([score, cost]) => (
                <tr key={score} className="border-t border-border">
                  <td className="px-3 py-2 tabular-nums">{score}</td>
                  <td className="px-3 py-2 tabular-nums">{cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pb-modifiers" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate DnD ability score modifiers?
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>Modifier = ⌊(AbilityScore − 10) / 2⌋</strong>
          </p>
          <p>Use the final score after racial bonuses. Floor applies to negatives too (score 9 → −1).</p>
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Score</th>
                <th className="px-3 py-2 font-semibold">Modifier</th>
              </tr>
            </thead>
            <tbody>
              {[
                [8, -1],
                [9, -1],
                [10, 0],
                [11, 0],
                [12, 1],
                [13, 1],
                [14, 2],
                [15, 2],
                [16, 3],
                [17, 3],
                [18, 4],
                [20, 5],
              ].map(([score, mod]) => (
                <tr key={score} className="border-t border-border">
                  <td className="px-3 py-2 tabular-nums">{score}</td>
                  <td className="px-3 py-2 tabular-nums">
                    {mod > 0 ? `+${mod}` : mod}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/hp-calculator-5e-dungeons-dragons"
              className="text-primary hover:underline"
            >
              HP Calculator 5e
            </Link>
          </li>
          <li>
            <Link
              href="/tools/encounter-calculator-5e"
              className="text-primary hover:underline"
            >
              Encounter Calculator 5e
            </Link>
          </li>
        </ul>
      </section>

      <section id="pb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
