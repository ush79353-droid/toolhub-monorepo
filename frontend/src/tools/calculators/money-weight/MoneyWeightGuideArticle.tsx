import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MONEY_WEIGHT_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function MoneyWeightGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Money Weight Calculator?
      </h2>
      <p className={p}>
        A money weight calculator estimates how heavy a stack of US coins and
        banknotes is from denomination counts or a cash amount. It can also
        reverse-estimate face value from mass when you assume a single
        denomination—always as an estimate, never as proof of authenticity.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Does Money Weigh?
      </h2>
      <p className={p}>
        Coins follow published Mint masses; modern notes are often modeled at
        about one gram each. The same dollar amount can weigh very differently
        depending on whether you use pennies or $100 bills.
      </p>

      <h2 id="dollar-bill" className={h2}>
        How Much Does a Dollar Bill Weigh?
      </h2>
      <p className={p}>
        Roughly 1 gram for a modern Federal Reserve note. Condition and moisture
        change the true mass, so treat bill weight as approximate.
      </p>

      <h2 id="hundred-bill" className={h2}>
        How Much Does a $100 Bill Weigh?
      </h2>
      <p className={p}>
        About the same as a $1 note under the 1 g model—face value changes the
        dollars, not the paper mass assumption.
      </p>

      <h2 id="thousand" className={h2}>
        How Much Does $1,000 Weigh?
      </h2>
      <p className={p}>
        In $20 bills: 50 notes ≈ 50 g. In $100 bills: 10 notes ≈ 10 g. In $1
        bills: 1,000 notes ≈ 1 kg.
      </p>

      <h2 id="ten-thousand" className={h2}>
        How Much Does $10,000 Weigh?
      </h2>
      <p className={p}>
        One hundred $100 bills ≈ 100 g; ten thousand $1 bills ≈ 10 kg.
      </p>

      <h2 id="million" className={h2}>
        How Much Does $1 Million Weigh?
      </h2>
      <p className={p}>
        Ten thousand $100 bills ≈ 10 kg (about 22.05 lb) at ~1 g per note.
      </p>

      <h2 id="billion" className={h2}>
        How Much Does $1 Billion Weigh?
      </h2>
      <p className={p}>
        Ten million $100 bills ≈ 10,000 kg (10 metric tonnes) under the same
        banknote assumption.
      </p>

      <h2 id="penny" className={h2}>
        How Much Does a Penny Weigh?
      </h2>
      <p className={p}>
        Modern zinc-core cents: 2.500 g. Older copper alloy cents: 3.110 g. This
        calculator lets you choose which type you mean.
      </p>

      <h2 id="nickel" className={h2}>
        How Much Does a Nickel Weigh?
      </h2>
      <p className={p}>5.000 grams (US Mint circulating specification).</p>

      <h2 id="dime" className={h2}>
        How Much Does a Dime Weigh?
      </h2>
      <p className={p}>2.268 grams.</p>

      <h2 id="quarter" className={h2}>
        How Much Does a Quarter Weigh?
      </h2>
      <p className={p}>5.670 grams. One hundred quarters weigh 567 g.</p>

      <h2 id="half" className={h2}>
        How Much Does a Half Dollar Weigh?
      </h2>
      <p className={p}>11.340 grams.</p>

      <h2 id="dollar-coin" className={h2}>
        How Much Does a Dollar Coin Weigh?
      </h2>
      <p className={p}>
        Modern circulating dollar coins are specified at 8.100 grams (distinct
        from historical silver dollars).
      </p>

      <h2 id="coin-calc" className={h2}>
        How to Calculate Coin Weight
      </h2>
      <p className={p}>
        <code>Weight = Σ (quantity × mass per coin)</code>. Example: 100 zinc
        pennies × 2.5 g = 250 g.
      </p>

      <h2 id="bill-calc" className={h2}>
        How to Calculate Banknote Weight
      </h2>
      <p className={p}>
        <code>Weight ≈ number of notes × 1 g</code>. Label the result as
        estimated.
      </p>

      <h2 id="mixed" className={h2}>
        How to Calculate Mixed Currency Weight
      </h2>
      <p className={p}>
        Enter each denomination quantity. Sum coin and banknote weights
        separately, then add for the total. Values use integer cents for exact
        dollars-and-cents totals.
      </p>

      <h2 id="kg-bills" className={h2}>
        How Many Bills Make One Kilogram?
      </h2>
      <p className={p}>
        About 1,000 modern notes if each is ~1 g. That is $1,000 in $1 bills or
        $100,000 in $100 bills.
      </p>

      <h2 id="lb-hundreds" className={h2}>
        How Many $100 Bills Make One Pound?
      </h2>
      <p className={p}>
        A pound is 453.59237 g ≈ 454 notes at 1 g each (~$45,400 face).
      </p>

      <h2 id="value-from-wt" className={h2}>
        How to Calculate Money Value from Weight
      </h2>
      <p className={p}>
        Divide total grams by mass per piece, round to whole pieces, then
        multiply by face value. Show the weight discrepancy—this remains an
        estimate.
      </p>

      <h2 id="denoms-affect" className={h2}>
        How Currency Denominations Affect Weight
      </h2>
      <p className={p}>
        Higher face-value notes pack more dollars into the same paper mass.
        Coins mix face value with very different unit masses (dimes are light;
        half dollars are heavy).
      </p>

      <h2 id="coin-vs-bill" className={h2}>
        Coin Weight vs. Banknote Weight
      </h2>
      <p className={p}>
        Coins are denser metal with official specs. Notes are light paper/polymer
        composites modeled approximately here. A dollar in quarters outweighs a
        dollar bill by a large margin.
      </p>

      <h2 id="historical" className={h2}>
        Why Historical Coin Weights Differ
      </h2>
      <p className={p}>
        Composition and diameter changed over time (silver issues, wartime
        alloys, copper vs zinc cents). Specs in this tool target designated
        modern circulating types unless you select older copper cents.
      </p>

      <h2 id="penny-types" className={h2}>
        Modern vs. Older US Pennies
      </h2>
      <p className={p}>
        Zinc cents (2.500 g) and copper alloy cents (3.110 g) must not be mixed
        under one average unless you know the split. Choose the type that matches
        your coins.
      </p>

      <h2 id="condition" className={h2}>
        How Banknote Condition Affects Weight
      </h2>
      <p className={p}>
        Soil, tape, moisture, and wear move notes away from the ~1 g model. Use
        the estimate for planning, not for inventory audits.
      </p>

      <h2 id="formulas" className={h2}>
        Money Weight Conversion Formulas
      </h2>
      <p className={p}>
        Internal mass is grams. 1 kg = 1,000 g; 1 lb = 453.59237 g; 1 oz =
        28.349523125 g; 1 t = 1,000,000 g.
      </p>

      <h2 id="examples" className={h2}>
        Money Weight Calculation Examples
      </h2>
      <p className={p}>
        100 zinc pennies → 250 g. 100 nickels → 500 g. 100 quarters → 567 g.
        Mixed 100/50/40/20 pennies/nickels/dimes/quarters → $12.50 and 704.12 g.
        $1,000 in $20s → 50 notes ≈ 50 g. $1M in $100s → 10,000 notes ≈ 10 kg.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Money Weight Calculator
      </h2>
      <p className={p}>
        Pick denomination quantities, amount→weight, or weight→value. Optionally
        compare how the same cash amount weighs across bill denominations. Copy
        or share the summary when ready.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Money Weight Calculation Mistakes
      </h2>
      <p className={p}>
        Mixing copper and zinc pennies, treating banknote grams as exact,
        silently rounding amounts that are not divisible by a denomination, or
        using weight to “verify” cash.
      </p>

      <h2 id="limits" className={h2}>
        Important Limitations of Weight-Based Estimates
      </h2>
      <p className={p}>
        These figures do not authenticate currency, detect counterfeits, or
        replace counting machines. Specialty and commemorative issues may differ
        from circulating specs.
      </p>

      <h2 id="mw-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...MONEY_WEIGHT_FAQS]} />
      </div>
    </article>
  );
}
