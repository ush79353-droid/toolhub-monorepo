import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HARRY_POTTER_CURRENCY_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function HarryPotterCurrencyGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is the Harry Potter Currency Calculator?
      </h2>
      <p className={p}>
        A free Omega Calculators tool that converts fictional British wizarding
        money among Galleons, Sickles, and Knuts. Enter mixed coin counts or a
        single denomination, see exact Knuts totals, and read a normalized
        purse breakdown. This is an independent fan-oriented converter—not an
        official franchise product and not a real-world foreign-exchange tool.
      </p>

      <h2 id="how-works" className={h2}>
        How Does Wizarding Currency Work?
      </h2>
      <p className={p}>
        The books describe three nested coin types with awkward but exact
        ratios: gold Galleons, silver Sickles, and bronze Knuts. Merchants and
        banks in the stories quote prices in those coins. Mathematically, every
        amount can be reduced to a single nonnegative integer count of Knuts,
        then regrouped into standard change.
      </p>

      <h2 id="coins" className={h2}>
        What Are Galleons, Sickles, and Knuts?
      </h2>
      <ul className={ul}>
        <li>
          <strong className="text-accent">Galleon</strong> — highest-value
          coin; 1 Galleon = 17 Sickles = 493 Knuts.
        </li>
        <li>
          <strong className="text-accent">Sickle</strong> — middle coin; 1
          Sickle = 29 Knuts = 1/17 Galleon.
        </li>
        <li>
          <strong className="text-accent">Knut</strong> — smallest coin and the
          exact base unit used inside this calculator.
        </li>
      </ul>

      <h2 id="sickles-per-galleon" className={h2}>
        How Many Sickles Are in a Galleon?
      </h2>
      <p className={p}>
        Exactly 17. Ten Galleons are therefore 170 Sickles before any further
        Knut remainder appears.
      </p>

      <h2 id="knuts-per-sickle" className={h2}>
        How Many Knuts Are in a Sickle?
      </h2>
      <p className={p}>
        Exactly 29. Three Sickles equal 87 Knuts; twenty-nine Knuts normalize to
        one Sickle with nothing left over.
      </p>

      <h2 id="knuts-per-galleon" className={h2}>
        How Many Knuts Are in a Galleon?
      </h2>
      <p className={p}>
        Exactly 493, because 17 × 29 = 493. Two Galleons are 986 Knuts; 493
        Knuts normalize back to one Galleon.
      </p>

      <h2 id="g-to-s" className={h2}>
        How to Convert Galleons to Sickles
      </h2>
      <p className={p}>
        Multiply Galleons by 17 for a whole-Sickle total. Example: 4 Galleons ×
        17 = 68 Sickles. In one-denomination mode, choose Galleons, enter 4, and
        read the normalized result (4 Galleons, 0 Sickles, 0 Knuts) plus the
        exact Sickle rational 68/1.
      </p>

      <h2 id="s-to-k" className={h2}>
        How to Convert Sickles to Knuts
      </h2>
      <p className={p}>
        Multiply Sickles by 29. Example: 5 Sickles × 29 = 145 Knuts. If you also
        hold Knuts or Galleons, use mixed mode so all three feed the same total.
      </p>

      <h2 id="k-to-g" className={h2}>
        How to Convert Knuts to Galleons
      </h2>
      <p className={p}>
        Divide Knuts by 493 for an exact rational Galleon amount, or normalize:
        Galleons = floor(Knuts / 493), then convert the remainder into Sickles
        and Knuts. Example: 986 Knuts → 2 Galleons exactly.
      </p>

      <h2 id="mixed" className={h2}>
        How to Convert Mixed Wizarding Money
      </h2>
      <p className={p}>
        Total Knuts = (Galleons × 493) + (Sickles × 29) + Knuts. Then normalize.
        Example: 2 Galleons, 5 Sickles, and 10 Knuts → 986 + 145 + 10 = 1,141
        Knuts, which already sits as 2 Galleons, 5 Sickles, and 10 Knuts.
        Another: 0 Galleons, 35 Sickles, 60 Knuts → 1,075 Knuts → 2 Galleons, 3
        Sickles, 2 Knuts.
      </p>

      <h2 id="table" className={h2}>
        Wizarding Currency Conversion Table
      </h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[18rem] text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium" scope="col">
                Currency
              </th>
              <th className="px-3 py-2 font-medium" scope="col">
                Sickles
              </th>
              <th className="px-3 py-2 font-medium" scope="col">
                Knuts
              </th>
              <th className="px-3 py-2 font-medium" scope="col">
                Galleons
              </th>
            </tr>
          </thead>
          <tbody className="text-muted-foreground">
            <tr className="border-t border-border">
              <th className="px-3 py-2 font-medium text-accent" scope="row">
                1 Galleon
              </th>
              <td className="px-3 py-2">17</td>
              <td className="px-3 py-2">493</td>
              <td className="px-3 py-2">1</td>
            </tr>
            <tr className="border-t border-border">
              <th className="px-3 py-2 font-medium text-accent" scope="row">
                1 Sickle
              </th>
              <td className="px-3 py-2">1</td>
              <td className="px-3 py-2">29</td>
              <td className="px-3 py-2">1/17</td>
            </tr>
            <tr className="border-t border-border">
              <th className="px-3 py-2 font-medium text-accent" scope="row">
                1 Knut
              </th>
              <td className="px-3 py-2">1/29</td>
              <td className="px-3 py-2">1</td>
              <td className="px-3 py-2">1/493</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={p}>
        Fractions such as 1/17 are exact. Decimal approximations (for example ≈
        0.058824 Galleons per Sickle) are display-only and are never treated as
        the engine’s source of truth.
      </p>

      <h2 id="how-to" className={h2}>
        How to Use the Harry Potter Currency Calculator
      </h2>
      <ul className={ul}>
        <li>
          Choose Mixed coins to enter Galleons, Sickles, and Knuts together.
        </li>
        <li>
          Or choose One denomination to convert a single coin count into the
          full breakdown.
        </li>
        <li>
          Read total Knuts, exact rational Sickle/Galleon totals, and the
          normalized purse.
        </li>
        <li>Use Reset for demo values, Clear all to blank the form, and Copy
          or Share for a text summary.</li>
      </ul>

      <h2 id="examples" className={h2}>
        Wizarding Currency Examples
      </h2>
      <ul className={ul}>
        <li>1 Galleon → 17 Sickles → 493 Knuts.</li>
        <li>2 Galleons + 5 Sickles + 10 Knuts → 1,141 Knuts.</li>
        <li>35 Sickles + 60 Knuts → 2 Galleons, 3 Sickles, 2 Knuts.</li>
        <li>18 Sickles → 1 Galleon and 1 Sickle after normalization.</li>
      </ul>

      <h2 id="gringotts" className={h2}>
        The Role of Gringotts Wizarding Bank
      </h2>
      <p className={p}>
        In the novels, Gringotts holds vaults and exchanges wizarding money. We
        mention it only as story context. Omega Calculators does not simulate
        bank fees, vault security, or real banking products, and this page is
        not affiliated with the Harry Potter franchise or its rights holders.
      </p>

      <h2 id="trivia" className={h2}>
        Interesting Wizarding Currency Trivia
      </h2>
      <ul className={ul}>
        <li>
          The 17 and 29 factors make mental arithmetic delightfully inconvenient—
          which is why a calculator helps.
        </li>
        <li>
          Using Knuts as a base unit mirrors how accountants pick the smallest
          whole unit to avoid floating-point drift.
        </li>
        <li>
          Fan debates about “Galleons to pounds” are interesting lore talk, but
          there is no single official real-world FX rate for this tool to apply.
        </li>
      </ul>

      <h2 id="hp-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...HARRY_POTTER_CURRENCY_FAQS]} />
      </div>
    </article>
  );
}
