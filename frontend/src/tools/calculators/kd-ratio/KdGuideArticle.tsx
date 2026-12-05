import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateKDARatio, calculateKDRatio } from './calculation';
import { KD_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const exKd = calculateKDRatio(10, 5);
const exKda = calculateKDARatio(5, 6, 7);

export function KdGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The KD Calculator turns kills, deaths, and assists into Kill/Death and
          Kill/Death/Assist ratios so you can review combat performance across
          matches or seasons.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/drop-chance-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Drop Chance Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/poker-odds-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Poker Odds Calculator
          </Link>
          .
        </div>
      </section>

      <section id="kd-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the KD calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter total kills.</li>
          <li>Enter total deaths.</li>
          <li>Enter total assists.</li>
          <li>Review KD (kills only) and KDA (kills + assists).</li>
          <li>Optionally set a target KD for additional kills needed.</li>
        </ol>
      </section>

      <section id="kd-how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate your KD ratio?
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">KD = Kills ÷ Deaths</p>
          <p className="font-medium">KDA = (Kills + Assists) ÷ Deaths</p>
          <p>
            Example: 10 kills / 5 deaths → KD = {exKd.display}. With 5 kills, 7
            assists, 6 deaths → KDA = {exKda.display}.
          </p>
        </div>
      </section>

      <section id="kd-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is a KD ratio?</h2>
        <p className="mt-3 text-muted-foreground">
          KD compares eliminations to deaths. Higher usually means more kills
          per death, but it ignores objectives, support, and teamwork. A “good”
          KD depends on the game and mode.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Below 1.00 — more deaths than kills.</li>
          <li>1.00 — equal kills and deaths.</li>
          <li>Above 1.00 — more kills than deaths.</li>
        </ul>
      </section>

      <section id="kd-diff" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What&apos;s the difference between the KDA ratio and the KD ratio?
        </h2>
        <div className={tableWrap}>
          <table className="w-full min-w-[18rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Metric</th>
                <th className={th}>Formula</th>
                <th className={th}>Includes assists?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>KD</td>
                <td className={td}>Kills ÷ Deaths</td>
                <td className={td}>No</td>
              </tr>
              <tr>
                <td className={td}>KDA</td>
                <td className={td}>(Kills + Assists) ÷ Deaths</td>
                <td className={td}>Yes</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: 5 / 6 / 7 → KD ≈ 0.83, KDA = 2.00. Always check your game’s
          official scoring rules.
        </p>
      </section>

      <section id="kd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...KD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
