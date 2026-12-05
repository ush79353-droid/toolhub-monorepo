import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RingDiagram } from '../ring-size/RingDiagram';
import { RingSizeChartTable } from './RingSizeChartTable';
import { CM_TO_RING_FAQS } from './content';

export function CmToRingSizeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          cm to Ring Size Converter
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert ring inside circumference or diameter measured in centimeters
          into international size labels. Centimeter tape measurements are easy
          at home; the converter maps them through millimeters and a shared
          physical chart so US, UK, European, Swiss, and Japanese labels stay
          consistent.
        </p>
      </section>

      <section id="how-to-measure" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to measure your ring size with this cm-to-ring size converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose a ring that already fits comfortably.</li>
          <li>Place it on a flat surface.</li>
          <li>Measure inside circumference or inside diameter.</li>
          <li>Use a suitable measuring tool (ruler or calipers).</li>
          <li>Record the result in centimeters.</li>
          <li>Enter it into the calculator.</li>
          <li>Read the international equivalents.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Measure the inside of the ring—outside width includes the metal
          thickness and will overstate size.
        </p>
        <div className="mt-4">
          <RingDiagram
            diameterLabel="inside Ø"
            circumferenceLabel="inside C"
          />
        </div>
      </section>

      <section id="conversion-chart" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the cm-to-ring size conversion chart
        </h2>
        <p className="mt-3 text-muted-foreground">
          Compare inside diameter and circumference (mm) with UK &amp; Australia
          and US &amp; Canada labels. Find your measured diameter or
          circumference, then read across for regional sizes when shopping
          internationally. The chart uses the same Omega dataset as the
          calculator.
        </p>
        <div className="mt-4">
          <RingSizeChartTable />
        </div>
      </section>

      <section id="other-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Our other ring-sizing tools you can use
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
          <FAQAccordion faqs={[...CM_TO_RING_FAQS]} />
        </div>
      </section>
    </article>
  );
}
