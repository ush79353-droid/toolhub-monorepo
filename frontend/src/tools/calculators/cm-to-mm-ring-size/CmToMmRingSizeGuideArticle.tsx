import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RingDiagram } from '../ring-size/RingDiagram';
import { CM_MM_RING_FAQS } from './content';

export function CmToMmRingSizeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          cm to mm Ring Size Converter
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert ring inside diameter and circumference between centimeters and
          millimeters, then estimate international size labels. Accurate
          measurement matters when shopping across regions that publish sizes
          differently.
        </p>
      </section>

      <section id="convert-cm-mm" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I convert cm to mm for a ring size?
        </h2>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`Millimeters = Centimeters × 10
Example: 6.0 cm = 60 mm`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          Enter a value in any measurement field—the converter fills the other
          units for you.
        </p>
      </section>

      <section id="diameter-vs-circumference" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Ring diameter vs. ring circumference
        </h2>
        <p className="mt-3 text-muted-foreground">
          Inside diameter is the width across the opening. Inside circumference
          is the distance around the inner edge.
        </p>
        <div className="mt-4 space-y-2 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          <p>
            <code className="rounded bg-muted px-1.5 py-0.5">C = π × D</code>
          </p>
          <p>
            <code className="rounded bg-muted px-1.5 py-0.5">D = C ÷ π</code>
          </p>
        </div>
      </section>

      <section id="measure-ring" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I measure my ring size in cm?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select a ring that already fits comfortably.</li>
          <li>Place it on a flat surface.</li>
          <li>Measure the internal diameter only.</li>
          <li>Do not include the metal thickness.</li>
          <li>Record cm or mm.</li>
          <li>Enter the value in the calculator.</li>
        </ol>
        <div className="mt-4">
          <RingDiagram
            diameterLabel="inside Ø"
            circumferenceLabel="inside C"
          />
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the cm to mm ring size converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter inside diameter or circumference in cm or mm.</li>
          <li>Watch the other three measurement fields update.</li>
          <li>Read regional equivalents in the second card.</li>
          <li>
            Or choose Convert from + Ring size to drive the measurements.
          </li>
        </ol>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          You can enter any one of the four measurement fields—the rest stay in
          sync.
        </div>
      </section>

      <section id="more-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More ring size tools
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
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Additional chart or CM/MM-only ring tools are linked when those
          catalog routes exist.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CM_MM_RING_FAQS]} />
        </div>
      </section>
    </article>
  );
}
