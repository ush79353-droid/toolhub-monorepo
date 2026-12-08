import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MODEL_NOTE } from './calculation';
import { GRADE_CURVE_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'grade-calculator', label: 'Grade Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  { slug: 'college-gpa-calculator', label: 'College GPA Calculator' },
  {
    slug: 'high-school-gpa-calculator',
    label: 'High School GPA Calculator',
  },
  {
    slug: 'gpa-calculator-pakistan',
    label: 'GPA Calculator Pakistan',
  },
] as const;

export function GradeCurveGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          Grade curving adjusts raw exam scores with a stated rule—linear maps,
          proportional ratios, statistical bell transforms, or square-root
          boosts—so instructors can respond to difficult tests while remaining
          transparent about the math.
        </p>
      </section>

      <section id="gc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a grade curve?
        </h2>
        <p className="mt-3">
          A curve remaps original marks onto a new scale using class statistics
          or a fixed transform. Common approaches here: linear rescaling, ratio
          scaling to a target high, bell-curve z-score placement, and square-root
          curving. Policies differ by instructor—never treat one method as
          universal.
        </p>
      </section>

      <section id="gc-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do I curve grades?
        </h2>
        <div className={formulaClass}>
          Linear: New = NewMin + (Old−OldMin)/(OldMax−OldMin)×(NewMax−NewMin)
        </div>
        <div className={formulaClass}>
          Ratio: New = (Old / Reference) × Target
        </div>
        <div className={formulaClass}>
          Bell: New = TargetMean + ((Old−μ)/σ)×TargetSD
        </div>
        <div className={formulaClass}>
          Square root: New = Max × √(Old / Max)
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
        <div className={calloutClass}>
          Example ratio: highest raw 80 → target 100; a 64 becomes
          (64/80)×100 = 80. Square-root example: √0.64 × 100 = 80.
        </div>
      </section>

      <section id="gc-bell" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the Bell Curve grade calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Enter each student’s raw grade (up to 30).</li>
          <li>Select Bell curve and a rescale option.</li>
          <li>Set target mean and target standard deviation.</li>
          <li>Confirm the highest possible grade.</li>
          <li>Review curved scores, means, and σ warnings if SD = 0.</li>
        </ol>
        <p className="mt-3">
          Population σ = √(Σ(x−μ)² / n). Identical grades yield σ = 0; the tool
          warns and can fall back to a mean shift instead of inventing z-scores.
        </p>
      </section>

      <section id="gc-pros" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do curved grades work? Pros and cons
        </h2>
        <p className="mt-3">
          Pros: can offset unusually hard exams, differentiate scores, and make
          class performance visible. Cons: reduces cross-section comparability,
          may heighten competition, and can misrepresent mastery if the method
          is opaque. Publish the curve before or with the exam when possible.
        </p>
      </section>

      <section id="gc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...GRADE_CURVE_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
