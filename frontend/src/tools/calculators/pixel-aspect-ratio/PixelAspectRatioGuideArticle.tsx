import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PIXEL_AR_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function PixelAspectRatioGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Welcome to the Pixel Aspect Ratio Calculator, an easy-to-use tool that
          helps you calculate and adjust image and video dimensions to fit
          different aspect ratios. Enter a pixel width or height, pick a common
          display format (or a custom ratio), and get the matching whole-pixel
          side—plus the simplified width:height pair.
        </p>
      </section>

      <section id="pixel-aspect-ratio" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Pixel Aspect Ratio
        </h2>
        <p className="mt-3 text-muted-foreground">
          An aspect ratio is the proportional relationship between width and
          height. In digital imaging and video it is usually written as
          width:height, for example:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>16:9 — Widescreen / HD / FHD</li>
          <li>4:3 — Standard</li>
          <li>1:1 — Square</li>
          <li>3:2 — Photography</li>
          <li>9:16 — Vertical video</li>
          <li>4:5 — Portrait social media</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Aspect ratio affects how content appears on screens, in photography,
          social posts, and ultrawide displays. Cropping or letterboxing often
          comes from mismatched ratios between the source and the target frame.
        </p>
        <div className={calloutClass}>
          <p className="font-medium text-sky-950">PAR vs DAR</p>
          <p className="mt-1">
            <strong>Display aspect ratio (DAR)</strong> is the shape of the
            whole image or video frame. <strong>Pixel aspect ratio (PAR)</strong>{' '}
            is the shape of each individual pixel. Modern digital photos and
            most progressive HD video use square pixels (PAR 1:1), so DAR equals
            pixel width ÷ pixel height. Older SD video sometimes used non-square
            pixels; then DAR = (frame width ÷ frame height) × PAR. This
            calculator computes DAR from integer pixel dimensions assuming
            square pixels.
          </p>
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Do I Calculate Pixel Aspect Ratio?
        </h2>
        <p className="mt-3 text-muted-foreground">
          For square-pixel frames, the display aspect ratio is:
        </p>
        <div className={formulaBox}>
          <p>Aspect Ratio = Pixel Width ÷ Pixel Height</p>
          <p>Simplify with GCD(width, height)</p>
          <p>Width = Height × (RatioWidth ÷ RatioHeight)</p>
          <p>Height = Width × (RatioHeight ÷ RatioWidth)</p>
        </div>
        <p className="mt-3 text-muted-foreground">Examples:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>1920 × 1080 → GCD 120 → 16:9</li>
          <li>1280 × 720 → GCD 80 → 16:9</li>
          <li>1080 × 1080 → 1:1</li>
          <li>1024 × 768 → 4:3</li>
          <li>1500 × 1000 → 3:2</li>
          <li>1080 × 1350 → 4:5</li>
          <li>1080 × 1920 → 9:16</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          When you pick a target ratio and enter one pixel side, the calculator
          fills the other side with Math.round so dimensions stay whole pixels,
          then shows the simplified ratio of those integers so any rounding
          drift is visible.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other Related Tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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

      <section id="pixel-aspect-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PIXEL_AR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
