import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BitDepthCompareDiagram, PixelDiagram } from './PixelDiagram';
import { EXAMPLES, IFS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
  { slug: 'screen-ratio-calculator', label: 'Screen Ratio Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
  { slug: 'crop-factor-calculator', label: 'Crop Factor Calculator' },
  { slug: 'audio-file-size-calculator', label: 'Audio File Size Calculator' },
  { slug: 'upload-time-calculator', label: 'Upload Time Calculator' },
] as const;

export function ImageFileSizeGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ifs-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is an image file?
        </h2>
        <p className="mt-3">
          An image file stores a visual as digital data. Most photographs and
          screenshots are raster images: a grid of pixels, each holding color
          (and sometimes transparency) information. Vector images store shapes
          and paths instead of a fixed pixel grid, so their size depends on
          path complexity rather than W × H × bit depth.
        </p>
        <p className="mt-3">
          Pixels are the smallest addressable samples in a raster. Bit depth
          (or bits per pixel) controls how much color information each sample
          can encode. File formats (JPEG, PNG, WebP, TIFF, RAW) wrap that
          payload with headers, metadata, and often compression.
        </p>
        <div className="mt-4">
          <PixelDiagram />
        </div>
        <div className={calloutClass}>
          Resolution (PPI/PPCM) maps pixels to physical print size. It does not
          by itself change uncompressed storage when width and height in pixels
          are already fixed.
        </div>
      </section>

      <section id="ifs-sizes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Understanding image file sizes
        </h2>
        <p className="mt-3">
          Uncompressed image size is driven by two factors: how many pixels you
          have, and how many bits each pixel stores. Larger dimensions grow
          size linearly with area. Higher bit depth grows size linearly with
          bits per pixel.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>8-bit grayscale stores one 8-bit channel per pixel.</li>
          <li>24-bit true color usually means 8 bits × 3 RGB channels.</li>
          <li>32-bit RGBA adds an 8-bit alpha channel.</li>
          <li>
            16-bit may mean 16 bits total or 16 bits per channel — always check
            which convention applies.
          </li>
        </ul>
        <p className="mt-3">
          Compressed files (JPEG, WebP, AVIF) are smaller and variable. Never
          treat this calculator&apos;s uncompressed estimate as the exact size
          of a compressed delivery file.
        </p>
        <BitDepthCompareDiagram />
      </section>

      <section id="ifs-how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate image file size
        </h2>
        <div className={formulaClass}>
          Pixel count P = W × H
          <br />
          Size (bits) = W × H × B
          <br />
          Size (bytes) = (W × H × B) / 8
        </div>
        <p className="mt-3 font-medium">Example — 640 × 480 at 24 bpp</p>
        <div className={formulaClass}>
          P = {EXAMPLES.w} × {EXAMPLES.h} ={' '}
          {EXAMPLES.pixels.toLocaleString('en-US')}
          <br />
          Bits = {EXAMPLES.pixels.toLocaleString('en-US')} × {EXAMPLES.bpp} ={' '}
          {EXAMPLES.bits.toLocaleString('en-US')}
          <br />
          Bytes = {EXAMPLES.bits.toLocaleString('en-US')} / 8 ={' '}
          {EXAMPLES.bytes.toLocaleString('en-US')}
          <br />
          KiB = {EXAMPLES.bytes.toLocaleString('en-US')} / 1024 ={' '}
          {EXAMPLES.kib} KiB
          <br />
          MiB ≈ {EXAMPLES.mib.toFixed(3)} MiB
        </div>
        <p className="mt-3">
          Those values describe uncompressed pixel data only — not JPEG/PNG
          file lengths on disk.
        </p>
      </section>

      <section id="ifs-bit-depth" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Bit depth and image quality
        </h2>
        <p className="mt-3">
          Higher bit depth can represent smoother gradients and more precise
          color, at the cost of larger uncompressed payloads. Channel count
          multiplies bits per channel into total bits per pixel — do not apply
          both a 24-bit preset and ×3 RGB channels at once.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Bit depth</th>
                <th className="px-3 py-2 font-medium">Typical use</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="px-3 py-2">1-bit</td>
                <td className="px-3 py-2">Black-and-white images</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">8-bit</td>
                <td className="px-3 py-2">
                  Grayscale or indexed-color images
                </td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">16-bit</td>
                <td className="px-3 py-2">
                  High-precision image data (confirm bpp vs per-channel)
                </td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">24-bit</td>
                <td className="px-3 py-2">RGB true-color images</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">32-bit</td>
                <td className="px-3 py-2">RGBA images with alpha channel</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="ifs-learn-more" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Want to learn more?
        </h2>
        <p className="mt-3">
          Use these estimates for digital photography budgets, website assets,
          design exports, print planning, archives, editing pipelines, and
          large-display masters — then apply the right codec for delivery.
        </p>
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

      <section id="ifs-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...IFS_FAQS]} />
        </div>
      </section>
    </div>
  );
}
