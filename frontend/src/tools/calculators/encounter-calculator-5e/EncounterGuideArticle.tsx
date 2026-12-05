import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  CR_XP_ROWS,
  ENC_FAQS,
  MULTIPLIER_ROWS,
  THRESHOLD_ROWS,
} from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function EncounterGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Encounter Calculator 5e estimates Dungeons &amp; Dragons 5th
          Edition combat difficulty from party levels, monster challenge
          ratings, monster counts, and encounter multipliers. Adjusted XP is an
          estimate for balance—awarded XP stays at the monsters’ listed values.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the Encounter Calculator for 5e
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>Enter party members</strong> — add each PC and select level
            1–20.
          </li>
          <li>
            <strong>Select monsters</strong> — add groups, choose CR, and set
            quantities.
          </li>
          <li>
            <strong>Review difficulty</strong> — compare adjusted XP to Easy /
            Medium / Hard / Deadly thresholds.
          </li>
        </ol>
        <div className={calloutClass}>
          Character level and party size both affect balance: thresholds sum per
          level, and multipliers step up for parties under 3 or down for parties
          of 6+.
        </div>
      </section>

      <section id="how-difficulty-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Does Encounter Difficulty Work in 5e?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Easy, Medium, Hard, and Deadly describe expected resource drain.
          Below Easy means adjusted XP sits under the Easy threshold. Difficulty
          is an estimate—terrain, tactics, and luck can change the fight.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Do I Calculate Encounter Difficulty for 5e DnD Combat?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Sum each PC’s Easy/Medium/Hard/Deadly XP thresholds.</li>
          <li>Sum monster XP × quantity for base encounter XP.</li>
          <li>Apply the monster-count multiplier (with party-size steps).</li>
          <li>Compare adjusted XP to the party thresholds.</li>
        </ol>
        <div className={formulaBox}>
          <p>Adjusted XP = Total Monster XP × Multiplier</p>
          <p>Example: 3 × 200 XP = 600 base; ×2 → 1,200 adjusted XP</p>
        </div>
      </section>

      <section id="party-thresholds" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Step 1 — The Party&apos;s XP Thresholds
        </h2>
        <p className="mt-3 text-muted-foreground">
          Thresholds are per character. Mixed-level parties add each PC’s row
          separately (e.g. levels 3+4+5 → Easy 450, Medium 900, Hard 1,350,
          Deadly 2,000).
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Level</th>
                <th className="px-3 py-2 font-medium">Easy</th>
                <th className="px-3 py-2 font-medium">Medium</th>
                <th className="px-3 py-2 font-medium">Hard</th>
                <th className="px-3 py-2 font-medium">Deadly</th>
              </tr>
            </thead>
            <tbody>
              {THRESHOLD_ROWS.map((row) => (
                <tr key={row.level} className="border-t border-border">
                  <td className="px-3 py-2 font-medium text-accent">
                    {row.level}
                  </td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {row.easy.toLocaleString('en-US')}
                  </td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {row.medium.toLocaleString('en-US')}
                  </td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {row.hard.toLocaleString('en-US')}
                  </td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {row.deadly.toLocaleString('en-US')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="monster-xp-multipliers" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Steps 2–4 — Monster XP, Multipliers &amp; Comparison
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use CR XP for each monster, multiply by quantity, then apply the
          multiplier. Parties under 3 step the multiplier up; parties of 6+ step
          it down (clamped ×1–×4).
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">CR</th>
                <th className="px-3 py-2 font-medium">XP</th>
              </tr>
            </thead>
            <tbody>
              {CR_XP_ROWS.map((row) => (
                <tr key={row.cr} className="border-t border-border">
                  <td className="px-3 py-2 font-medium text-accent">
                    {row.cr}
                  </td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {row.xp.toLocaleString('en-US')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Monsters</th>
                <th className="px-3 py-2 font-medium">Multiplier</th>
              </tr>
            </thead>
            <tbody>
              {MULTIPLIER_ROWS.map((row) => (
                <tr key={row.count} className="border-t border-border">
                  <td className="px-3 py-2 text-accent">{row.count}</td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {row.multiplier}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related Calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/dnd-money-conversion"
              className="text-primary hover:underline"
            >
              DnD Money Conversion
            </Link>
          </li>
        </ul>
      </section>

      <section id="enc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...ENC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
