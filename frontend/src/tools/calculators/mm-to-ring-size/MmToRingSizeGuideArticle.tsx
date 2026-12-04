import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RingDiagram } from '../ring-size/RingDiagram';
import { RingSizeChartTable } from './RingSizeChartTable';
import { MMRS_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function MmToRingSizeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Convert millimeter (or cm/inch) inside diameter or circumference into
          international ring-size labels. Accurate physical measurements matter
          when shopping across regions that publish sizes differently—this tool
          maps your numbers through Omega&apos;s shared chart.
        </p>
      </section>

      <section id="how-to-find" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to find your ring size using this mm-to-ring-size converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure your finger with a flexible strip or paper.</li>
          <li>Wrap it around the finger—snug, not tight.</li>
          <li>Mark where the ends meet.</li>
          <li>Measure that length in millimeters.</li>
          <li>Enter it as inside circumference (or measure diameter).</li>
          <li>Select the unit if needed (mm default).</li>
          <li>Read the international equivalents.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Measure when fingers are at a comfortable temperature, repeat for
          consistency, and consider band width. Paper methods are less precise
          than a jeweler&apos;s sizing set.
        </p>
        <div className="mt-4">
          <RingDiagram
            diameterLabel="inside Ø"
            circumferenceLabel="inside C"
          />
        </div>
        <div className={formulaBox}>
          <p>
            <strong>C</strong> = π × D
          </p>
          <p>Example: D = 18 mm → C ≈ 56.55 mm</p>
        </div>
      </section>

      <section id="mm-chart" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to determine the ring size using the mm-to-ring-size chart
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find your inside diameter or circumference in millimeters, then read
          across for UK &amp; Australia, US &amp; Canada, and European labels.
          The table uses the same Omega dataset as the calculator.
        </p>
        <div className="mt-4">
          <RingSizeChartTable />
        </div>
        <div className={calloutClass}>
          Ring sizes are not perfectly uniform across countries. If your
          measurement falls between two sizes, compare neighboring options and
          the fit you prefer.
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other related ring-sizing tools
        </h2>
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
              href="/tools/inches-to-ring-size-converter"
              className="text-primary hover:underline"
            >
              Inches to Ring Size Converter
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
          <FAQAccordion faqs={[...MMRS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
