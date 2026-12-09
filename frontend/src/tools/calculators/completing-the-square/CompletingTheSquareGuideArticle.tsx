import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CompletingTheSquareGeometry } from './CompletingTheSquareGeometry';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { CTS_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function CompletingTheSquareGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="cts-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          Completing the square rewrites a quadratic as a perfect square plus or
          minus a constant — useful for solving equations, finding the vertex,
          and understanding parabolas.
        </p>
        <div className={`mt-4 ${formulaClass}`}>ax² + bx + c = 0</div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="cts-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How does this completing the square calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter coefficients a, b, and c (a ≠ 0).</li>
          <li>Optionally enable Complex number mode and set Precision.</li>
          <li>The tool divides by a, moves the constant, and adds (b/(2a))².</li>
          <li>It factors the perfect square and solves for x.</li>
          <li>Review roots, discriminant, and vertex form.</li>
        </ol>
      </section>

      <section id="cts-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do you complete the square: a step-by-step example
        </h2>
        <div className={`mt-4 ${formulaClass}`}>x² + 6x − 7 = 0</div>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>x² + 6x = 7</li>
          <li>(6/2)² = 9</li>
          <li>x² + 6x + 9 = 16</li>
          <li>(x + 3)² = 16</li>
          <li>x + 3 = ±4 → x = 1 or x = −7</li>
        </ol>
      </section>

      <section id="cts-special" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Special cases
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <strong>a ≠ 1:</strong> divide every term by a first (e.g. 2x² + 12x
            − 8 → x² + 6x − 4).
          </li>
          <li>
            <strong>b = 0:</strong> x² + c = 0 may be real or complex depending
            on c.
          </li>
          <li>
            <strong>D &lt; 0:</strong> no real roots; complex conjugates if
            mode is on.
          </li>
          <li>
            <strong>D = 0:</strong> one repeated root x = −b/(2a).
          </li>
        </ul>
      </section>

      <section id="cts-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Quadratic formula via completing the square
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          (x + b/(2a))² = (b² − 4ac) / (4a²)
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          x = (−b ± √(b² − 4ac)) / (2a)
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          The quadratic formula is exactly the last step of completing the
          square.
        </p>
      </section>

      <section id="cts-geometry" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Geometrical explanation of completing the square
        </h2>
        <p className="mt-3">
          Think of x² as a square and bx as a strip. Split the strip, attach
          both halves to the square, and fill the missing corner (b/2)².
        </p>
        <CompletingTheSquareGeometry className="mt-4" />
        <p className={`mt-4 ${calloutClass}`}>
          Area identity: x² + bx + (b/2)² = (x + b/2)²
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="cts-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CTS_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            <Link
              href="/tools/binomial-coefficient-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Binomial Coefficient Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/adding-and-subtracting-polynomials-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Adding and Subtracting Polynomials Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/bessel-function-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Bessel Function Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
