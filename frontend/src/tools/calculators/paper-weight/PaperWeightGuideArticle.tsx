import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { sheetWeightForGsmA4 } from './calculation';
import { PAPER_WEIGHT_FAQS, REFERENCE_ROWS } from './content';
import { PaperWeightChart } from './PaperWeightChart';
import { BASIS_GRADES } from './types';
import { formatNum } from './units';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-5 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm';
const formula =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50/80 px-4 py-3 font-mono text-sm text-accent';

const A4_GSM_EXAMPLES = [60, 70, 80, 90, 100, 120, 150, 200, 250, 300];

export function PaperWeightGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/density-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Density Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/weight-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Weight Converter
        </Link>
        {' · '}
        <Link
          href="/tools/measurement-converter"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Unit Converter
        </Link>
        {' · '}
        <Link
          href="/tools/hole-volume-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Volume Calculator
        </Link>
      </div>

      <h2 id="pw-chart" className={h2}>
        Paper Weight Chart: What Is the Grammage of Paper?
      </h2>
      <p className={p}>
        Grammage (GSM) is the mass of paper per square meter. The chart compares
        common reference presets from lightweight newsprint to heavy cardstock.
      </p>
      <PaperWeightChart className="mt-4" />

      <h2 id="pw-meaning" className={h2}>
        What Does Paper Weight Mean?
      </h2>
      <p className={p}>
        Paper weight describes the mass of paper. GSM (grams per square meter)
        is the most straightforward system: higher GSM generally means heavier
        paper, lower GSM means lighter. GSM is mass—not thickness. Different
        papers can share GSM and differ in caliper.
      </p>
      <p className={p}>
        Examples include newspapers, office paper, brochures, magazines,
        business cards, greeting cards, and packaging.
      </p>

      <h2 id="pw-basis" className={h2}>
        Basis Weight of Paper
      </h2>
      <p className={p}>
        GSM is mass per square meter. Basis weight is the weight of a defined
        quantity of sheets (usually 500) at a grade’s parent size. Bond, text,
        cover, index, bristol, and newsprint use different parent sizes—so basis
        pounds from different grades are not directly comparable without
        conversion.
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead className="bg-muted/50 text-accent">
            <tr>
              <th className="px-3 py-2 font-semibold">Paper Type</th>
              <th className="px-3 py-2 font-semibold">Parent size</th>
              <th className="px-3 py-2 font-semibold">Default lb</th>
              <th className="px-3 py-2 font-semibold">≈ GSM</th>
            </tr>
          </thead>
          <tbody>
            {BASIS_GRADES.map((g) => (
              <tr key={g.id} className="border-t border-border">
                <td className="px-3 py-2 text-accent">{g.label}</td>
                <td className="px-3 py-2 text-muted-foreground">
                  {g.parentSize}
                </td>
                <td className="px-3 py-2 text-muted-foreground">
                  {g.defaultBasisLb}
                </td>
                <td className="px-3 py-2 text-muted-foreground">
                  {formatNum(g.defaultBasisLb * g.factorToGsm, 1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Factors are documented converter approximations (lb × factor → GSM).
        Confirm with mill data for critical jobs.
      </p>

      <h2 id="pw-table" className={h2}>
        Paper weight reference table
      </h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <thead className="bg-muted/50 text-accent">
            <tr>
              <th className="px-3 py-2 font-semibold">Paper Type</th>
              <th className="px-3 py-2 font-semibold">GSM</th>
              <th className="px-3 py-2 font-semibold">Common Use</th>
              <th className="px-3 py-2 font-semibold">Classification</th>
            </tr>
          </thead>
          <tbody>
            {REFERENCE_ROWS.map((row, i) => (
              <tr
                key={row.type}
                className={`border-t border-border ${
                  i % 2 === 1 ? 'bg-muted/20' : ''
                }`}
              >
                <td className="px-3 py-2 text-accent">{row.type}</td>
                <td className="px-3 py-2 text-muted-foreground">{row.gsm}</td>
                <td className="px-3 py-2 text-muted-foreground">{row.uses}</td>
                <td className="px-3 py-2 text-muted-foreground">
                  {row.classification}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="pw-how" className={h2}>
        How Do You Calculate Paper Weight?
      </h2>
      <div className={formula}>
        Paper Weight = GSM × Paper Area
        <br />
        Total Paper Weight = GSM × Paper Area × Number of Sheets
      </div>
      <ul className={ul}>
        <li>GSM — grams per square meter</li>
        <li>Paper Area — sheet area in m²</li>
        <li>Quantity — number of sheets</li>
      </ul>

      <h2 id="pw-using" className={h2}>
        Using Our Paper Weight Calculator
      </h2>
      <ol className={`${ul} list-decimal`}>
        <li>Select the paper weight measurement method.</li>
        <li>Choose a paper category or enter a custom GSM.</li>
        <li>Select a standard paper size (or Custom).</li>
        <li>Enter width and height when using custom dimensions.</li>
        <li>Enter the number of sheets (or use a preset).</li>
        <li>Select the output weight unit.</li>
        <li>Click Calculate and review sheet and total weight.</li>
      </ol>

      <h2 id="pw-sample" className={h2}>
        Sample Calculation of the Weight of Paper
      </h2>
      <p className={p}>
        A4 · 80 GSM · 500 sheets
      </p>
      <h3 className={h3}>Steps</h3>
      <ol className={`${ul} list-decimal`}>
        <li>Convert: 210 mm = 0.210 m, 297 mm = 0.297 m.</li>
        <li>Area = 0.210 × 0.297 = 0.06237 m².</li>
        <li>One sheet = 80 × 0.06237 = 4.9896 g.</li>
        <li>Total = 4.9896 × 500 = 2494.8 g = 2.4948 kg.</li>
      </ol>

      <h2 id="pw-sheet" className={h2}>
        How Much Does a Sheet of Paper Weigh?
      </h2>
      <p className={p}>
        Sheet weight depends on GSM, dimensions, and manufacturing. Approximate
        A4 weights below are computed from GSM × (0.210 × 0.297).
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[20rem] text-left text-sm">
          <thead className="bg-muted/50 text-accent">
            <tr>
              <th className="px-3 py-2 font-semibold">Paper</th>
              <th className="px-3 py-2 font-semibold">
                Approximate Weight Per A4 Sheet
              </th>
            </tr>
          </thead>
          <tbody>
            {A4_GSM_EXAMPLES.map((gsm) => (
              <tr key={gsm} className="border-t border-border">
                <td className="px-3 py-2 text-accent">{gsm} GSM</td>
                <td className="px-3 py-2 text-muted-foreground">
                  {formatNum(sheetWeightForGsmA4(gsm), 2)} g
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="pw-related" className={h2}>
        Related calculators
      </h2>
      <ul className={ul}>
        <li>
          <Link
            href="/tools/density-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Density Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/weight-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Weight Converter
          </Link>
        </li>
        <li>
          <Link
            href="/tools/measurement-converter"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Unit Converter
          </Link>
        </li>
        <li>
          <Link
            href="/tools/hole-volume-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Volume Calculator
          </Link>
        </li>
      </ul>

      <h2 id="pw-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...PAPER_WEIGHT_FAQS]} />
      </div>
    </article>
  );
}
