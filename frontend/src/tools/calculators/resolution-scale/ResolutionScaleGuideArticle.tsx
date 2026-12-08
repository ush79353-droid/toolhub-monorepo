import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISPLAY_TABLE, EXAMPLES, RS_FAQS } from './content';
import { ResolutionScaleDiagram } from './ResolutionScaleDiagram';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'image-ratio-calculator', label: 'Image Ratio Calculator' },
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
  {
    slug: 'ppi-calculator-pixels-per-inch',
    label: 'PPI Calculator (Pixels Per Inch)',
  },
  {
    slug: 'pixels-to-print-size-calculator',
    label: 'Pixels to Print Size Calculator',
  },
  { slug: 'image-file-size-calculator', label: 'Image File Size Calculator' },
] as const;

export function ResolutionScaleGuideArticle() {
  const e = EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="rs-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is resolution scaling?
        </h2>
        <p className="mt-3">
          Image or display resolution is the pixel grid width × height.
          Scaling changes those sides — upscaling enlarges them, downscaling
          shrinks them. Uniform scaling uses the same factor on both axes;
          non-uniform scaling changes the aspect ratio. Pixel count is the
          product of the sides; it rises or falls with the area of the grid.
        </p>
        <div className={calloutClass}>
          Changing output pixel dimensions does not automatically create new
          optical detail. Interpolation invents samples; it does not recover a
          higher-resolution capture.
        </div>
        <div className="mt-4">
          <ResolutionScaleDiagram />
        </div>
      </section>

      <section id="rs-principles" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Definitions and principles of resolution scaling
        </h2>
        <p className="mt-3">
          Original resolution (W₁×H₁) and target resolution (W₂×H₂) define the
          scale factors Sₓ = W₂/W₁ and Sᵧ = H₂/H₁. A percentage is simply the
          factor × 100. Preserving aspect ratio keeps W/H constant so one
          driven side determines the other.
        </p>
        <div className={formulaClass}>
          Sₓ = W₂ / W₁
          <br />
          Sᵧ = H₂ / H₁
          <br />
          Pₓ = Sₓ × 100 · Pᵧ = Sᵧ × 100
          <br />
          Pixels = W × H · MP = Pixels / 1,000,000
        </div>
      </section>

      <section id="rs-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to scale a resolution using the calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Select a preset or enter custom original width and height.</li>
          <li>
            Choose percentage, multiplier, target size, or custom axis scales.
          </li>
          <li>Enter the percentage or factor (or pick a quick preset).</li>
          <li>Enable aspect-ratio lock when you want proportional results.</li>
          <li>In target mode, enter one or both destination sides.</li>
          <li>Read scaled W×H, scale %, and before/after comparison.</li>
          <li>Open advanced metrics for pixel counts and megapixels.</li>
        </ol>
      </section>

      <section id="rs-percent" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate resolution scaling percentage
        </h2>
        <div className={formulaClass}>
          Pₓ = (W₂ / W₁) × 100
          <br />
          Pᵧ = (H₂ / H₁) × 100
        </div>
        <p className="mt-3">
          100% leaves a side unchanged. Values above 100% upscale; below 100%
          downscale. Uniform scaling keeps Pₓ = Pᵧ; custom scaling may differ.
        </p>
      </section>

      <section id="rs-manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to manually scale or resize a resolution
        </h2>
        <p className="mt-3 font-medium">Example A — Upscaling 150%</p>
        <div className={formulaClass}>
          1920 × 1.5 = {e.upW}
          <br />
          1080 × 1.5 = {e.upH}
          <br />
          Result: {e.upW} × {e.upH}
        </div>
        <p className="mt-3 font-medium">Example B — Downscaling 50%</p>
        <div className={formulaClass}>
          3840 × 0.5 = {e.downW}
          <br />
          2160 × 0.5 = {e.downH}
          <br />
          Result: {e.downW} × {e.downH}
        </div>
        <p className="mt-3 font-medium">
          Example C — Target 2560 × 1440 from 1080p
        </p>
        <div className={formulaClass}>
          Pₓ ≈ {e.targetSx.toFixed(3)}% · Pᵧ ≈ {e.targetSy.toFixed(3)}%
          <br />
          Same percentages → 16:9 preserved
        </div>
        <p className="mt-3 font-medium">
          Example D — Non-uniform 2560 × 1080
        </p>
        <div className={formulaClass}>
          Pₓ ≈ {e.nonSx.toFixed(3)}% · Pᵧ = {e.nonSy.toFixed(0)}%
          <br />
          Aspect 16:9 → {e.nonAr} (stretched wider)
        </div>
      </section>

      <section id="rs-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Standard display resolution table
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Name</th>
                <th className="py-2 pr-3 font-semibold">Width</th>
                <th className="py-2 pr-3 font-semibold">Height</th>
                <th className="py-2 pr-3 font-semibold">Aspect</th>
                <th className="py-2 pr-3 font-semibold">Pixels</th>
                <th className="py-2 font-semibold">MP</th>
              </tr>
            </thead>
            <tbody>
              {DISPLAY_TABLE.map((row) => (
                <tr key={row.name} className="border-b border-border/70">
                  <td className="py-2 pr-3">{row.name}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.width}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.height}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.aspect}</td>
                  <td className="py-2 pr-3 tabular-nums">
                    {row.pixels.toLocaleString()}
                  </td>
                  <td className="py-2 tabular-nums">{row.mp.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="rs-pixels" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Image scaling and pixel count
        </h2>
        <p className="mt-3">
          Doubling width and height quadruples pixels. 1920×1080 has{' '}
          {e.p1080.toLocaleString()} pixels ({e.mp1080} MP). 3840×2160 has{' '}
          {e.p4k.toLocaleString()} pixels ({e.mp4k} MP) — a 4× area ratio and a{' '}
          {e.pctChange4x}% increase. PPI describes density on a physical
          surface; this calculator focuses on pixel dimensions only.
        </p>
        <div className={calloutClass}>
          A higher output resolution label (for example “4K”) after upscaling
          a 1080p source is still an interpolated grid, not a true 4K master.
        </div>
      </section>

      <section id="rs-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...RS_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
