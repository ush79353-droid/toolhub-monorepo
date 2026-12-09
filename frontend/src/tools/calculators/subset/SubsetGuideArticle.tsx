import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { SUB_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function SubsetGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="sub-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a subset of a set?
        </h2>
        <p className="mt-3">
          B is a subset of A when every element of B also belongs to A. Write
          B ⊆ A. Every set is a subset of itself, and ∅ ⊆ A for every A.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          A = {'{1, 2, 3}'} · B = {'{1, 2}'} → B ⊆ A
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="sub-proper" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a proper subset?
        </h2>
        <p className="mt-3">
          A proper subset satisfies B ⊆ A and B ≠ A. Notation: B ⊂ A. A set is
          never a proper subset of itself.
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          {'{1, 2}'} ⊂ {'{1, 2, 3}'}, but {'{1, 2, 3}'} ⊄ {'{1, 2, 3}'}.
        </p>
      </section>

      <section id="sub-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find all subsets
        </h2>
        <p className="mt-3">
          List ∅, every singleton, every larger combination, and the original
          set. Together they form the power set 𝒫(A).
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          A = {'{1, 2, 3}'} → 8 subsets · 𝒫(A) has 2³ members
        </div>
      </section>

      <section id="sub-count" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Number of subsets and proper subsets
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          Total subsets: N = 2ⁿ
          <br />
          Proper subsets: N = 2ⁿ − 1
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-medium">n</th>
                <th className="py-2 pr-3 font-medium">Subsets</th>
                <th className="py-2 font-medium">Proper</th>
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <tr key={n} className="border-b border-border/60">
                  <td className="py-1.5 pr-3 tabular-nums">{n}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{2 ** n}</td>
                  <td className="py-1.5 tabular-nums">
                    {n === 0 ? 0 : 2 ** n - 1}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="sub-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this subset calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose the calculation mode.</li>
          <li>Enter Set A (and Set B for relationship checks).</li>
          <li>Review the normalized set and results.</li>
          <li>Expand the step-by-step solution when needed.</li>
        </ol>
      </section>

      <section id="sub-rules" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Important subset rules and properties
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Reflexive: A ⊆ A</li>
          <li>Empty set: ∅ ⊆ A</li>
          <li>Transitive: A ⊆ B and B ⊆ C ⇒ A ⊆ C</li>
          <li>Proper: A ⊄ A</li>
          <li>Power set: |𝒫(A)| = 2^|A|</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="sub-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...SUB_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/power-set-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Power Set Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/permutation-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Permutation Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/combination-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Combination Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
