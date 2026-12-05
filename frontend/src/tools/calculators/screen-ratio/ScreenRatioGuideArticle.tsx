import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SCREEN_RATIO_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function ScreenRatioGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          With this screen ratio calculator, we aim to help you figure out the
          aspect ratio for any screen size so that you can quickly resize your
          files to fit in a designated area. This article covers the definition
          of screen ratio, how to calculate it, and worked examples.
        </p>
      </section>

      <section id="what-is-screen-ratio" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is screen ratio? Screen aspect ratio
        </h2>
        <p className="mt-3 text-muted-foreground">
          Screen ratio (aspect ratio) is the proportional relationship between a
          display&apos;s width and height. It can be written as a simplified pair
          (16:9) or as a decimal (about 1.78:1). Aspect ratio shapes how content
          fits on TVs, monitors, laptops, phones, video, and presentations—it is
          not the same as diagonal screen size or pixel resolution.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>4:3 — classic standard</li>
          <li>16:9 — HD / Full HD widescreen</li>
          <li>16:10 — many laptop panels</li>
          <li>21:9 — ultrawide</li>
          <li>1:1 — square</li>
        </ul>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the screen ratio? The aspect ratio of a screen
        </h2>
        <div className={formulaBox}>
          <p>Screen Ratio = Width ÷ Height</p>
          <p>Simplify with GCD(width, height) when dimensions are integers</p>
        </div>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure or note width and height in the same unit.</li>
          <li>Divide width by height for the decimal ratio.</li>
          <li>Simplify to lowest terms (example: 16 in × 9 in → 16:9).</li>
          <li>Use the result when designing layouts or cropping media.</li>
        </ol>
        <div className={calloutClass}>
          Example: 1920 × 1080 px → GCD 120 → 16:9. Another: 2560 × 1080
          simplifies to 64:27 (near ultrawide, but not exactly 21:9).
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related screen ratio calculators
        </h2>
        <p className="mt-3 text-muted-foreground">
          Now that you understand how to calculate screen ratio, here are related
          Omega tools:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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
              href="/tools/css-aspect-ratio-calculator"
              className="text-primary hover:underline"
            >
              CSS Aspect Ratio Calculator
            </Link>
          </li>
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
              href="/tools/1610-aspect-ratio-calculator"
              className="text-primary hover:underline"
            >
              16:10 Aspect Ratio Calculator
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
        </ul>
      </section>

      <section id="screen-ratio-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...SCREEN_RATIO_FAQS]} />
        </div>
      </section>
    </article>
  );
}
