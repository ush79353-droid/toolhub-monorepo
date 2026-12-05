import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CONVERSION_MATRIX, DND_FAQS } from './content';
import { COIN_ORDER, COIN_SHORT } from './types';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function DndMoneyGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The DnD Money Conversion tool converts, exchanges, and splits the five
          classic Dungeons &amp; Dragons coin denominations—copper, silver,
          electrum, gold, and platinum—using one copper-based exchange table.
        </p>
      </section>

      <section id="dnd-system" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Does the DnD Money System Work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Adventurers trade five coin types. Relative values (copper base):
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>1 CP = 1 copper</li>
          <li>1 SP = 10 CP</li>
          <li>1 EP = 5 SP = 50 CP</li>
          <li>1 GP = 10 SP = 100 CP</li>
          <li>1 PP = 10 GP = 1,000 CP</li>
        </ul>
        <div className={formulaBox}>
          <p>
            Total CP = CP + 10×SP + 50×EP + 100×GP + 1,000×PP
          </p>
          <p>Example: 10 GP = 100 SP = 1,000 CP</p>
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the DnD Money Conversion Tool
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Convert Coins
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select Convert Coins.</li>
          <li>Enter amounts in any denominations.</li>
          <li>Review total copper value and equivalents.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Exchange Coins
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select Exchange Coins.</li>
          <li>Choose source and target denominations.</li>
          <li>Enter the amount and read the converted result.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Split Money Between Players
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select Split Money Between Players.</li>
          <li>Enter the party purse and player count.</li>
          <li>Review exact share, integer share, and remainder.</li>
        </ol>
        <div className={calloutClass}>
          Exact copper shares may be fractional. Integer coin bags use whole
          copper only; leftover copper is shown so value is never silently
          discarded.
        </div>
      </section>

      <section id="conversion-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          DnD Currency Conversion
        </h2>
        <p className="mt-3 text-muted-foreground">
          Each cell shows how many of the column coin equal one of the row coin.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Coin</th>
                {COIN_ORDER.map((c) => (
                  <th key={c} className="px-3 py-2 font-medium">
                    {COIN_SHORT[c]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CONVERSION_MATRIX.map((row) => (
                <tr key={row.from} className="border-t border-border">
                  <td className="px-3 py-2 font-medium text-accent">
                    {row.from}
                  </td>
                  {row.cells.map((cell, i) => (
                    <td
                      key={`${row.from}-${i}`}
                      className="px-3 py-2 tabular-nums text-muted-foreground"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Conversion Examples
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>5 GP → SP: 5 × 10 = 50 SP</li>
          <li>2 PP → GP: 2 × 10 = 20 GP</li>
          <li>3 EP → SP: 3 × 5 = 15 SP</li>
          <li>100 CP → GP: 100 ÷ 100 = 1 GP</li>
        </ul>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related Calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/pence-to-pounds-converter"
              className="text-primary hover:underline"
            >
              Pence to Pounds Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/currency-forward-calculator"
              className="text-primary hover:underline"
            >
              Currency Forward Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="dnd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DND_FAQS]} />
        </div>
      </section>
    </article>
  );
}
