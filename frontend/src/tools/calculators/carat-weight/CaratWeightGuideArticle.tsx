import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CW_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function CaratWeightGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Carat Weight Calculator estimates diamond mass from shape and
          millimeter dimensions. Carat is a unit of mass (not of face-up size):
          two stones with the same diameter can weigh differently if depth or
          cut proportions change. Use this tool for approximate planning—not as
          a substitute for a laboratory weigh-in.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this carat weight calculator for diamonds
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the diamond shape.</li>
          <li>
            For round stones, enter average diameter. For fancy shapes, enter
            length and width.
          </li>
          <li>Enter total depth.</li>
          <li>
            Optionally open Adjustments for girdle thickness, culet size, or a
            correction factor.
          </li>
          <li>Read estimated carat weight and grams.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Round stones use diameter² × depth × 0.0061. Fancy shapes use length ×
          width × depth × a shape-specific coefficient (for example oval
          0.0062).
        </p>
        <div className={calloutClass}>
          <p className="font-medium">
            Do you need to know the math behind this tool?
          </p>
          <p className="mt-2">
            Related catalog tools:{' '}
            <Link
              href="/tools/diamond-weight-calculator"
              className="text-primary hover:underline"
            >
              Diamond Weight Calculator
            </Link>{' '}
            and{' '}
            <Link
              href="/tools/diamond-carat-calculator"
              className="text-primary hover:underline"
            >
              Diamond Carat Calculator
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="carat-to-gram" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Carat-to-gram conversion
        </h2>
        <p className="mt-3 text-muted-foreground">
          One carat equals exactly 0.2 grams (200 milligrams). Carat measures
          gemstone mass, not how large a diamond looks face-up.
        </p>
        <div className={formulaBox}>
          <p>Grams = Carats × 0.2</p>
          <p>Carats = Grams × 5</p>
          <p>2 ct = 0.4 g · 3 ct = 0.6 g · 24 ct = 4.8 g</p>
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/mm-to-carat-conversion"
              className="text-primary hover:underline"
            >
              mm to carat conversion
            </Link>
          </li>
          <li>
            <Link
              href="/tools/diamond-carat-calculator"
              className="text-primary hover:underline"
            >
              Diamond Carat Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/diamond-weight-calculator"
              className="text-primary hover:underline"
            >
              Diamond Weight Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="carat-weight-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...CW_FAQS]} />
        </div>
      </section>
    </article>
  );
}
