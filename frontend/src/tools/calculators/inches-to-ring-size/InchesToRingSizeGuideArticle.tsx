import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RingDiagram } from '../ring-size/RingDiagram';
import { RingSizeChartTable } from './RingSizeChartTable';
import { IRS_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function InchesToRingSizeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Whether you are sizing a ring for a special day or converting a
          measurement you already have in inches, this tool maps inside diameter
          or circumference to international ring-size labels. Compare inches,
          millimeters, and centimeters against US, UK, European, German, Swiss,
          and Japanese equivalents from Omega&apos;s shared chart.
        </p>
      </section>

      <section id="how-to-measure" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to measure ring size in inches
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Method 1 — Using an existing ring
        </h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Take a ring you already own that fits comfortably.</li>
          <li>Place it on a flat surface.</li>
          <li>Measure the inside diameter across the center.</li>
          <li>Record the diameter in inches (or mm/cm).</li>
          <li>Enter it into the calculator.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Method 2 — Using a paper strip or string
        </h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Wrap a strip of paper around the base of your finger.</li>
          <li>Mark where the two ends meet.</li>
          <li>Measure the marked length.</li>
          <li>Convert to inches if needed.</li>
          <li>Enter it as inside circumference.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Keep the wrap snug but not tight. Measure at a comfortable temperature
          and repeat for consistency. Paper/string methods are less precise than
          a jeweler&apos;s sizing set.
        </p>
        <div className="mt-4">
          <RingDiagram
            diameterLabel="inside Ø"
            circumferenceLabel="inside C"
          />
        </div>
      </section>

      <section id="inches-chart" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Inches to ring size chart
        </h2>
        <p className="mt-3 text-muted-foreground">
          Once you have measured the circumference of your finger, estimate the
          ring size with the inches chart below. Compare your measurement to
          standard US &amp; Canada and UK &amp; Australia labels. Values come
          from the same Omega chart the calculator uses—not invented mappings.
        </p>
        <div className="mt-4">
          <RingSizeChartTable />
        </div>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Worked conversion example
        </h3>
        <div className={formulaBox}>
          <p>
            <strong>C</strong> = π × d
          </p>
          <p>If diameter d = 0.70 in:</p>
          <p>C = π × 0.70 ≈ 2.199 in</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Match the calculated circumference (or diameter) to the nearest chart
          row. The converter may flag approximate matches when you fall between
          standard sizes—do not claim an exact international label beyond the
          chart.
        </p>
        <div className={calloutClass}>
          1 inch = 25.4 mm · 1 cm = 10 mm. Convert to a common unit before
          applying C = πd.
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this inches to ring size converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure inside diameter or inside circumference.</li>
          <li>Select the matching unit (in, mm, or cm).</li>
          <li>Enter the value in the corresponding field.</li>
          <li>The other measurement updates automatically via π.</li>
          <li>Review the international ring-size equivalents.</li>
          <li>Expand Ring size equivalents for a compact summary.</li>
          <li>Compare neighboring sizes when labels are approximate.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Entering either diameter or circumference is enough. Consult a
          professional jeweler when a precise fit matters.
        </p>
      </section>

      <section id="similar-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Our similar tools</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/ring-size-converter"
              className="text-primary hover:underline"
            >
              Ring Size Converter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/cm-to-ring-size-converter"
              className="text-primary hover:underline"
            >
              cm to Ring Size Converter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/cm-to-mm-ring-size-converter"
              className="text-primary hover:underline"
            >
              cm to mm Ring Size Converter
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...IRS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
