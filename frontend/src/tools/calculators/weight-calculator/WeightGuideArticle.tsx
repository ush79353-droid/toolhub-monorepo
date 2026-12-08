import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { COMMON_WEIGHT_ROWS, WEIGHT_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-5 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

export function WeightGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="wt-common" className={h2}>
        Common Weight
      </h2>
      <p className={p}>
        Reference masses for familiar astronomical and particle-physics
        objects (values as commonly listed in converter references).
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[28rem] border-collapse text-sm">
          <thead>
            <tr className="bg-sky-700 text-left text-white">
              <th className="px-3 py-2 font-semibold">Object</th>
              <th className="px-3 py-2 font-semibold">Weight</th>
            </tr>
          </thead>
          <tbody>
            {COMMON_WEIGHT_ROWS.map((row, i) => (
              <tr
                key={row.object}
                className={i % 2 === 0 ? 'bg-white' : 'bg-muted/40'}
              >
                <td className="border-t border-border px-3 py-2 font-medium text-accent">
                  {row.object}
                </td>
                <td className="border-t border-border px-3 py-2 font-mono text-xs text-muted-foreground sm:text-sm">
                  {row.weight}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="wt-why" className={h2}>
        Why We Have Different Ways to Measure Weight?
      </h2>

      <h3 className={h3}>Historical weight measurement</h3>
      <p className={p}>
        Early Babylonian and Egyptian records show weight measured with
        container capacities (gourds, clay vessels) and plant seeds as
        references, alongside early balance scales.
      </p>

      <h3 className={h3}>Ancient weight systems</h3>
      <p className={p}>
        The talent became a basic large unit. Babylonian practice used a
        sexagesimal (base-60) division into smaller parts, sometimes linked to
        the water that filled an amphora.
      </p>

      <h3 className={h3}>Greek and Roman measurements</h3>
      <p className={p}>
        Greek systems drew on earlier Near Eastern practice. The Roman{' '}
        <em>uncia</em> (twelfth) is the root of the English word ounce and
        shaped later European weight units.
      </p>

      <h3 className={h3}>Arab weight measurements</h3>
      <p className={p}>
        Traditional systems used the dirhem and grain-of-barley relations;
        ounce-sized units remained common in trade.
      </p>

      <h3 className={h3}>British Imperial system</h3>
      <p className={p}>
        British Imperial Weights and Measures standardized stone, hundredweight,
        and ton. US customary mass units share many of the same pound-based
        definitions while keeping distinct ton and cwt sizes.
      </p>

      <h3 className={h3}>Development of the metric system</h3>
      <p className={p}>
        Metric mass centered on the gram and kilogram with decimal powers of
        ten—easier scaling than mixed imperial ladders.
      </p>

      <h3 className={h3}>Modern metric system</h3>
      <p className={p}>
        The kilogram is the SI base unit of mass. Prefixes (µg, mg, g, kg, t)
        organize everyday and scientific amounts around powers of ten.
      </p>

      <h3 className={h3}>Here are some typical metric conversions</h3>
      <p className={p}>
        Some items below are mass; others are general metric comparisons for
        volume, length, or area (marked accordingly).
      </p>
      <ul className={ul}>
        <li>
          <strong className="text-accent">Volume:</strong> One milliliter is the
          same volume as one cubic centimeter.
        </li>
        <li>
          <strong className="text-accent">Mass:</strong> The mass of one
          milliliter of water is approximately one gram.
        </li>
        <li>
          <strong className="text-accent">Mass:</strong> The mass of one liter of
          water is approximately one kilogram.
        </li>
        <li>
          <strong className="text-accent">Mass:</strong> There are 1,000 liters in
          a cubic meter, so the mass of one cubic meter of water is
          approximately 1,000 kilograms or one metric ton.
        </li>
        <li>
          <strong className="text-accent">Mass:</strong> A US nickel weighs
          approximately 5 grams, and a penny weighs approximately 2.5 grams.
        </li>
        <li>
          <strong className="text-accent">Length:</strong> Doorknob heights are
          often approximately one meter above the floor (no precise standard).
        </li>
        <li>
          <strong className="text-accent">Length:</strong> A CD or DVD is
          approximately 12 centimeters in diameter.
        </li>
        <li>
          <strong className="text-accent">Area:</strong> One hectare is 10,000
          square meters.
        </li>
      </ul>

      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/weight-converter"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Weight Converter
        </Link>
        {' · '}
        <Link
          href="/tools/mass-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Mass Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/density-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Density Calculator
        </Link>
      </div>

      <h2 id="wt-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...WEIGHT_FAQS]} />
      </div>
    </article>
  );
}
