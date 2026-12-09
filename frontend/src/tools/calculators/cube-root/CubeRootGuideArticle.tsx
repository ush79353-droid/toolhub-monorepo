import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CubeRootGraph } from './CubeRootGraph';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { CR_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

const PERFECT = Array.from({ length: 20 }, (_, i) => {
  const n = i + 1;
  return [n, n * n * n] as const;
});

export function CubeRootGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="cr-def" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Cube root definition
        </h2>
        <p className="mt-3">
          The cube root of x is the number y such that y×y×y = x.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          ∛x = y ⇔ y³ = x
          <br />
          ∛8 = 2 · ∛27 = 3 · ∛64 = 4
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="cr-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the cube root of?
        </h2>
        <p className="mt-3">
          Cube roots work for positives, negatives, zero, fractions, and
          decimals. Perfect cubes give exact integers; others are approximate
          or simplified radicals.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          ∛(−8) = −2 · ∛0 = 0 · ∛0.125 = 0.5
        </div>
      </section>

      <section id="cr-perfect" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Most common values – perfect cubes list
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[14rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-medium">n</th>
                <th className="py-2 pr-3 font-medium">n³</th>
                <th className="py-2 font-medium">−n³</th>
              </tr>
            </thead>
            <tbody>
              {PERFECT.map(([n, cube]) => (
                <tr key={n} className="border-b border-border/60">
                  <td className="py-1 pr-3 tabular-nums">{n}</td>
                  <td className="py-1 pr-3 tabular-nums">{cube}</td>
                  <td className="py-1 tabular-nums">−{cube}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Recognizing these cubes makes exact roots immediate.
        </p>
      </section>

      <section id="cr-graph" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Cube root function and graph
        </h2>
        <p className="mt-3">
          f(x) = ∛x has domain ℝ and range ℝ. It is continuous, increasing, and
          passes through the origin.
        </p>
        <div className="mt-4">
          <CubeRootGraph result={null} />
        </div>
      </section>

      <section id="cr-mental" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate cube root in your head
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Memorize common perfect cubes.</li>
          <li>Estimate between nearby cubes.</li>
          <li>Use prime factorization for simplifications.</li>
          <li>Verify by cubing the answer.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>∛1728 = 12</div>
      </section>

      <section id="cr-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do I find the cube root on a regular calculator?
        </h2>
        <div className={`mt-4 ${formulaClass}`}>∛x = x^(1/3)</div>
        <p className="mt-3 text-sm text-muted-foreground">
          Prefer a dedicated cube-root key for negative inputs.
        </p>
      </section>

      <section id="cr-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of cube root questions
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          ∛343 = 7 · ∛1000 = 10 · ∛(−216) = −6
          <br />
          ∛0.125 = 0.5 · ∛54 = 3∛2
        </div>
      </section>

      <section id="cr-roots" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Math root calculator
        </h2>
        <p className="mt-3">
          Square roots, cube roots, and nth roots differ by how many equal
          factors they reverse. Cube roots uniquely allow negative reals among
          the common school cases.
        </p>
      </section>

      <section id="cr-math" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          The mathematics of the cube root
        </h2>
        <p className="mt-3">
          Cubing and cube roots are inverse operations on ℝ. Perfect cubes and
          prime factorization unlock exact radicals.
        </p>
      </section>

      <section id="cr-using" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the cube root calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Enter the original number.</li>
          <li>Read ∛x and perfect-cube status.</li>
          <li>Check simplified radicals when shown.</li>
          <li>Expand steps and verify by cubing.</li>
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="cr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...CR_FAQS]} />
        </div>
      </section>
    </div>
  );
}
