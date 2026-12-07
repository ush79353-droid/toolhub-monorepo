import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PpiDensityDiagram } from './PpiDensityDiagram';
import { EXAMPLES, PPI_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: 'pixels-to-print-size-calculator',
    label: 'Pixels to Print Size Calculator',
  },
  { slug: 'image-file-size-calculator', label: 'Image File Size Calculator' },
  { slug: 'image-ratio-calculator', label: 'Image Ratio Calculator' },
  { slug: 'pixels-to-inches-converter', label: 'Pixels to Inches Converter' },
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
] as const;

export function PpiGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ppi-def" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          PPI definition: What is PPI?
        </h2>
        <p className="mt-3">
          PPI means pixels per inch — how many image (or display) pixels fall
          across one physical inch. It connects pixel count to physical size.
          Raising PPI for a fixed pixel grid shrinks the print; lowering PPI
          enlarges it. Screen density and print density use the same idea but
          different contexts.
        </p>
        <div className={calloutClass}>
          Pixel count, PPI, and physical size are linked: change one and at
          least one of the others must change for the relationship to hold.
        </div>
      </section>

      <section id="ppi-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Formula for calculating PPI
        </h2>
        <div className={formulaClass}>
          PPI = Pixels / Physical size (inches)
          <br />
          PPIₓ = Wₚₓ / Wᵢₙ
          <br />
          PPIᵧ = Hₚₓ / Hᵢₙ
        </div>
        <p className="mt-3">
          Example: 3000 × 2000 px over 10 × 6.667 in:
        </p>
        <div className={formulaClass}>
          PPIₓ = 3000/10 = {EXAMPLES.ppiX}
          <br />
          PPIᵧ = 2000/6.667 ≈ {EXAMPLES.ppiY.toFixed(2)}
        </div>
        <p className="mt-3">
          Matching axes mean the aspect ratios align. If they differ, keep both
          values — do not invent a single averaged PPI.
        </p>
      </section>

      <section id="ppi-density" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Definition of pixel density
        </h2>
        <p className="mt-3">
          A pixel is one sample in a digital grid. Pixel density is how tightly
          those samples pack into a physical length or area. Two files with the
          same pixel count can print at different sizes depending on PPI.
          Screens report density against their panel size; prints use the same
          math against paper size.
        </p>
        <div className="mt-4">
          <PpiDensityDiagram />
        </div>
      </section>

      <section id="ppi-dpi" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          DPI and PPI: What is the difference?
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Property</th>
                <th className="px-3 py-2 font-medium">PPI</th>
                <th className="px-3 py-2 font-medium">DPI</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Full form</td>
                <td className="px-3 py-2">Pixels per inch</td>
                <td className="px-3 py-2">Dots per inch</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Applies to</td>
                <td className="px-3 py-2">Digital image pixels</td>
                <td className="px-3 py-2">Printer output dots</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Measures</td>
                <td className="px-3 py-2">Image pixel density</td>
                <td className="px-3 py-2">Ink or toner dot density</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Common context</td>
                <td className="px-3 py-2">Image and display resolution</td>
                <td className="px-3 py-2">Printing</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3">
          Printers often use multiple ink dots to reproduce one image pixel —
          so advertised DPI is not a drop-in substitute for image PPI.
        </p>
      </section>

      <section id="ppi-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Using the pixels per inch calculator: an example
        </h2>
        <p className="mt-3">
          2400 × 3000 px for an 8 × 10 in print:
        </p>
        <div className={formulaClass}>
          PPIₓ = 2400/8 = {EXAMPLES.photoPpiX}
          <br />
          PPIᵧ = 3000/10 = {EXAMPLES.photoPpiY}
        </div>
        <p className="mt-3">
          Result: 300 PPI on both axes. Change the print size in the calculator
          to see how required density shifts.
        </p>
      </section>

      <section id="ppi-vs-dpi" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          PPI vs DPI differences
        </h2>
        <p className="mt-3">
          Photographers and designers talk PPI when preparing files for print or
          web. Commercial presses and desktop printers talk DPI for engine
          capability. Monitors and phones advertise pixel density against their
          diagonal size. Keep the vocabulary aligned with the device: image
          pixels for PPI, ink dots for DPI.
        </p>
      </section>

      <section id="ppi-matter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Does PPI really matter?
        </h2>
        <p className="mt-3">
          Yes for close viewing — low PPI can look soft or pixelated. Farther
          viewing distances tolerate lower density. Higher PPI does not create
          detail that was never captured; resampling interpolates, and
          metadata-only PPI changes only reinterpret physical size.
        </p>
      </section>

      <section id="ppi-good" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How many pixels per inch is a good PPI value?
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">PPI</th>
                <th className="px-3 py-2 font-medium">Typical context</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['72', 'Low-density image output'],
                ['96', 'Traditional screen reference'],
                ['150', 'Moderate-quality print'],
                ['200', 'General print applications'],
                ['240', 'High-quality photo printing'],
                ['300', 'Common high-quality print target'],
                ['600', 'High-resolution print applications'],
              ].map(([ppi, ctx]) => (
                <tr key={ppi} className="border-t border-border">
                  <td className="px-3 py-2 tabular-nums">{ppi}</td>
                  <td className="px-3 py-2">{ctx}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Contextual examples — not fixed industry rules.
        </p>
        <ul className="mt-4 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="ppi-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PPI_FAQS]} />
        </div>
      </section>
    </div>
  );
}
