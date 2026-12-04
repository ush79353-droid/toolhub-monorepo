import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AR169_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function AspectRatio169GuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The 16:9 Aspect Ratio Calculator finds matching width and height for
          the widescreen frame used by most TVs, monitors, and online video.
          Enter one side to get the other so image crops, video frames, and
          display layouts stay at 16:9.
        </p>
        <div className={formulaBox}>
          <p>
            16:9 ≈ <strong>1.7778:1</strong>
          </p>
        </div>
      </section>

      <section id="what-is-169" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a 16:9 aspect ratio?
        </h2>
        <p className="mt-3 text-muted-foreground">
          16:9 means 16 units of width for every 9 units of height. It replaced
          older 4:3 television frames as the common widescreen standard for
          video production, TV screens, computer monitors, online video, and
          many digital displays. Photographers and designers use it when
          resizing images to match modern screens.
        </p>
      </section>

      <section id="tutorial" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this calculator
        </h2>
        <div className={calloutClass}>
          <p className="font-medium text-sky-950">
            No verified Omega tutorial video is published for this tool yet.
          </p>
          <p className="mt-2 text-sky-950/90">
            Use the steps in{' '}
            <a
              href="#how-to-calculate"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              How do I calculate 16:9 aspect ratio of an image?
            </a>{' '}
            or the help link on the calculator card. We do not embed a fake
            YouTube thumbnail.
          </p>
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate 16:9 aspect ratio of an image?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Determine the known width or height.</li>
          <li>Identify the missing dimension.</li>
          <li>Apply the matching formula.</li>
          <li>Confirm width ÷ height ≈ 1.7778.</li>
        </ol>
        <div className={formulaBox}>
          <p>Height = Width × 9/16</p>
          <p>Width = Height × 16/9</p>
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Full HD: 1920 → 1080 → <strong>1920 × 1080</strong>
          </li>
          <li>
            HD: 1280 → 720 → <strong>1280 × 720</strong>
          </li>
          <li>
            4K UHD: 3840 → 2160 → <strong>3840 × 2160</strong>
          </li>
          <li>
            Height 900 → width 1600 → <strong>1600 × 900</strong>
          </li>
        </ul>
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

      <section id="aspect-169-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...AR169_FAQS]} />
        </div>
      </section>
    </article>
  );
}
