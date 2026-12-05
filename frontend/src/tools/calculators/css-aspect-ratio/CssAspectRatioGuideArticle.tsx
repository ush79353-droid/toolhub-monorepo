import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CSS_AR_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const codeBlock =
  'mt-3 overflow-x-auto rounded-lg bg-slate-900 px-4 py-3 text-sm text-slate-100';

export function CssAspectRatioGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The CSS Aspect Ratio Calculator helps you pick a width:height pair for
          responsive layouts. Use a preset such as 16:9, enter one dimension,
          and get the matching side—or choose Custom for your own ratio. The
          result maps cleanly to the CSS <code>aspect-ratio</code> property.
        </p>
      </section>

      <section id="what-is-aspect-ratio-css" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is aspect ratio CSS?
        </h2>
        <p className="mt-3 text-muted-foreground">
          CSS controls presentation on the web. An aspect ratio is the
          proportional relationship between width and height. Modern CSS exposes
          this with the <code>aspect-ratio</code> property so containers keep
          proportions as they resize—useful for responsive images, video
          embeds, product cards, and media layouts.
        </p>
        <pre className={codeBlock}>
          <code>{`.video-container {\n  aspect-ratio: 16 / 9;\n}`}</code>
        </pre>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate CSS image aspect ratio? CSS aspect ratio calculation
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Determine width and height (for example 16 and 9).</li>
          <li>
            Compute Aspect Ratio = Width ÷ Height (and simplify when needed).
          </li>
          <li>Compare with common presets such as 16:9, 16:10, 4:3, or 1:1.</li>
          <li>Apply the ratio in CSS.</li>
        </ol>
        <div className={formulaBox}>
          <p>Aspect Ratio = Width ÷ Height</p>
          <p>Height = Width × (RatioHeight ÷ RatioWidth)</p>
          <p>Width = Height × (RatioWidth ÷ RatioHeight)</p>
        </div>
        <pre className={codeBlock}>
          <code>{`.image {\n  aspect-ratio: 16 / 9;\n  width: 100%;\n  height: auto;\n}`}</code>
        </pre>
        <div className={calloutClass}>
          Example: 1920 × 1080 simplifies to 16:9; 1600 × 1200 simplifies to
          4:3; 1500 × 1000 simplifies to 3:2.
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other aspect ratio related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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

      <section id="css-aspect-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...CSS_AR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
