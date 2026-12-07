import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PrintSizeDiagram } from './PrintSizeDiagram';
import { inchesToPixels } from './calculation';
import {
  EXAMPLES,
  PPI_COMPARE_ROWS,
  PPS_FAQS,
  STANDARD_PRINTS,
} from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'image-file-size-calculator', label: 'Image File Size Calculator' },
  { slug: 'image-ratio-calculator', label: 'Image Ratio Calculator' },
  { slug: 'pixels-to-inches-converter', label: 'Pixels to Inches Converter' },
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
] as const;

export function PixelsToPrintSizeGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pps-density" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is pixel density?
        </h2>
        <p className="mt-3">
          A digital image is a grid of pixels. Pixel dimensions (width × height)
          count those samples. Pixel density for print — PPI, pixels per inch —
          says how many of those samples you place across each physical inch
          when you print.
        </p>
        <p className="mt-3">
          With a fixed pixel count, raising PPI shrinks the print; lowering PPI
          enlarges it. PPI is about image layout density. Printer DPI (dots per
          inch) is about ink/toner spots and is not the same quantity.
        </p>
        <div className={calloutClass}>
          Changing a PPI tag without resampling does not invent new pixels or
          detail. It only changes how large those pixels are asked to print.
        </div>
      </section>

      <section id="pps-distance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the best PPI for different viewing distances?
        </h2>
        <p className="mt-3">
          Ideal PPI falls as viewing distance grows. Close album viewing often
          targets ~240–300 PPI. Posters and wall art viewed from several feet
          can look excellent at lower densities. Billboards tolerate much lower
          effective PPI because observers stand far away.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Context</th>
                <th className="px-3 py-2 font-medium">Indicative PPI</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Close-up / fine art portfolio</td>
                <td className="px-3 py-2">300–350</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Normal photo print distance</td>
                <td className="px-3 py-2">240–300</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Poster / wall display</td>
                <td className="px-3 py-2">150–200</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Large-format / distant viewing</td>
                <td className="px-3 py-2">72–150</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Guidelines only — paper, printer, sharpening, and subject matter also
          matter.
        </p>
      </section>

      <section id="pps-sizes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Standard print sizes
        </h2>
        <p className="mt-3">
          Common paper and photo sizes with pixel needs at 300 PPI (exact W×H ×
          300). Different aspect ratios may require cropping.
        </p>
        <div className="mt-4">
          <PrintSizeDiagram />
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Format</th>
                <th className="px-3 py-2 font-medium">Size (in)</th>
                <th className="px-3 py-2 font-medium">px @ 300 PPI</th>
              </tr>
            </thead>
            <tbody>
              {STANDARD_PRINTS.map((row) => (
                <tr key={row.name} className="border-t border-border">
                  <td className="px-3 py-2">{row.name}</td>
                  <td className="px-3 py-2 tabular-nums">
                    {row.widthIn} × {row.heightIn}
                  </td>
                  <td className="px-3 py-2 tabular-nums">
                    {Math.round(inchesToPixels(row.widthIn, 300))} ×{' '}
                    {Math.round(inchesToPixels(row.heightIn, 300))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pps-compare" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Pixel dimensions and print size comparison
        </h2>
        <p className="mt-3">
          Same 3000 × 2000 px image at different PPI values — pixel count stays
          fixed; physical size changes.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">PPI</th>
                <th className="px-3 py-2 font-medium">Print width</th>
                <th className="px-3 py-2 font-medium">Print height</th>
              </tr>
            </thead>
            <tbody>
              {PPI_COMPARE_ROWS.map((row) => (
                <tr key={row.ppi} className="border-t border-border">
                  <td className="px-3 py-2 tabular-nums">{row.ppi}</td>
                  <td className="px-3 py-2 tabular-nums">
                    {Number(row.widthIn.toPrecision(4))} in
                  </td>
                  <td className="px-3 py-2 tabular-nums">
                    {Number(row.heightIn.toPrecision(4))} in
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pps-samples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Sample calculations with pixel density
        </h2>
        <p className="mt-3">
          Image {EXAMPLES.w} × {EXAMPLES.h} px at {EXAMPLES.ppi} PPI:
        </p>
        <div className={formulaClass}>
          W = {EXAMPLES.w}/{EXAMPLES.ppi} = {EXAMPLES.widthIn} in
          <br />
          H = {EXAMPLES.h}/{EXAMPLES.ppi} = {EXAMPLES.heightIn.toFixed(4)} in
          <br />
          W = {EXAMPLES.widthIn} × 2.54 = {EXAMPLES.widthCm} cm
          <br />
          H ≈ {EXAMPLES.heightCm.toFixed(4)} cm
          <br />
          Pixels = {EXAMPLES.pixels.toLocaleString('en-US')} → {EXAMPLES.mp} MP
        </div>
        <p className="mt-3">
          Required PPI for a 12 × 8 in print from 3600 × 2400 px:
        </p>
        <div className={formulaClass}>
          PPI = 3600/12 = {EXAMPLES.reqPpiW}
          <br />
          PPI = 2400/8 = {EXAMPLES.reqPpiH}
        </div>
      </section>

      <section id="pps-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use our pixels to print size calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Enter image width and height in pixels.</li>
          <li>Select a PPI preset or enter a custom PPI.</li>
          <li>Choose inches, centimeters, or millimeters.</li>
          <li>Review print width, height, megapixels, and aspect ratio.</li>
          <li>Compare PPI settings to see how print size changes.</li>
          <li>
            Use reverse modes to find required PPI or required pixel dimensions
            for a target print size.
          </li>
        </ol>
        <div className={calloutClass}>
          The calculator does not increase your image&apos;s actual pixel
          information. Interpolation can change pixel counts but cannot recover
          lost detail.
        </div>
      </section>

      <section id="pps-more" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Want to learn more?
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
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

      <section id="pps-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PPS_FAQS]} />
        </div>
      </section>
    </div>
  );
}
