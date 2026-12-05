import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateAmdahlsSpeedup,
  calculateImprovedExecutionTime,
  calculateMaximumSpeedup,
  calculateMultipleParallelizableSubtasks,
  calculatePerformanceImprovement,
  calculateSequentialOptimization,
  calculateTimeReduction,
} from './calculation';
import { AL_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const ex1 = calculateAmdahlsSpeedup(0.9, 4);
const ex2 = calculateAmdahlsSpeedup(0.8, 8);
const tNew = calculateImprovedExecutionTime(100, ex1);
const red = calculateTimeReduction(100, tNew);
const perf = calculatePerformanceImprovement(ex1);
const so = calculateSequentialOptimization({
  parallelFraction: 0.8,
  processors: 4,
  seqOptFactor: 2,
  originalTime: 100,
});
const multi = calculateMultipleParallelizableSubtasks({
  portions: [
    { p: 0.4, n: 2 },
    { p: 0.4, n: 4 },
  ],
});

export function AmdahlsLawGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Amdahl&apos;s law estimates how much faster a program can run when
          only part of its work can be parallelized. Enter the parallelizable
          fraction, processor count, and original time to see theoretical
          speedup, improved runtime, time reduction, and performance
          improvement—plus optional sequential optimization and multi-portion
          models.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/bandwidth-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/data-transfer-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Data Transfer Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/uptime-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Uptime Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/download-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Download Time Calculator
          </Link>
          .
        </div>
      </section>

      <section id="al-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is Amdahl&apos;s law and its formula?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Gene Amdahl&apos;s observation (1967) is that the sequential fraction
          of a fixed workload limits overall speedup no matter how many
          processors you add. If fraction{' '}
          <strong className="text-accent">P</strong> of the original runtime
          can run in parallel on{' '}
          <strong className="text-accent">N</strong> processors, and fraction{' '}
          <strong className="text-accent">1 − P</strong> must stay sequential,
          the theoretical speedup is:
        </p>
        <div className={formulaBox}>
          <p className="font-semibold">Amdahl&apos;s law</p>
          <p>S(N) = 1 / ((1 − P) + P / N)</p>
          <p>P = parallelizable fraction of original execution time (0–1)</p>
          <p>N = number of processors (or cores)</p>
          <p>S(N) = theoretical speedup versus the original serial run</p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Sequential fraction</p>
          <p>S<sub>f</sub> = 1 − P</p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Maximum theoretical speedup</p>
          <p>
            S<sub>max</sub> = 1 / (1 − P) when P &lt; 1 (as N → ∞)
          </p>
          <p>When P = 1, the ideal model is unbounded (∞).</p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Improved execution time</p>
          <p>T<sub>new</sub> = T<sub>original</sub> / S(N)</p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Percentage time reduction</p>
          <p>
            R = ((T<sub>original</sub> − T<sub>new</sub>) / T
            <sub>original</sub>) × 100
          </p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Performance improvement</p>
          <p>I = (S(N) − 1) × 100</p>
          <p>
            Time reduction and performance improvement are not the same
            metric—do not interchange them.
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Even a small sequential portion caps speedup: if 5% of the work is
          serial (P = 0.95), S<sub>max</sub> = 20×. Adding processors past a
          few dozen often yields little extra under this model.
        </p>
      </section>

      <section id="al-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Examples of Amdahl&apos;s law and its implications
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 1 — 90% parallel, 4 processors
        </h3>
        <p className="mt-2 text-muted-foreground">
          P = 0.9, S<sub>f</sub> = 0.1, N = 4:
        </p>
        <div className={formulaBox}>
          <p>S(4) = 1 / (0.1 + 0.9/4) = 1 / 0.325 ≈ {ex1.toPrecision(8)}×</p>
        </div>
        <p className="mt-2 text-muted-foreground">
          With T<sub>original</sub> = 100 s, improved time ≈ {tNew} s, time
          reduction ≈ {red}%, performance improvement ≈{' '}
          {Number(perf.toPrecision(8))}%.
        </p>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 2 — 80% parallel, 8 processors
        </h3>
        <div className={formulaBox}>
          <p>
            S(8) = 1 / (0.2 + 0.8/8) = 1 / 0.3 ≈ {ex2.toPrecision(8)}×
          </p>
          <p>
            S<sub>max</sub> = 1 / 0.2 ={' '}
            {calculateMaximumSpeedup(0.8)}×
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Doubling processors from 4 to 8 on an 80% parallel program moves
          speedup from about 3.33× toward 5× at the limit—not toward 8×—because
          the 20% sequential portion still runs once.
        </p>
        <div className={calloutClass}>
          Raising N never decreases theoretical speedup for a fixed P in [0, 1],
          but returns diminish quickly as S(N) approaches S<sub>max</sub>.
        </div>
      </section>

      <section id="al-multi" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Multiple parallelizable subtasks
        </h2>
        <p className="mt-3 text-muted-foreground">
          Some programs have several independent parallel sections, each with
          its own fraction P<sub>i</sub> and effective processor count N
          <sub>i</sub>. A consistent extension (assuming no overlap and
          fractions summing to 1) is:
        </p>
        <div className={formulaBox}>
          <p className="font-semibold">Multi-portion speedup</p>
          <p>
            S = 1 / (S<sub>f</sub> + Σ (P<sub>i</sub> / N<sub>i</sub>))
          </p>
          <p>
            with S<sub>f</sub> + Σ P<sub>i</sub> = 1
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: S<sub>f</sub> = 0.2, P₁ = 0.4 on N₁ = 2, P₂ = 0.4 on N₂ = 4:
        </p>
        <div className={formulaBox}>
          <p>
            denom = 0.2 + 0.4/2 + 0.4/4 = 0.5 → S = {multi.speedup}×
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Assumptions: portions do not run concurrently with each other in a
          way that changes the serial backbone; communication overhead is
          ignored; each N<sub>i</sub> is the effective concurrency for that
          portion only. Do not confuse “number of subtasks” with the main
          processor count N in the classic formula.
        </p>
      </section>

      <section id="al-seq-opt" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Optimization of the sequential part
        </h2>
        <p className="mt-3 text-muted-foreground">
          Speeding up the sequential fraction by factor K (better algorithms,
          vectorization of serial code, faster single-thread performance) can
          beat adding more cores when P is already high:
        </p>
        <div className={formulaBox}>
          <p className="font-semibold">Sequential optimization</p>
          <p>
            T<sub>new</sub> = T₀ × ((1 − P) / K + P / N)
          </p>
          <p>Overall speedup = T₀ / T<sub>new</sub></p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: P = 0.8, K = 2, N = 4, T₀ = 100 s → normalized time = 0.1 +
          0.2 = 0.3 → T<sub>new</sub> = {so.improvedTime} s, speedup ≈{' '}
          {so.speedup.toPrecision(8)}×.
        </p>
      </section>

      <section id="al-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Applications and limitations of Amdahl&apos;s law
        </h2>
        <p className="mt-3 text-muted-foreground">
          Practitioners use Amdahl&apos;s law for CPU and multicore sizing,
          parallel software planning, server workload estimates, scientific
          computing scaling studies, and performance benchmarking goals.
        </p>
        <p className="mt-3 text-muted-foreground">
          Limitations of the basic model:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Assumes a fixed workload (not Gustafson&apos;s scaled workload).</li>
          <li>Ignores communication and synchronization overhead.</li>
          <li>Does not model memory-bandwidth or cache contention.</li>
          <li>Assumes perfect, even work distribution across processors.</li>
          <li>Hardware limits and OS scheduling can reduce real speedup.</li>
        </ul>
        <div className={calloutClass}>
          Treat calculator outputs as theoretical upper bounds for education
          and planning—not as a guarantee of measured wall-clock improvement.
        </div>
      </section>

      <section id="al-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
