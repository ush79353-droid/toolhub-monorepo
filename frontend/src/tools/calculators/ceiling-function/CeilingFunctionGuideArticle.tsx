import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CeilingFunctionGraph } from './CeilingFunctionGraph';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { CF_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function CeilingFunctionGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="cf-math" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Ceiling function in math
        </h2>
        <p className="mt-3">
          The ceiling maps a real number to the smallest integer greater than or
          equal to it. Notation ⌈x⌉. Also called the least integer function.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          ⌈x⌉ = min {'{'} n ∈ ℤ : n ≥ x {'}'}
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          ⌈2.3⌉ = 3 · ⌊2.3⌋ = 2
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Ceiling is useful in math, programming, and anytime a fractional need
          must become a sufficient whole count.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="cf-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of ceiling function computation
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          ⌈11.2⌉ = 12 · ⌈−5⌉ = −5 · ⌈−2.3⌉ = −2
          <br />
          ⌈7⌉ = 7 · ⌈4.01⌉ = 5 · ⌈−4.99⌉ = −4
        </div>
        <p className="mt-3">
          For negative decimals, ceiling moves toward +∞: −2 is greater than
          −2.3, while −3 is smaller.
        </p>
      </section>

      <section id="cf-graph" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Graph of the ceiling function
        </h2>
        <p className="mt-3">
          y = ⌈x⌉ is a step function: constant between integers, with open left
          and closed right endpoints. Discontinuous at every integer.
        </p>
        <div className="mt-4">
          <CeilingFunctionGraph result={null} />
        </div>
      </section>

      <section id="cf-properties" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Properties of the ceiling function
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          ⌈n⌉ = n (n ∈ ℤ) · x ≤ ⌈x⌉ &lt; x + 1
          <br />
          ⌈x + n⌉ = ⌈x⌉ + n · x ≤ y ⇒ ⌈x⌉ ≤ ⌈y⌉
          <br />
          ⌈x⌉ = −⌊−x⌋
        </div>
      </section>

      <section id="cf-vs-floor" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Ceiling function vs. floor function
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-medium">Input</th>
                <th className="py-2 pr-3 font-medium">Ceiling</th>
                <th className="py-2 font-medium">Floor</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['2.3', '3', '2'],
                ['5.8', '6', '5'],
                ['4', '4', '4'],
                ['−2.3', '−2', '−3'],
                ['−5.7', '−5', '−6'],
                ['0', '0', '0'],
              ].map(([x, c, f]) => (
                <tr key={x} className="border-b border-border/60">
                  <td className="py-1.5 pr-3 tabular-nums">{x}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{c}</td>
                  <td className="py-1.5 tabular-nums">{f}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="cf-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Applications of the ceiling function
        </h2>
        <p className="mt-3">
          Buses, packages, pages, resource allocation, and fixed-size groups —
          anywhere a partial unit still needs a full unit.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          ⌈53/10⌉ = ⌈5.3⌉ = 6 buses
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="cf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...CF_FAQS]} />
        </div>
      </section>
    </div>
  );
}
