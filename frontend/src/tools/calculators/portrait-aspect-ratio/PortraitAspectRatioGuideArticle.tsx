import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PORTRAIT_AR_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function PortraitAspectRatioGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Use this Portrait Aspect Ratio Calculator to resize images or videos
          to match portrait dimensions for your project. Choose a predefined
          aspect ratio, enter width or height, and calculate the matching side
          while keeping proportions.
        </p>
      </section>

      <section id="what-is-portrait-aspect" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the aspect ratio of a portrait photo or a video?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Aspect ratio is the relationship between width and height. Portrait
          formats are vertically oriented and common for portrait photography,
          mobile photos, Instagram Stories, TikTok, YouTube Shorts, vertical
          video, and smartphone wallpapers.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">9:16</strong> — tall vertical video
          </li>
          <li>
            <strong className="text-accent">2:3</strong> — classic portrait still
          </li>
          <li>
            <strong className="text-accent">4:5</strong> — social portrait crop
          </li>
          <li>
            <strong className="text-accent">3:2</strong> — landscape (included
            as a reference option)
          </li>
        </ul>
        <div className={calloutClass}>
          3:2 is wider than it is tall. The other presets on this calculator are
          portrait-oriented (height greater than width).
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate portrait aspect ratio?
        </h2>
        <div className={formulaBox}>
          <p>Aspect Ratio = Width ÷ Height</p>
          <p>For A:B, Width / Height = A / B</p>
          <p>Height = Width × (B ÷ A)</p>
          <p>Width = Height × (A ÷ B)</p>
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">9:16:</strong> width 1080 → height
            1920
          </li>
          <li>
            <strong className="text-accent">2:3:</strong> height 1500 → width
            1000
          </li>
          <li>
            <strong className="text-accent">4:5:</strong> width 1080 → height
            1350
          </li>
          <li>
            <strong className="text-accent">3:2:</strong> width 1200 → height
            800
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Enter one side in the calculator to fill the other automatically.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other related tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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

      <section id="portrait-aspect-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PORTRAIT_AR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
