import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TIE_CATEGORY_CHART, TIE_LENGTH_CHART } from './chart-data';
import { TIE_LENGTH_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function TieLengthGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Tie Length Calculator – Find Your Ideal Necktie Length
      </h2>
      <p className={p}>
        Estimate a retail necktie length band from height, collar/neck size, and
        knot style. Optional collar-to-waistband measurements refine the model.
        Results are approximate — always fit-check at the belt buckle after
        tying.
      </p>

      <h2 id="what" className={h2}>
        What Is a Tie Length Calculator?
      </h2>
      <p className={p}>
        A guidance tool that maps body measurements and knot choice to common
        retail length categories (shorter, standard, extra-long, and longer).
      </p>

      <h2 id="why" className={h2}>
        Why Necktie Length Matters
      </h2>
      <p className={p}>
        A tip that sits far above or below the buckle distracts from an otherwise
        sharp outfit. Length, knot, and starting blade position all matter.
      </p>

      <h2 id="same" className={h2}>
        Are All Ties the Same Length?
      </h2>
      <p className={p}>
        No. Manufacturers sell multiple length bands. Exact centimeters differ by
        brand — treat chart numbers as approximate.
      </p>

      <h2 id="standard" className={h2}>
        What Is Standard Tie Length?
      </h2>
      <p className={p}>
        In this calculator, “standard” means about 145–150 cm (≈57–59 in). Other
        brands may label 58 in or 59 in as standard.
      </p>

      <h2 id="measure-height" className={h2}>
        How to Measure Your Height
      </h2>
      <p className={p}>
        Stand straight without shoes against a wall. Height alone is only a
        coarse filter — torso length can differ at the same height.
      </p>

      <h2 id="measure-collar" className={h2}>
        How to Measure Collar Size
      </h2>
      <p className={p}>
        Use your shirt collar label as a rough category, or measure neck
        circumference for a custom value. Category ranges here are guidelines,
        not universal standards.
      </p>

      <h2 id="measure-neck" className={h2}>
        How to Measure Neck Circumference
      </h2>
      <p className={p}>
        Soft tape at the collar line. A comfortable shirt often includes a little
        ease beyond skin-tight circumference.
      </p>

      <h2 id="how-use" className={h2}>
        How to Use the Tie Length Calculator
      </h2>
      <p className={p}>
        Enter height, pick collar and knot, optionally open advanced
        measurements, then read the recommended retail band and fit notes.
      </p>

      <h2 id="fih" className={h2}>
        Four-in-Hand Knot Explained
      </h2>
      <p className={p}>
        A slim, asymmetric everyday knot that generally uses less fabric than
        Windsor styles — often friendly to standard-length ties.
      </p>

      <h2 id="half" className={h2}>
        Half-Windsor Knot Explained
      </h2>
      <p className={p}>
        A medium, more triangular knot for many formal and business settings.
        Fabric use sits between Four-in-Hand and Full-Windsor in this model.
      </p>

      <h2 id="full" className={h2}>
        Full-Windsor Knot Explained
      </h2>
      <p className={p}>
        A larger, structured knot that typically consumes more fabric. Tall
        wearers or thick fabrics may prefer an extra-long tie.
      </p>

      <h2 id="knot-affect" className={h2}>
        How Knot Type Affects Tie Length
      </h2>
      <p className={p}>
        More wraps in the knot leave less length for the front blade. Omega’s
        knot allowances are relative heuristics for comparison — not fixed
        laboratory constants.
      </p>

      <h2 id="how-long" className={h2}>
        How Long Should a Tie Be?
      </h2>
      <p className={p}>
        Long enough that, after your preferred knot, the tip meets the buckle.
        Prefer a range over a single “magic” number.
      </p>

      <h2 id="tip" className={h2}>
        Where Should the Tie Tip End?
      </h2>
      <p className={p}>
        Classic guidance: top or middle of the belt buckle. This tool also
        offers bottom-of-buckle and a custom offset.
      </p>

      <h2 id="xl" className={h2}>
        Standard vs. Extra-Long Ties
      </h2>
      <p className={p}>
        Extra-long bands (about 155–160 cm here) help taller torsos and
        fabric-heavy knots. If a standard tip sits high even with a slim knot,
        try the next longer category.
      </p>

      <h2 id="tall" className={h2}>
        How to Choose a Tie for Tall Men
      </h2>
      <p className={p}>
        Start toward extra-long, especially above ~185–195 cm, then verify with
        collar-to-waistband and a real knot practice.
      </p>

      <h2 id="short" className={h2}>
        How to Choose a Tie for Shorter Men
      </h2>
      <p className={p}>
        Shorter or standard bands often work. Avoid oversized knots that eat
        length you do not have — or that leave a stubby tip above the belt.
      </p>

      <h2 id="neck-large" className={h2}>
        How to Choose a Tie for a Larger Neck
      </h2>
      <p className={p}>
        Larger necks use more length around the collar. Enter a custom
        circumference so the model can apply its small collar bias.
      </p>

      <h2 id="torso" className={h2}>
        How to Measure Torso Length
      </h2>
      <p className={p}>
        Measure from the collar button down the shirt front to the top of the
        belt/waistband. Advanced mode uses L ≈ 2·torso + neck + knot + tip as a
        documented heuristic budget.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Necktie Length Mistakes
      </h2>
      <p className={p}>
        Trusting height alone, ignoring knot size, skipping a buckle fit-check,
        and treating brand “58 in” labels as identical across makers.
      </p>

      <h2 id="fix-long" className={h2}>
        How to Fix a Tie That Is Too Long
      </h2>
      <p className={p}>
        Start with less wide blade in front, try a larger knot, or buy a shorter
        retail length if you still hang below the belt.
      </p>

      <h2 id="fix-short" className={h2}>
        How to Fix a Tie That Is Too Short
      </h2>
      <p className={p}>
        Start with more wide blade forward, use a slimmer knot, or move to an
        extra-long tie.
      </p>

      <h2 id="business" className={h2}>
        Tie Length for Business Attire
      </h2>
      <p className={p}>
        Aim for a clean tip-at-buckle finish with Four-in-Hand or Half-Windsor
        unless your workplace expects a fuller Windsor.
      </p>

      <h2 id="formal" className={h2}>
        Tie Length for Formal Events
      </h2>
      <p className={p}>
        Formal looks often use fuller knots — plan a little more length so the
        tip still meets the buckle after tying.
      </p>

      <h2 id="chart" className={h2}>
        Necktie Length Size Chart
      </h2>
      <p className={p}>
        Height bands below feed the same category ranges as the calculator.
        Preference and torso still override height alone.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 pr-3">Height</th>
              <th className="py-2 pr-3">Starting length</th>
              <th className="py-2">Note</th>
            </tr>
          </thead>
          <tbody>
            {TIE_LENGTH_CHART.map((row) => (
              <tr key={row.heightLabel} className="border-b border-border/60">
                <td className="py-2 pr-3">{row.heightLabel}</td>
                <td className="py-2 pr-3 tabular-nums">
                  {row.lengthLabelCm} ({row.lengthLabelIn})
                </td>
                <td className="py-2 text-muted-foreground">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
        {TIE_CATEGORY_CHART.map((c) => (
          <li key={c.category}>
            {c.label}: {c.cm} · {c.inches}
          </li>
        ))}
      </ul>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm sm:text-base">
        <li>
          <Link href="/tools/belt-size-calculator" className="text-primary">
            Belt Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/jacket-size-calculator" className="text-primary">
            Jacket Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/dress-size-calculator" className="text-primary">
            Dress Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/hat-size-calculator" className="text-primary">
            Hat Size Calculator
          </Link>
        </li>
      </ul>

      <h2 id="tie-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TIE_LENGTH_FAQS]} />
      </div>
    </article>
  );
}
