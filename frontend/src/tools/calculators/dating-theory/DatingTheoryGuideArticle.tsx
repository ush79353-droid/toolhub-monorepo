import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnClass =
  'mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-950';

export function DatingTheoryGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Dating Theory Calculator applies the mathematical optimal stopping
          (secretary) problem to a stylized sequence of potential partners. You
          choose how large the modeled pool is and whether to use the classic
          ≈1/e exploration rule or a custom rejection threshold. The tool then
          reports the theoretical chance of selecting the single overall-best
          candidate under those assumptions.
        </p>
        <div className={warnClass}>
          This is a mathematical analogy—not a scientifically validated method
          for choosing romantic partners or predicting relationship success.
        </div>
      </section>

      <section id="dt-stopping" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the optimal stopping problem?
        </h2>
        <p className="mt-3 text-muted-foreground">
          In the classic setup there is a fixed number of candidates who arrive
          in random order. You see each one in turn, compare them only to people
          you have already met, and must decide immediately—rejected candidates
          cannot be recalled. The goal is to maximize the probability of
          selecting the overall best.
        </p>
        <div className={formulaBox}>
          <p>
            Optimal exploration count: <strong>r = ⌊n / e⌋</strong>
          </p>
          <p>
            Exact success probability:{' '}
            <strong>
              P(r,n) = (r/n) Σ<sub>k=r+1…n</sub> 1/(k−1)
            </strong>{' '}
            (for r ≥ 1)
          </p>
          <p>Large-n limit: P → 1/e ≈ 36.8%</p>
        </div>
        <div className={calloutClass}>
          Strategy sketch: reject the first r candidates to learn the
          distribution of quality, then take the first later candidate who beats
          every previous one.
        </div>
      </section>

      <section id="dt-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Dating theory calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the total number of potential candidates n.</li>
          <li>Choose automatic optimal r = ⌊n/e⌋ or a custom threshold.</li>
          <li>Use the first r candidates only for exploration.</li>
          <li>After r, consider candidates for selection.</li>
          <li>
            Select the first candidate better than all previously observed.
          </li>
          <li>Read the exact theoretical probability for that (r, n).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Limitations include mutual choice, changing preferences, and the fact
          that real dating pools are rarely fixed, fully ordered, or randomly
          shuffled.
        </p>
      </section>

      <section id="dt-soon" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          People stop searching too soon
        </h2>
        <p className="mt-3 text-muted-foreground">
          In the model, committing during the exploration window means you have
          little relative information. Stopping too early can reduce the chance
          of recognizing a later standout. That insight is about sequential
          decision structure—not a command to reject a fixed percentage of real
          dates.
        </p>
      </section>

      <section id="dt-risks" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Love is a numbers game — the risks of optimal strategy
        </h2>
        <p className="mt-3 text-muted-foreground">
          Compatibility is multidimensional. Preferences change. Relationships
          require mutual consent. Rankings are subjective. Outcomes are not
          independent random draws from a known deck. The secretary problem is a
          clean thought experiment that can illustrate exploration vs.
          commitment tradeoffs—useful mathematically, incomplete as life advice.
        </p>
      </section>

      <section id="dt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
