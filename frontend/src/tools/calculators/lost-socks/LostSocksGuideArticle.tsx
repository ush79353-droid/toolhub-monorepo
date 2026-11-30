import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LOST_SOCKS_FAQS } from './content';

export function LostSocksGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Lost Socks Calculator – Estimate Missing Socks &amp; Laundry Costs
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Estimate how laundry habits translate into a lighthearted Sock Loss
        Index, expected missing socks, and optional replacement costs. The
        Omega model is a transparent heuristic — not a scientific prediction.
      </p>

      <h2 id="what" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        What Is a Lost Socks Calculator?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        A browser tool that turns household laundry inputs into estimated loss
        probability, expected socks lost over time, and tips to keep pairs
        together.
      </p>

      <h2 id="how" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How Does the Lost Socks Calculator Work?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        It multiplies a baseline probability by documented factors for
        precautions, wash complexity, attitude, and load size, then combines
        that probability with how many socks you wash each week.
      </p>

      <h2 id="use" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Use the Lost Socks Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Fill Laundry Habits (people, precautions, wash types, frequency,
        attitude, socks washed). Review Socks Lost results. Optionally open
        Money Lost on Socks for replacement costs.
      </p>

      <h2 id="sli" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        What Is the Sock Loss Index?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        The Omega estimated Sock Loss Index equals 100 × the modeled
        per-sock loss probability, scaled from 0 to 100 for easy comparison.
      </p>

      <h2 id="equation" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        The Sock Loss Equation Explained
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        p = clamp(p₀ · Fp · Fw · Fa · Fl, 0, 1). Factors live in a model config
        file so assumptions stay explicit and adjustable.
      </p>

      <h2 id="calc-sli" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Calculate Your Sock Loss Index
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Compute p from your inputs, then SLI = 100p. Example: if p = 0.015, SLI
        = 1.5.
      </p>

      <h2 id="prob" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        What Is the Probability of Losing a Sock?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Chance (%) = 100p per wash for one sock. It is an assumed model rate,
        not an empirically measured household statistic.
      </p>

      <h2 id="how-many" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How Many Socks Do People Lose?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        There is no single proven average. Expected losses scale with socks
        washed and p — your household numbers matter more than folklore.
      </p>

      <h2 id="week" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Estimate Socks Lost per Week
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        ExpectedWeeklyLoss = SocksWashedWeekly × p. Example: 40 socks × 0.01 =
        0.4 socks/week.
      </p>

      <h2 id="month" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Calculate Socks Lost per Month
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        ExpectedMonthlyLoss = ExpectedWeeklyLoss × (52/12) — an approximate
        calendar conversion.
      </p>

      <h2 id="year" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Calculate Socks Lost per Year
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        ExpectedAnnualLoss = ExpectedWeeklyLoss × 52. Fractional results are
        normal for expected values.
      </p>

      <h2 id="factors" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        What Factors Affect Sock Loss?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Precautions, number of wash categories, laundry attitude (heuristic),
        and load size relative to a reference weekly sock count.
      </p>

      <h2 id="household" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Does Household Size Affect Lost Socks?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        More people usually means more socks in laundry, raising expected losses
        even when p is unchanged.
      </p>

      <h2 id="frequency" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Does Laundry Frequency Affect Sock Loss?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Higher wash counts increase annual exposure. Annual washes ≈ weekly × 52
        or monthly × 12.
      </p>

      <h2 id="sorting" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Does Sorting Laundry Reduce Missing Socks?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Consistent sorting and pairing reduce mishandling. Too many wash types
        without system can raise handling complexity in the model.
      </p>

      <h2 id="precautions" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How Do Laundry Precautions Affect Sock Loss?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Stronger precautions (bags, pairing, machine checks) lower Fp. They are
        assumed multipliers, not lab-measured rates.
      </p>

      <h2 id="why" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Why Do Socks Disappear in the Laundry?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Mixing, clinging, and lodging in garments or gaps explain most
        disappearances — not supernatural washer appetites.
      </p>

      <h2 id="where" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Where Do Missing Socks Go?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Inside sleeves, bedding, baskets, under furniture, or mismatched into
        another person&apos;s drawer.
      </p>

      <h2 id="washer" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Can Socks Get Stuck in a Washing Machine?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Yes, near accessible seals or under loads. Inspect safely; never open
        moving or electrical parts.
      </p>

      <h2 id="dryer" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Can Socks Get Lost in a Dryer?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        They can cling to large items or settle in lint areas. Follow the
        appliance manual for safe cleaning.
      </p>

      <h2 id="find" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Find Missing Socks
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Retrace the last cycle: basket → washer → dryer → insides of large
        garments from that load.
      </p>

      <h2 id="prevent" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Prevent Socks From Disappearing
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Mesh bags, count in/out, pair during sorting, and check machines after
        each load.
      </p>

      <h2 id="reduce" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Reduce Your Sock Loss Index
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Raise precautions, simplify wash categories, and keep sock volume
        organized — the index falls when Fp, Fw, and Fl improve.
      </p>

      <h2 id="mesh" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Using Mesh Laundry Bags for Socks
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Bags keep small items together through wash and dry — a low-effort
        precaution for busy households.
      </p>

      <h2 id="sort-eff" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Sort Socks More Efficiently
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Use labeled baskets, sort by person or color, and avoid scattering socks
        across many temporary piles.
      </p>

      <h2 id="pairs" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Keep Matching Socks Together
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Clip or bag pairs before washing; match again before drawers so orphans
        do not wander.
      </p>

      <h2 id="family" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Organize Socks for a Large Family
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Give each person a bag or bin, keep a shared unmatched tray, and batch
        replacements by size.
      </p>

      <h2 id="cost" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        The Cost of Replacing Lost Socks
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        CostPerSock = PairPrice / SocksPerPair. Expected spend scales with
        expected losses and whether you replace pairs or individuals.
      </p>

      <h2 id="annual-cost" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How to Calculate Annual Sock Replacement Costs
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        AnnualCost ≈ ExpectedAnnualLoss × CostPerSock (pair strategy may
        multiply further). Currency is denomination-only here — no live FX.
      </p>

      <h2 id="money" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        How Much Money Do Lost Socks Cost?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Enable the money section with your pair price to see weekly, monthly,
        and annual estimates in your chosen currency symbol.
      </p>

      <h2 id="org-tips" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Practical Laundry Organization Tips
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Stage dirty laundry in clear zones, empty pockets first, and finish
        matching before putting clothes away.
      </p>

      <h2 id="mistakes" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Common Laundry Mistakes That Cause Missing Socks
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Leaving socks loose among towels, skipping post-load checks, and
        dumping mixed baskets without counting.
      </p>

      <h2 id="accurate" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Is the Sock Loss Index Scientifically Accurate?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        No. It is an Omega educational heuristic with configurable assumptions,
        not peer-reviewed laundry science.
      </p>

      <h2 id="assumptions" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Understanding the Calculator&apos;s Assumptions
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Baseline p₀, precaution/attitude multipliers, wash-complexity growth,
        and load-size scaling are documented in the model config. Attitude is
        subjective by design.
      </p>

      <h2 id="limits" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Limitations of Sock Loss Predictions
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Real losses are not guaranteed independent; appliances and fabrics
        differ; expected values are not counts of physical socks you will find
        missing next Tuesday.
      </p>

      <h2 id="related" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        Related Calculators
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Explore other Omega tools such as{' '}
        <Link href="/tools/fuel-cost-calculator">Fuel Cost Calculator</Link> or
        browse the Everyday Life category for more household helpers. Related
        cards on this page load from the live catalog.
      </p>

      <h2
        id="lost-socks-faq"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Frequently Asked Questions
      </h2>
      <div className="not-prose mt-4">
        <FAQAccordion faqs={[...LOST_SOCKS_FAQS]} />
      </div>
    </article>
  );
}
