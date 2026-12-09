import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { QQ_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-border bg-muted/20 px-4 py-3 font-medium tabular-nums text-accent';
const amberClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function QuaternionGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="qq-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          Quaternions are four-dimensional hypercomplex numbers used in
          mathematics, graphics, robotics, and aerospace for 3D orientation.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="qq-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a quaternion?
        </h2>
        <div className={`mt-4 ${amberClass}`}>q = a + bi + cj + dk</div>
        <p className="mt-3">
          With i² = j² = k² = −1 and ij = k, jk = i, ki = j (opposites reverse
          sign).
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          Quaternion multiplication is noncommutative: pq and qp can differ.
        </p>
      </section>

      <section id="qq-ops" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Addition and subtraction
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          q₁ + q₂ = (a+e) + (b+f)i + (c+g)j + (d+h)k
        </div>
      </section>

      <section id="qq-multiply" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Multiplication of quaternions
        </h2>
        <div className={`mt-4 ${amberClass}`}>
          Real = ae − bf − cg − dh; i = af + be + ch − dg; …
        </div>
        <p className="mt-3">
          Example: (1+i)(1+j) = 1 + i + j + k.
        </p>
      </section>

      <section id="qq-norm" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Conjugate, magnitude, inverse
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          q̄ = a − bi − cj − dk · |q| = √(a²+b²+c²+d²) · q⁻¹ = q̄/|q|²
        </div>
        <p className="mt-3">
          Division uses the right quotient q₁/q₂ = q₁ q₂⁻¹.
        </p>
      </section>

      <section id="qq-rotate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Quaternions and 3D rotations
        </h2>
        <div className={`mt-4 ${amberClass}`}>
          q = cos(θ/2) + sin(θ/2)(ux + vy + wz)
        </div>
        <p className="mt-3">
          Rotate a vector with v′ = q v q⁻¹. Unit quaternions q and −q encode
          the same rotation.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="qq-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...QQ_FAQS]} />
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
              href="/tools/complex-number-calculator"
            >
              Complex Number Calculator
            </Link>
          </li>
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/quadratic-formula-calculator"
            >
              Quadratic Formula Calculator
            </Link>
          </li>
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/multiplying-polynomials-calculator"
            >
              Multiplying Polynomials Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
