import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PERT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function PertGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The PERT Calculator helps you estimate project (or activity) duration
          when times are uncertain. Enter optimistic, most probable, and
          pessimistic estimates, then optionally a desired completion time to
          review expected duration, standard deviation, Z-score, and an
          approximated on-time probability.
        </p>
      </section>

      <section id="pert-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is PERT?</h2>
        <p className="mt-3 text-muted-foreground">
          PERT stands for <strong>Program Evaluation and Review Technique</strong>.
          It combines three duration estimates into a weighted expected time and a
          simple measure of uncertainty:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Optimistic (O)</strong> — shortest
            reasonable time under favorable conditions.
          </li>
          <li>
            <strong className="text-accent">Most probable (M)</strong> — most
            realistic time under normal conditions.
          </li>
          <li>
            <strong className="text-accent">Pessimistic (P)</strong> — longest
            reasonable time under unfavorable conditions.
          </li>
        </ul>
        <div className={formulaBox}>
          <p>
            <strong>TE = (O + 4M + P) / 6</strong>
          </p>
          <p>
            <strong>SD = (P − O) / 6</strong>
          </p>
        </div>
      </section>

      <section id="pert-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does this PERT calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the optimistic estimate and unit.</li>
          <li>Enter the pessimistic estimate and unit.</li>
          <li>Enter the most probable estimate and unit.</li>
          <li>Optionally enter a desired completion time.</li>
          <li>Review the PERT estimate (TE) and standard deviation.</li>
          <li>Review Z-score and completion probability when a target is set.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Inputs in mixed units are converted to hours internally. Results are
          shown in the most probable estimate&apos;s unit. Probability uses a
          normal approximation Φ(Z); it is not a guaranteed finish date.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Z = (D − TE) / SD</strong>
          </p>
          <p>
            <strong>P(T ≤ D) = Φ(Z)</strong>
          </p>
        </div>
        <div className={calloutClass}>
          Multi-activity projects on a network need critical-path and variance
          roll-ups. This tool models a single three-point duration estimate.
        </div>
      </section>

      <section id="pert-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Example of using the PERT formula
        </h2>
        <p className="mt-3 text-muted-foreground">
          Suppose O = 5 days, M = 6 days, P = 9 days:
        </p>
        <div className={formulaBox}>
          <p>TE = (5 + 4×6 + 9) / 6 = 38 / 6 = 6.33 days</p>
          <p>SD = (9 − 5) / 6 = 0.67 days</p>
          <p>
            If D = 7 days: Z = (7 − 6.33) / 0.67 ≈ 1.00 → Φ(1) ≈ 84.13% chance of
            finishing by day 7 under the normal approximation.
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          The live calculator uses the same formulas, so interactive results stay
          consistent with this worked example.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/percentage-calculator"
              className="text-primary hover:underline"
            >
              Percentage Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/standard-deviation-calculator"
              className="text-primary hover:underline"
            >
              Standard Deviation Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="pert-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PERT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
