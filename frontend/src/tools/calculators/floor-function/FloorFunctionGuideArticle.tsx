import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FloorFunctionGraph } from './FloorFunctionGraph';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { FF_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function FloorFunctionGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ff-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the floor function in math?
        </h2>
        <p className="mt-3">
          The floor maps a real number to the greatest integer less than or
          equal to it. Notation ⌊x⌋ (also written [x] in some texts).
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          ⌊x⌋ = max {'{'} n ∈ ℤ : n ≤ x {'}'}
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Floor always returns an integer ≤ x. For integers, ⌊n⌋ = n.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="ff-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of floor function computation
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          ⌊21.3⌋ = 21 · ⌊7.9⌋ = 7 · ⌊−1.3⌋ = −2 · ⌊−2.8⌋ = −3
          <br />
          ⌊5⌋ = 5 · ⌊0⌋ = 0 · ⌊0.99⌋ = 0 · ⌊125.87⌋ = 125
        </div>
        <p className="mt-3">
          For −1.3, −1 is greater than −1.3, so the floor is −2.
        </p>
      </section>

      <section id="ff-properties" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Properties of the floor function
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          ⌊x⌋ ≤ x &lt; ⌊x⌋ + 1 · ⌊n⌋ = n (n ∈ ℤ)
          <br />
          ⌊x + n⌋ = ⌊x⌋ + n · ⌊⌊x⌋⌋ = ⌊x⌋
          <br />
          x ≤ y ⇒ ⌊x⌋ ≤ ⌊y⌋ · ⌊x⌋ = −⌈−x⌉
        </div>
      </section>

      <section id="ff-graph" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Graph of the floor function
        </h2>
        <p className="mt-3">
          y = ⌊x⌋ is a step function: constant on each [n, n+1), closed on the
          left and open on the right.
        </p>
        <div className="mt-4">
          <FloorFunctionGraph result={null} />
        </div>
      </section>

      <section id="ff-graph-read" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Understanding the floor function graph
        </h2>
        <p className="mt-3">
          The output stays constant between consecutive integers, then jumps at
          each integer. Discontinuous at every integer; non-decreasing overall.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          ⌊x⌋ = 2 for 2 ≤ x &lt; 3 · filled at x=2 · open at x=3
        </div>
      </section>

      <section id="ff-vs-ceil" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Difference between floor and ceiling functions
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-medium">Input</th>
                <th className="py-2 pr-3 font-medium">Floor</th>
                <th className="py-2 font-medium">Ceiling</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['2.3', '2', '3'],
                ['2.9', '2', '3'],
                ['−1.3', '−2', '−1'],
                ['−2.8', '−3', '−2'],
                ['5', '5', '5'],
                ['0', '0', '0'],
              ].map(([x, f, c]) => (
                <tr key={x} className="border-b border-border/60">
                  <td className="py-1.5 pr-3 tabular-nums">{x}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{f}</td>
                  <td className="py-1.5 tabular-nums">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={`mt-4 ${formulaClass}`}>⌊x⌋ = −⌈−x⌉</div>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="ff-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...FF_FAQS]} />
        </div>
      </section>
    </div>
  );
}
