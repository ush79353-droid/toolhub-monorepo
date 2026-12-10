import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { FLOOR_DIV_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function FloorDivisionGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="floor-div-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is floor division?
        </h2>
        <p className="mt-3">
          {
            'Floor division returns the greatest integer less than or equal to the ordinary quotient a ÷ b. It is written a // b or ⌊a / b⌋.'
          }
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          {'13 ÷ 4 = 3.25 · ⌊3.25⌋ = 3 · so 13 // 4 = 3'}
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Useful for complete groups, whole packages, and integer counts where
          partial units do not count.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="floor-div-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to perform floor division
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Identify dividend a and nonzero divisor b.</li>
          <li>Compute the ordinary quotient a ÷ b.</li>
          <li>Apply floor: q = ⌊a / b⌋.</li>
          <li>Optional remainder: r = a − q·b.</li>
          <li>Verify a = q·b + r.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          Floor ≠ truncation: ⌊−2.333…⌋ = −3, trunc(−2.333…) = −2
        </div>
      </section>

      <section id="floor-div-life" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Floor division examples in real life
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          {
            '33 // 4 = 8 (1 left) · 25 // 6 = 4 groups · 53 // 10 = 5 packs · 185 // 60 = 3 hours'
          }
        </div>
      </section>

      <section id="floor-div-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Floor division calculator formula
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          q = ⌊Dividend / Divisor⌋ · r = a − q·b · a = q·b + r
          <br />
          If b &gt; 0: 0 ≤ r &lt; b · If b &lt; 0: b &lt; r ≤ 0
        </div>
      </section>

      <section id="floor-div-langs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Floor division in Python and other languages
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Language</th>
                <th className="py-2 font-semibold">Operator / method</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Python</td>
                <td className="py-2">
                  <code>{'//'}</code> (floor)
                </td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">JavaScript</td>
                <td className="py-2">
                  <code>Math.floor(a / b)</code>
                </td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">C / C++ / Java</td>
                <td className="py-2">Integer <code>/</code> truncates toward 0</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">JS BigInt</td>
                <td className="py-2">
                  <code>/</code> truncates toward 0
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Do not assume C/C++/Java integer division floors negatives. Python{' '}
          <code>{'//'}</code> and <code>Math.floor</code> do.
        </p>
      </section>

      <section id="floor-div-neg" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Floor division with negative numbers
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          {'7//3=2 · (−7)//3=−3 · 7//(−3)=−3 · (−7)//(−3)=2'}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="floor-div-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...FLOOR_DIV_FAQS]} />
        </div>
      </section>
    </div>
  );
}
