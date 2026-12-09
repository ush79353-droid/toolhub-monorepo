import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { SM_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function SubstitutionMethodGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="sm-systems" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are systems of linear equations?
        </h2>
        <p className="mt-3">
          A system of two linear equations in x and y asks for values that
          satisfy both equations at once.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          a₁x + b₁y = c₁
          <br />
          a₂x + b₂y = c₂
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="sm-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the substitution method?
        </h2>
        <p className="mt-3">
          Isolate one variable, substitute that expression into the other
          equation, solve for the remaining unknown, then back-substitute.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          x + y = 10 · x − y = 2 → x = 6, y = 4
        </div>
      </section>

      <section id="sm-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use our substitution method calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter coefficients for both equations.</li>
          <li>Check the live equation previews.</li>
          <li>Optionally set decimal precision.</li>
          <li>Read x, y, classification, and verification.</li>
          <li>Expand the step-by-step substitution working.</li>
        </ol>
      </section>

      <section id="sm-steps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Substitution method step-by-step
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose an equation and isolate a variable.</li>
          <li>Substitute into the other equation.</li>
          <li>Simplify and solve for one unknown.</li>
          <li>Back-substitute to find the other.</li>
          <li>Verify both original equations.</li>
        </ol>
        <p className={`mt-4 ${calloutClass}`}>
          Prefer isolating a variable whose coefficient is ±1 when possible.
        </p>
      </section>

      <section id="sm-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Substitution method examples with answers
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          3x − 4y = 8 · x + y = 4 → x = 24/7, y = 4/7
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          2x + y = 5 · x − 2y = 8 → x = 3.6, y = −2.2
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          2x + 4y = 8 · x + 2y = 4 → infinitely many solutions
        </div>
      </section>

      <section id="sm-types" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Types of solutions in a system of linear equations
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Unique: D ≠ 0 — lines intersect at one point.</li>
          <li>None: D = 0 with inconsistent constants — parallel lines.</li>
          <li>Infinite: D = Dₓ = Dᵧ = 0 — the same line.</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="sm-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...SM_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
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
          <li>
            <Link
              href="/tools/slope-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Slope Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
