import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { EM_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function EliminationMethodGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="em-systems" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are systems of linear equations?
        </h2>
        <p className="mt-3">
          A two-variable system is a pair of linear equations in the same
          unknowns x and y. The solution is any ordered pair that satisfies both
          at once.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          a₁x + b₁y = c₁
          <br />
          a₂x + b₂y = c₂
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Geometrically: intersecting lines (one solution), coincident lines
          (infinitely many), or parallel lines (none).
        </p>
      </section>

      <section id="em-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the elimination method in math?
        </h2>
        <p className="mt-3">
          Elimination removes one variable by scaling equations so that
          coefficients match in magnitude, then adding or subtracting. Solve for
          the remaining variable and substitute back.
        </p>
      </section>

      <section id="em-steps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Elimination method system of equations steps
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Write both equations in standard form.</li>
          <li>Choose the variable to eliminate.</li>
          <li>Multiply so those coefficients become opposite (or equal).</li>
          <li>Add or subtract to cancel that variable.</li>
          <li>Solve for the remaining unknown.</li>
          <li>Substitute into an original equation.</li>
          <li>Verify in both equations.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          Δ = a₁b₂ − a₂b₁ · x = Δx/Δ · y = Δy/Δ (when Δ ≠ 0)
        </div>
      </section>

      <section id="em-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the elimination method calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter a₁, b₁, c₁ for the first equation.</li>
          <li>Enter a₂, b₂, c₂ for the second.</li>
          <li>Pick Eliminate x, Eliminate y, or Automatic.</li>
          <li>Read the solution type, (x, y), graph, and steps.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="em-solve" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to solve with the elimination method?
        </h2>
        <p className="mt-3">
          Example: 2x + 3y = 12 and 3x + 2y = 13. Multiply the first by 3 and
          the second by −2, add to get 5y = 10 → y = 2, then x = 3. Solution
          (3, 2).
        </p>
      </section>

      <section id="em-special" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the elimination method in special situations?
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Opposite coefficients — add directly.</li>
          <li>Equal coefficients — subtract.</li>
          <li>Otherwise multiply to create opposites, then add.</li>
        </ul>
      </section>

      <section id="em-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Elimination method system of equations examples
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>x + y = 10, x − y = 2 → (6, 4)</li>
          <li>2x + 3y = 12, 3x + 2y = 13 → (3, 2)</li>
          <li>2x − y = 5, x + y = 4 → (3, 1)</li>
          <li>x + y = 5, 2x + 2y = 10 → infinitely many</li>
          <li>x + y = 4, x + y = 8 → no solution</li>
        </ul>
      </section>

      <section id="em-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...EM_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/discriminant-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Discriminant Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/reduced-row-echelon-form-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              RREF Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/completing-the-square-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Completing the Square Calculator
            </Link>
          </li>
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
