import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { SOE_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function SystemOfEquationsGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="soe-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a system of equations?
        </h2>
        <p className="mt-3">
          A system of equations is a set of equations that share the same
          unknowns. A solution must satisfy every equation at once.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          a₁x + b₁y = c₁
          <br />
          a₂x + b₂y = c₂
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="soe-types" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Types of systems of equations
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Consistent independent — exactly one solution.</li>
          <li>Consistent dependent — infinitely many solutions.</li>
          <li>Inconsistent — no solution.</li>
        </ul>
        <p className={`mt-4 ${calloutClass}`}>
          For 2×2 systems, D ≠ 0 means unique; D = 0 with matching constants
          means infinite; otherwise none.
        </p>
      </section>

      <section id="soe-methods" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to solve systems of equations
        </h2>
        <p className="mt-3">
          Use substitution, elimination, matrix / Cramer methods, or Gaussian
          elimination. Automatic mode picks a convenient approach for 2×2
          systems; 3×3 systems use Gaussian elimination.
        </p>
      </section>

      <section id="soe-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use our system of equations calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose 2 or 3 variables in advanced settings.</li>
          <li>Enter all coefficients and check the preview.</li>
          <li>Pick a method or leave Automatic.</li>
          <li>Review values, verification, graph (2×2), and steps.</li>
        </ol>
      </section>

      <section id="soe-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of systems of equations
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          x + y = 10 · x − y = 2 → x = 6, y = 4
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          2x + 3y = 13 · x − y = 1 → x = 16/5, y = 11/5
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          x + y + z = 6 · 2x − y + z = 3 · x + 2y − z = 2 → (1, 2, 3)
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="soe-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...SOE_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/substitution-method-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Substitution Method Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/elimination-method-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Elimination Method Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/quadratic-formula-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Quadratic Formula Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
