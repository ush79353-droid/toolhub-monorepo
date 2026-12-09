import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PS_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-border bg-muted/20 px-4 py-3 font-medium tabular-nums text-accent';
const amberClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function PowerSetGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ps-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          A power set is the collection of all subsets of a set, including the
          empty set and the set itself. Enter comma-separated elements to list
          every subset and compute |𝒫(A)| = 2ⁿ.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="ps-sets" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Sets and subsets: notation and definition
        </h2>
        <p className="mt-3">
          A set is a collection of distinct elements. B ⊆ A means every element
          of B also belongs to A.
        </p>
        <div className={`mt-4 ${formulaClass}`}>A = {'{1, 2, 3}'}</div>
        <p className={`mt-4 ${calloutClass}`}>
          The empty set ∅ is a subset of every set, and every set is a subset of
          itself.
        </p>
      </section>

      <section id="ps-definition" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a power set? Definition
        </h2>
        <div className={`mt-4 ${amberClass}`}>
          𝒫(A) = {'{B | B ⊆ A}'}
        </div>
        <p className="mt-3">
          𝒫(A) always contains ∅, every singleton, every larger combination, and
          A itself.
        </p>
      </section>

      <section id="ps-cardinality" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          The cardinality of a power set
        </h2>
        <div className={`mt-4 ${amberClass}`}>|𝒫(A)| = 2^|A|</div>
        <p className="mt-3">
          Each element is included or excluded independently, so n elements give
          2ⁿ subsets.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4 font-medium">|A|</th>
                <th className="py-2 font-medium">|𝒫(A)|</th>
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <tr key={n} className="border-b border-border/60">
                  <td className="py-1.5 pr-4 tabular-nums">{n}</td>
                  <td className="py-1.5 tabular-nums">{2 ** n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ps-subset-sizes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Number of elements in subsets
        </h2>
        <p className="mt-3">
          The number of k-element subsets of an n-element set is C(n, k). For A
          = {'{1, 2, 3}'}: 1 + 3 + 3 + 1 = 8 = 2³.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          C(n, k) = n! / (k!(n − k)!)
        </div>
      </section>

      <section id="ps-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Example: using the power set calculator
        </h2>
        <p className="mt-3">
          Input 1, 2, 3 → |A| = 3 → |𝒫(A)| = 8. The calculator lists ∅,{' '}
          {'{1}'}, {'{2}'}, {'{3}'}, {'{1, 2}'}, {'{1, 3}'}, {'{2, 3}'}, and{' '}
          {'{1, 2, 3}'}.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          𝒫({'{1, 2, 3}'}) has 8 subsets
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="ps-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PS_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/binomial-coefficient-calculator"
            >
              Binomial Coefficient Calculator
            </Link>
          </li>
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/descartes-rule-of-signs-calculator"
            >
              Descartes&apos; Rule of Signs Calculator
            </Link>
          </li>
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/perfect-square-trinomial-calculator"
            >
              Perfect Square Trinomial Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
