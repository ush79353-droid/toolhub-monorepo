import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AR1610_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function AspectRatio1610GuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The 16:10 Aspect Ratio Calculator finds matching width and height for
          a widescreen frame where width ÷ height = 1.6. Use it for monitors,
          laptops, image resizing, video frames, and digital media when you
          know one side and need the other. Enter width to get height, or height
          to get width, in pixels or physical units.
        </p>
        <div className={formulaBox}>
          <p>
            16:10 = 1.6:1 (simplifies to <strong>8:5</strong>)
          </p>
        </div>
      </section>

      <section id="what-is-1610" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the 16:10 aspect ratio?
        </h2>
        <p className="mt-3 text-muted-foreground">
          16:10 is a landscape widescreen ratio: 16 units of width for every 10
          units of height. It appears on many laptop and desktop displays and
          is useful when planning image crops, UI mockups, and screen
          compatibility. Compared with 16:9 (≈1.7778), 16:10 is taller at the
          same width—more vertical workspace, slightly less “cinematic” width.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate 16:10 aspect ratio?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Decide whether width or height is known.</li>
          <li>Choose the missing dimension.</li>
          <li>Apply the matching formula below.</li>
          <li>Confirm width ÷ height equals 1.6.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Height = Width × 10/16 = Width × 0.625
          </p>
          <p>
            Width = Height × 16/10 = Height × 1.6
          </p>
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Width 1920 → height 1200 → <strong>1920 × 1200</strong>
          </li>
          <li>
            Width 1600 → height 1000 → <strong>1600 × 1000</strong>
          </li>
          <li>
            Height 900 → width 1440 → <strong>1440 × 900</strong>
          </li>
        </ul>
        <div className={calloutClass}>
          Changing the unit selector converts your numbers (for example 40 cm ≈
          15.748 in) while keeping the 16:10 relationship.
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other related tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/169-aspect-ratio-calculator"
              className="text-primary hover:underline"
            >
              16:9 Aspect Ratio Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/43-aspect-ratio-calculator"
              className="text-primary hover:underline"
            >
              4:3 Aspect Ratio Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/css-aspect-ratio-calculator"
              className="text-primary hover:underline"
            >
              CSS Aspect Ratio Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/portrait-aspect-ratio-calculator"
              className="text-primary hover:underline"
            >
              Portrait Aspect Ratio Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/pixel-aspect-ratio-calculator"
              className="text-primary hover:underline"
            >
              Pixel Aspect Ratio Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/screen-ratio-calculator"
              className="text-primary hover:underline"
            >
              Screen Ratio Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="aspect-1610-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...AR1610_FAQS]} />
        </div>
      </section>
    </article>
  );
}
