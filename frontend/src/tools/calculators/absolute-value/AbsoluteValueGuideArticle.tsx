import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AbsoluteValueGraph } from './AbsoluteValueGraph';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { AV_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function AbsoluteValueGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="av-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is &quot;absolute value&quot;? — definition
        </h2>
        <p className="mt-3">
          Absolute value is the distance between a number and zero on the
          number line. It does not keep a negative sign — only magnitude.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          |x| = x if x ≥ 0 · |x| = −x if x &lt; 0
        </div>
        <div className={`mt-4 ${formulaClass}`}>
          |8| = 8 · |−8| = 8 · |0| = 0 · |x| ≥ 0
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Absolute value measures magnitude, not direction. Related:{' '}
          <Link
            href="/tools/absolute-change-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Absolute Change Calculator
          </Link>{' '}
          (signed X = b − a).
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="av-useful" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Is absolute value useful?
        </h2>
        <p className="mt-3">
          Absolute value appears in distance, measurement error, statistics,
          physics, engineering, finance, and data analysis — anywhere you need
          size without sign.
        </p>
        <p className="mt-3">
          Temperature falls from 10°C to 4°C: signed change 4 − 10 = −6; magnitude
          |−6| = 6. Distance between values: |15 − 5| = 10.
        </p>
        <div className={`mt-4 ${formulaClass}`}>|a − b| = distance between a and b</div>
      </section>

      <section id="av-graphs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Absolute value functions and absolute value graphs
        </h2>
        <p className="mt-3">
          The function f(x) = |x| is piecewise and graphs as a V with vertex at
          the origin.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          f(x) = |x| = x (x ≥ 0), −x (x &lt; 0)
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <AbsoluteValueGraph kind="basic" />
          <AbsoluteValueGraph kind="vertical" />
          <AbsoluteValueGraph kind="horizontal" />
          <AbsoluteValueGraph kind="reflection" />
        </div>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
          <li>y = |x| + 2 shifts the V up by 2.</li>
          <li>y = |x − 2| shifts the V right by 2.</li>
          <li>y = −|x| reflects the V downward.</li>
        </ul>
      </section>

      <section id="av-equations" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Absolute value equations and absolute value inequalities
        </h2>
        <p className="mt-3">
          For |x| = a with a &gt; 0, solutions are x = a or x = −a.
        </p>
        <div className={`mt-4 ${formulaClass}`}>|x| = 5 ⇒ x = 5 or x = −5</div>
        <p className="mt-3">Inequalities (a &gt; 0):</p>
        <div className={`mt-3 ${formulaClass}`}>
          |x| &lt; a ⇒ −a &lt; x &lt; a
          <br />
          |x| &gt; a ⇒ x &lt; −a or x &gt; a
        </div>
        <div className={`mt-4 ${formulaClass}`}>
          |x| &lt; 3 ⇒ −3 &lt; x &lt; 3 · |x| &gt; 3 ⇒ x &lt; −3 or x &gt; 3
        </div>
      </section>

      <section id="av-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the absolute value calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter the number x.</li>
          <li>Read |x| in the result field.</li>
          <li>Review the explanation and steps.</li>
          <li>Reload or clear to start over; share if needed.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>x = −35 → |−35| = 35</div>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="av-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...AV_FAQS]} />
        </div>
      </section>
    </div>
  );
}
