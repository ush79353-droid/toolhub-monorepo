import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { UI_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function UnionIntersectionGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ui-symbols" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Union and intersection of sets and their symbols
        </h2>
        <p className="mt-3">
          A set is a collection of distinct elements. Order does not matter.
          Union (∪) combines elements; intersection (∩) keeps shared ones;
          − is difference; △ is symmetric difference; ∅ is empty; U is the
          universal set.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          A = {'{1, 2, 3, 4}'} · B = {'{3, 4, 5, 6}'}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="ui-vs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Union vs. intersection
        </h2>
        <p className="mt-3">
          Union lists every unique element from either set. Intersection keeps
          only elements that appear in both.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          A ∪ B = {'{1, 2, 3, 4, 5, 6}'} · A ∩ B = {'{3, 4}'}
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-medium">Feature</th>
                <th className="py-2 pr-3 font-medium">Union</th>
                <th className="py-2 font-medium">Intersection</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/60">
                <td className="py-1.5 pr-3">Symbol</td>
                <td className="py-1.5 pr-3">∪</td>
                <td className="py-1.5">∩</td>
              </tr>
              <tr className="border-b border-border/60">
                <td className="py-1.5 pr-3">Meaning</td>
                <td className="py-1.5 pr-3">All unique elements</td>
                <td className="py-1.5">Common elements</td>
              </tr>
              <tr className="border-b border-border/60">
                <td className="py-1.5 pr-3">Empty set</td>
                <td className="py-1.5 pr-3">A ∪ ∅ = A</td>
                <td className="py-1.5">A ∩ ∅ = ∅</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="ui-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of union and intersection
        </h2>
        <p className="mt-3">
          For A = {'{1, 2, 3, 4}'} and B = {'{3, 4, 5, 6}'}:
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          A ∪ B = {'{1, 2, 3, 4, 5, 6}'} · A ∩ B = {'{3, 4}'}
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Disjoint sets share nothing (A ∩ B = ∅). Identical sets satisfy
          A ∪ B = A ∩ B = A.
        </p>
      </section>

      <section id="ui-difference" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is set difference?
        </h2>
        <p className="mt-3">
          A − B keeps elements in A that are not in B. Difference is not
          commutative: A − B and B − A usually differ.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          A − B = {'{1, 2}'} · B − A = {'{5, 6}'}
        </div>
      </section>

      <section id="ui-symmetric" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is symmetric difference?
        </h2>
        <p className="mt-3">
          Symmetric difference holds elements in exactly one of the two sets:
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          A △ B = (A − B) ∪ (B − A)
        </div>
      </section>

      <section id="ui-complement" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the complement of a set?
        </h2>
        <p className="mt-3">
          Complements need a universal set U that contains A. Then Aᶜ = U − A.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          U = {'{1…6}'}, A = {'{1, 2, 3}'} → Aᶜ = {'{4, 5, 6}'}
        </div>
      </section>

      <section id="ui-venn" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Understanding union and intersection using Venn diagrams
        </h2>
        <p className="mt-3">
          Circles represent sets. The overlap is the intersection; both circles
          together are the union; exclusive lobes are differences; the area in
          U outside A is the complement.
        </p>
      </section>

      <section id="ui-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this union and intersection calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter Set A (and Set B when needed).</li>
          <li>Add more sets for multi-set union or intersection.</li>
          <li>Choose the operation.</li>
          <li>Enter U for complements.</li>
          <li>Review the result, Venn regions, steps, and cardinality.</li>
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="ui-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...UI_FAQS]} />
        </div>
      </section>
    </div>
  );
}
