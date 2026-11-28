import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MEN_SOCK_CHART, WOMEN_SOCK_CHART } from './chart-data';
import { formatShoeSize } from './calculation';
import { SOCK_SIZE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function SockSizeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Sock Size Calculator – Find Your Correct Sock Size
      </h2>
      <p className={p}>
        Estimate men’s, women’s, and children’s sock sizes from US/UK/EU shoe
        size or foot length using Omega’s approximate retail range charts.
      </p>

      <h2 id="what" className={h2}>
        What Is a Sock Size Calculator?
      </h2>
      <p className={p}>
        A tool that maps shoe size or foot length onto common sock labels such as
        8–10 or 10–13, plus letter sizes when provided.
      </p>

      <h2 id="what-sizes" className={h2}>
        What Are Sock Sizes?
      </h2>
      <p className={p}>
        Printed ranges on the package that cover a window of shoe sizes — not a
        single Mondopoint measurement.
      </p>

      <h2 id="how-use" className={h2}>
        How to Use the Sock Size Calculator
      </h2>
      <p className={p}>
        Choose Adult or Child, pick Woman/Man if adult, enter any shoe or foot
        field, and read the recommended sock range.
      </p>

      <h2 id="determine" className={h2}>
        How to Determine Your Sock Size
      </h2>
      <p className={p}>
        Prefer a well-fitting shoe size you already wear, or measure foot length
        and compare to the pack chart.
      </p>

      <h2 id="sock-shoe" className={h2}>
        Understanding Sock Sizes and Shoe Sizes
      </h2>
      <p className={p}>
        Sock 9–11 ≠ shoe size 9 as a one-to-one identity. The label is a range.
      </p>

      <h2 id="us" className={h2}>
        US Sock Sizes Explained
      </h2>
      <p className={p}>
        US packs often print numeric ranges tied to US shoe windows that differ
        for men and women.
      </p>

      <h2 id="men" className={h2}>
        Men&apos;s Sock Size Chart
      </h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-accent">
              <th className="py-2 pr-2">Sock</th>
              <th className="py-2 pr-2">General</th>
              <th className="py-2 pr-2">US Men</th>
              <th className="py-2">Foot mm</th>
            </tr>
          </thead>
          <tbody>
            {MEN_SOCK_CHART.map((r) => (
              <tr key={r.sockLabel} className="border-b border-border/60">
                <td className="py-1.5 pr-2">{r.sockLabel}</td>
                <td className="py-1.5 pr-2">{r.generalSize}</td>
                <td className="py-1.5 pr-2 tabular-nums">
                  {formatShoeSize(r.usShoeMin)}–{formatShoeSize(r.usShoeMax)}
                </td>
                <td className="py-1.5 tabular-nums">
                  {r.footMinMm}–{r.footMaxMm}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="women" className={h2}>
        Women&apos;s Sock Size Chart
      </h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-accent">
              <th className="py-2 pr-2">Sock</th>
              <th className="py-2 pr-2">General</th>
              <th className="py-2 pr-2">US Women</th>
              <th className="py-2">Foot mm</th>
            </tr>
          </thead>
          <tbody>
            {WOMEN_SOCK_CHART.map((r) => (
              <tr key={r.sockLabel} className="border-b border-border/60">
                <td className="py-1.5 pr-2">{r.sockLabel}</td>
                <td className="py-1.5 pr-2">{r.generalSize}</td>
                <td className="py-1.5 pr-2 tabular-nums">
                  {formatShoeSize(r.usShoeMin)}–{formatShoeSize(r.usShoeMax)}
                </td>
                <td className="py-1.5 tabular-nums">
                  {r.footMinMm}–{r.footMaxMm}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="child" className={h2}>
        Children&apos;s Sock Size Chart
      </h2>
      <p className={p}>
        Infant through youth rows use kids shoe windows and foot length — open
        Child mode in the calculator for the full table.
      </p>

      <h2 id="baby" className={h2}>
        Baby and Toddler Sock Sizes
      </h2>
      <p className={p}>
        Often sold by age months (0–12, 12–24) as much as by shoe size.
      </p>

      <h2 id="us-uk" className={h2}>
        US to UK Sock Size Conversion
      </h2>
      <p className={p}>
        Convert the underlying shoe size to UK, then stay inside the same sock
        range row.
      </p>

      <h2 id="us-eu" className={h2}>
        US to EU Sock Size Conversion
      </h2>
      <p className={p}>
        Same idea with EU shoe equivalents from the Omega shoe chart.
      </p>

      <h2 id="by-foot" className={h2}>
        Sock Sizes by Foot Length
      </h2>
      <p className={p}>
        Enter mm/cm/in; the tool finds the overlapping foot window on the sock
        chart.
      </p>

      <h2 id="measure" className={h2}>
        How to Measure Your Feet for Socks
      </h2>
      <p className={p}>
        Heel against a wall, mark the longest toe, measure both feet, use the
        longer length.
      </p>

      <h2 id="9-11" className={h2}>
        What Does Sock Size 9–11 Mean?
      </h2>
      <p className={p}>
        A mid adult range covering roughly US shoe 9–11 on the matching
        men/women chart here.
      </p>

      <h2 id="10-13" className={h2}>
        What Does Sock Size 10–13 Mean?
      </h2>
      <p className={p}>
        Common men’s large label (US men ≈ 10–13 on this chart).
      </p>

      <h2 id="sml" className={h2}>
        Small, Medium, Large, and Extra-Large Sock Sizes
      </h2>
      <p className={p}>
        Letter sizes parallel numeric ranges but are not standardized across
        brands.
      </p>

      <h2 id="mw" className={h2}>
        Differences Between Men&apos;s and Women&apos;s Sock Sizes
      </h2>
      <p className={p}>
        Same printed numbers can imply different shoe windows — select the
        correct gender chart.
      </p>

      <h2 id="fit" className={h2}>
        How to Choose the Right Sock Fit
      </h2>
      <p className={p}>
        Aim for secure heels without tight toes; consider height (no-show vs
        crew).
      </p>

      <h2 id="mistakes" className={h2}>
        Common Sock Sizing Mistakes
      </h2>
      <p className={p}>
        Equating sock labels with shoe size, ignoring gender charts, and skipping
        brand guides.
      </p>

      <h2 id="materials" className={h2}>
        How Sock Materials Affect Fit
      </h2>
      <p className={p}>
        Cotton blends can relax; synthetics and wool behave differently after
        wash.
      </p>

      <h2 id="athletic" className={h2}>
        Athletic Socks vs. Everyday Socks
      </h2>
      <p className={p}>
        Athletic pairs may feel snugger with cushioning — size from the sport
        brand chart when possible.
      </p>

      <h2 id="compression" className={h2}>
        Compression Socks vs. Regular Socks
      </h2>
      <p className={p}>
        Medical compression often needs ankle/calf measurements — shoe size alone
        is not enough.
      </p>

      <h2 id="kids-pick" className={h2}>
        How to Select Children&apos;s Sock Sizes
      </h2>
      <p className={p}>
        Prefer recent foot length or kids shoe size; children outgrow socks
        quickly.
      </p>

      <h2 id="tips" className={h2}>
        Tips for Buying Socks Online
      </h2>
      <p className={p}>
        Read the product size table, check fiber content, and keep receipts for
        exchanges.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc pl-5`}>
        <li>
          <Link href="/tools/shoe-size-conversion" className="text-accent underline">
            Shoe Size Conversion
          </Link>
        </li>
        <li>
          <Link
            href="/tools/shoelace-length-calculator"
            className="text-accent underline"
          >
            Shoelace Length Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/hat-size-calculator" className="text-accent underline">
            Hat Size Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/glove-size-calculator"
            className="text-accent underline"
          >
            Glove Size Calculator
          </Link>
        </li>
      </ul>

      <h2 id="sock-size-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SOCK_SIZE_FAQS]} />
      </div>
    </article>
  );
}
