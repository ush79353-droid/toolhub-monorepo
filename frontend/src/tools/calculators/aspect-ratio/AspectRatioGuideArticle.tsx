import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AR_FAQS, EXAMPLES, RESOLUTION_TABLE } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: 'pixel-aspect-ratio-calculator',
    label: 'Pixel Aspect Ratio Calculator',
  },
  { slug: '3d-render-calculator', label: '3D Render Calculator' },
  {
    slug: '3d-printing-cost-calculator',
    label: '3D Printing Cost Calculator',
  },
  { slug: 'amdahls-law-calculator', label: "Amdahl's Law Calculator" },
] as const;

export function AspectRatioGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Aspect Ratio Calculator helps you find the proportional
          relationship between width and height for images, video, and
          displays—and to solve for a missing pixel dimension when you already
          know the ratio.
        </p>
        <p className="mt-3 text-muted-foreground">
          Use aspect-ratio mode to simplify pixel sizes (for example Full HD →
          16:9), or screen-dimensions mode with presets such as 16:9, 4:3,
          21:9, 1:1, and 9:16 to compute the other side without stretching.
        </p>
      </section>

      <section id="ar-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is aspect ratio?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Aspect ratio describes how wide an image or screen is compared with
          how tall it is. It is usually written as two numbers separated by a
          colon, such as 16:9, 4:3, 1:1, 9:16, or 21:9.
        </p>
        <div className={formulaClass}>Aspect Ratio = Width / Height</div>
        <p className="mt-3 text-muted-foreground">
          Landscape formats are wider than they are tall, portrait formats are
          taller than they are wide, square is 1:1, and ultrawide panels stretch
          further horizontally (for example 21:9). Photography, video, TVs,
          monitors, phones, websites, and social platforms all rely on these
          proportions when framing content.
        </p>
      </section>

      <section id="ar-howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate aspect ratio?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Determine the original width in pixels.</li>
          <li>Determine the original height in pixels.</li>
          <li>Find the greatest common divisor (GCD) of both values.</li>
          <li>Divide width and height by that GCD.</li>
          <li>Write the simplified pair as W:H.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Worked example: width 1920, height 1080. GCD = {EXAMPLES.gcd}. Then
          1920 / {EXAMPLES.gcd} = 16 and 1080 / {EXAMPLES.gcd} = 9, so the
          aspect ratio is {EXAMPLES.ratioLabel}. As a decimal, 1920 / 1080 ≈{' '}
          {EXAMPLES.decimal}.
        </p>
        <div className={formulaClass}>
          AR = (W / GCD(W,H)) : (H / GCD(W,H))
        </div>
      </section>

      <section id="ar-screen" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is screen size?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Screen size can mean physical diagonal size (inches/cm) or pixel
          resolution (width × height). Aspect ratio ties the two pixel sides
          together but does not by itself tell you the physical diagonal.
          Identical resolutions can appear on many physical sizes.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Aspect ratio</th>
                <th className="px-3 py-2 font-semibold">Width</th>
                <th className="px-3 py-2 font-semibold">Height</th>
                <th className="px-3 py-2 font-semibold">Resolution</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {RESOLUTION_TABLE.map((row) => (
                <tr key={`${row.name}-${row.width}`} className="border-t border-border">
                  <td className="px-3 py-2 tabular-nums">{row.ratio}</td>
                  <td className="px-3 py-2 tabular-nums">{row.width}</td>
                  <td className="px-3 py-2 tabular-nums">{row.height}</td>
                  <td className="px-3 py-2">{row.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Labels such as Full HD or 4K name pixel counts (and usually imply
          16:9), not a unique physical monitor size.
        </div>
      </section>

      <section id="ar-calc-screen" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate screen size?
        </h2>
        <p className="mt-3 text-muted-foreground">
          When the aspect ratio is fixed, one pixel side determines the other.
        </p>
        <p className="mt-3 font-medium text-accent">Known width</p>
        <div className={formulaClass}>
          Height = Width × Ratio Height / Ratio Width
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: 16:9 and width 1920 → height = 1920 × 9 / 16 ={' '}
          {EXAMPLES.heightFromWidth}.
        </p>
        <p className="mt-3 font-medium text-accent">Known height</p>
        <div className={formulaClass}>
          Width = Height × Ratio Width / Ratio Height
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: 16:9 and height 1080 → width = 1080 × 16 / 9 = 1920. These
          formulas keep proportions when resizing images or targeting a video
          frame size.
        </p>
      </section>

      <section id="ar-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...AR_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="text-primary underline-offset-2 hover:underline"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
