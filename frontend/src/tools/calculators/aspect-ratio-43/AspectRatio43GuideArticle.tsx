import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AR43_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function AspectRatio43GuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The 4:3 Aspect Ratio Calculator finds matching width and height for
          the classic fullscreen frame. Use it to resize images, match older
          video, or plan presentations that stay at 4:3—distinct from modern
          16:9 widescreen.
        </p>
        <div className={formulaBox}>
          <p>
            4:3 ≈ <strong>1.3333:1</strong>
          </p>
        </div>
      </section>

      <section id="what-is-43" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a 4:3 aspect ratio?
        </h2>
        <p className="mt-3 text-muted-foreground">
          4:3 means four units of width for every three units of height. It was
          the traditional television and computer-monitor standard (often called
          the standard or fullscreen aspect ratio) and appears in older digital
          cameras, photography crops, video production, and presentation
          displays. Widescreen 16:9 later became dominant for TVs and online
          video, but 4:3 is still useful for archival media and classic layouts.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate a 4:3 aspect ratio?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify the known width or height.</li>
          <li>Choose the dimension to calculate.</li>
          <li>Apply the matching formula.</li>
          <li>Confirm width ÷ height ≈ 1.3333.</li>
        </ol>
        <div className={formulaBox}>
          <p>Height = Width × 3/4</p>
          <p>Width = Height × 4/3</p>
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            1600 → 1200 → <strong>1600 × 1200</strong>
          </li>
          <li>
            1024 → 768 → <strong>1024 × 768</strong>
          </li>
          <li>
            800 → 600 → <strong>800 × 600</strong>
          </li>
        </ul>
        <div className={calloutClass}>
          This calculator updates the other side automatically when you enter
          width or height.
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other related tools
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

      <section id="aspect-43-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...AR43_FAQS]} />
        </div>
      </section>
    </article>
  );
}
