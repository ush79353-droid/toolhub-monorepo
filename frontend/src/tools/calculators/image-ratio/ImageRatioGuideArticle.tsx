import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, IR_FAQS, RESOLUTION_TABLE } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
  { slug: 'screen-ratio-calculator', label: 'Screen Ratio Calculator' },
  { slug: 'image-file-size-calculator', label: 'Image File Size Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
  { slug: 'crop-factor-calculator', label: 'Crop Factor Calculator' },
] as const;

export function ImageRatioGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ir-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is aspect ratio?
        </h2>
        <p className="mt-3">
          An image aspect ratio describes the proportional relationship between
          width and height. It answers “how wide relative to tall?” — not how
          many pixels an image contains. Two photos can share the same 3:2
          ratio while one is 3000×2000 and another is 600×400.
        </p>
        <p className="mt-3">
          Aspect ratio matters whenever you resize for photography, television,
          social media, or web design. Keeping the ratio constant avoids
          stretching. Changing it requires cropping or letterboxing if you want
          to avoid distortion.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>1:1 — square social crops</li>
          <li>4:3 — traditional standard / classic TV</li>
          <li>3:2 — classic photography stills</li>
          <li>16:9 — widescreen HD video and displays</li>
          <li>9:16 — vertical mobile video</li>
        </ul>
        <div className={calloutClass}>
          Dimensions are absolute pixel counts. Aspect ratio is the simplified
          shape of those counts. Use this calculator to keep them consistent
          while resizing.
        </div>
      </section>

      <section id="ir-1920" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          1920×1080 aspect ratio and 16:9 aspect ratio differences
        </h2>
        <p className="mt-3">
          1920 × 1080 is a resolution. 16:9 is an aspect ratio. Many
          resolutions share 16:9 after dividing by their GCD:
        </p>
        <div className={formulaClass}>
          1920:1080
          <br />
          = (1920/120):(1080/120)
          <br />
          = 16:9
        </div>
        <p className="mt-3">
          Simplified result for Full HD: {EXAMPLES.fhd.ratioLabel}. The same
          ratio appears at 720p ({EXAMPLES.hd720.ratioLabel}) and other HD
          family sizes.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Resolution</th>
                <th className="px-3 py-2 font-medium">Aspect ratio</th>
              </tr>
            </thead>
            <tbody>
              {RESOLUTION_TABLE.map((row) => (
                <tr key={row.resolution} className="border-t border-border">
                  <td className="px-3 py-2 tabular-nums">{row.resolution}</td>
                  <td className="px-3 py-2">{row.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ir-resolution" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          The resolution calculator (image ratio calculator)
        </h2>
        <p className="mt-3">
          The calculator works with five linked variables:
        </p>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>H1 — height of the initial image</li>
          <li>W1 — width of the initial image</li>
          <li>H2 — height of the final image</li>
          <li>W2 — width of the final image</li>
          <li>A — percentage change</li>
        </ol>
        <p className="mt-3">
          Proportional (ratio-preserving) formulas:
        </p>
        <div className={formulaClass}>
          H1 / W1 = H2 / W2
          <br />
          H2 = H1 × (W2 / W1)
          <br />
          W2 = W1 × (H2 / H1)
        </div>
        <p className="mt-3">
          Common presets include 4:3 traditional television, 3:2 photography,
          16:9 HD video, 16:10 computer screens, 1:1 square social, 9:16
          vertical video, 21:9 ultrawide, and cinematic scopes such as ~2.39:1
          via a custom ratio.
        </p>
      </section>

      <section id="ir-practice" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Image size converter in practice
        </h2>
        <p className="mt-3">
          Start with 1920 × 1080 (16:9). Resize to 1280 px wide:
        </p>
        <div className={formulaClass}>
          H2 = 1080 × (1280 / 1920) = {EXAMPLES.h2_from_1280}
          <br />
          Final size: 1280 × {EXAMPLES.h2_from_1280} px (still 16:9)
        </div>
        <p className="mt-3">
          Or reduce by 20% with a shared scale factor:
        </p>
        <div className={formulaClass}>
          W2 = 1920 × 0.8 = {EXAMPLES.w2_pct20}
          <br />
          H2 = 1080 × 0.8 = {EXAMPLES.h2_pct20}
          <br />
          Final size: {EXAMPLES.w2_pct20} × {EXAMPLES.h2_pct20} px
        </div>
        <p className="mt-3">
          Proportional resizing keeps subjects from looking stretched. If you
          force a different ratio without cropping, the image will distort.
        </p>
        <div className={calloutClass}>
          Related tools:{' '}
          {related.map((item, i) => (
            <span key={item.slug}>
              {i > 0 ? ' · ' : null}
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </span>
          ))}
        </div>
      </section>

      <section id="ir-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...IR_FAQS]} />
        </div>
      </section>
    </div>
  );
}
