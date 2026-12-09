import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DV_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function DirectVariationGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="dv-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Direct variation of two variables
        </h2>
        <p className="mt-3">
          Direct variation means one variable changes in proportion to another.
          Writing y ∝ x and introducing the constant k gives y = kx. The graph
          is a straight line through the origin with slope k.
        </p>
        <div className={`mt-4 ${formulaClass}`}>y = kx</div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="dv-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of direct variation
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Ohm&apos;s law with fixed R: V = IR (voltage ∝ current).
          </li>
          <li>
            Newton&apos;s second law with fixed mass: F = ma (force ∝
            acceleration).
          </li>
        </ul>
        <p className={`mt-4 ${calloutClass}`}>
          Worked: k=5, x=4 → y=20 · y=36, k=6 → x=6 · y=45, x=9 → k=5 · k=−3,
          x=4 → y=−12.
        </p>
      </section>

      <section id="dv-k" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do you find the constant of variation?
        </h2>
        <div className={`mt-4 ${formulaClass}`}>k = y / x (x ≠ 0)</div>
        <p className="mt-3">
          Example: y = 24, x = 6 → k = 4. The same k holds for every pair on the
          same direct-variation line.
        </p>
      </section>

      <section id="dv-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Using this direct variation calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter any two of y, x, and k.</li>
          <li>Leave the unknown blank.</li>
          <li>Read the solved value, equation, steps, and graph.</li>
        </ol>
      </section>

      <section id="dv-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...DV_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/percentage-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Percentage Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/slope-percentage-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Slope Percentage Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/diamond-problem-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Diamond Problem Calculator
            </Link>
          </li>
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
