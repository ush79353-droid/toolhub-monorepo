import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { SP_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const warnClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-border bg-muted/20 px-4 py-3 font-medium tabular-nums text-accent';

export function SlopePercentageGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="sp-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          Welcome to the slope percentage calculator — a quick way to express
          steepness as a percentage for math work or reading grade signs.
        </p>
        <p className="mt-3">
          This page covers how to calculate slope percentage, how degrees relate
          to percent grade, and how to use the tool for rise/run, angle, or
          reverse solves.
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          For the slope of a line in the Cartesian plane, see related math tools
          such as the{' '}
          <Link
            href="/tools/percentage-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Percentage Calculator
          </Link>
          . A dedicated Slope Calculator may appear here when that catalog tool
          is developed.
        </p>
      </section>

      <section id="sp-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do I calculate slope percentage?
        </h2>
        <p className="mt-3">
          Slope percentage compares vertical rise with horizontal run.
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>
            Measure the rise (negative if going downhill).
          </li>
          <li>Measure the run (horizontal distance).</li>
          <li>Divide rise by run.</li>
          <li>Multiply by 100 for a percentage.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          Slope % = (Rise ÷ Run) × 100
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Example: rise 5 m, run 20 m → (5 ÷ 20) × 100 = 25%.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="sp-degrees" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Converting slope percentage to degrees
        </h2>
        <p className="mt-3">
          Percent grade and slope angle describe the same steepness differently.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          Slope % = tan(θ) × 100
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          θ is in degrees (convert to radians for most programming languages).
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          θ = arctan(Slope % ÷ 100)
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Example: 25% → arctan(0.25) ≈ 14.04°.
        </p>
      </section>

      <section id="sp-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this slope percentage calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter rise and run (with units) to get slope % and angle.</li>
          <li>Or enter an angle to get slope % and a rise-to-run ratio.</li>
          <li>Or enter slope % to get the matching angle (and missing length).</li>
          <li>Results update as soon as the inputs are valid.</li>
        </ol>
        <p className={`mt-4 ${warnClass}`}>
          Keep the angle between −90° and 90°, excluding ±90°. Slope percentage
          tends to infinity as the angle approaches vertical; at exactly ±90°
          it is undefined.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="sp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...SP_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            <Link
              href="/tools/percentage-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Percentage Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/percentage-change-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Percentage Change Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/ramp-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Ramp Slope Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
