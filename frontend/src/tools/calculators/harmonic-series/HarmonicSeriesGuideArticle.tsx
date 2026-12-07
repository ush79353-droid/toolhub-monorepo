import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, HS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function HarmonicSeriesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The harmonic series is the sum of reciprocal positive integers. This
          calculator computes finite partial sums, harmonic numbers, generalized
          and alternating variants, and shows how those finite results relate to
          infinite-series convergence.
        </p>
      </section>

      <section id="hs-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a harmonic series?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The name “harmonic” comes from musical harmonics: string lengths in the
          ratios 1, 1/2, 1/3, … produce related pitches. Mathematically, the
          infinite harmonic series is
        </p>
        <div className={tipClass}>
          <p className="font-mono text-sm">Σ_{'{n=1}'}^∞ 1/n</p>
          <p className="mt-2 font-mono text-sm">
            H_n = 1 + 1/2 + 1/3 + … + 1/n
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Terms approach zero, but that is not enough for convergence: the
          infinite series still diverges. Finite H_n values are partial sums, not
          an infinite total.
        </p>
        <div className={calloutClass}>
          Never treat a finite calculator result as the sum of the infinite
          standard harmonic series.
        </div>
      </section>

      <section id="hs-number" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a harmonic number?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The nth harmonic number is the partial sum of the first n reciprocal
          integers:
        </p>
        <div className={tipClass}>
          <p className="font-mono text-sm">H_n = Σ_{'{k=1}'}^n 1/k</p>
        </div>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>H_1 = 1</li>
          <li>H_2 = 1 + 1/2 = 1.5</li>
          <li>H_3 = 1 + 1/2 + 1/3</li>
          <li>H_4 = 1 + 1/2 + 1/3 + 1/4</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Harmonic numbers grow slowly—approximately ln(n) + γ for large n.
        </p>
      </section>

      <section id="hs-alt" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          A few words on alternating and generalized harmonic series
        </h2>
        <p className="mt-3 text-muted-foreground">
          The alternating harmonic series flips signs:
        </p>
        <div className={tipClass}>
          <p className="font-mono text-sm">1 − 1/2 + 1/3 − 1/4 + …</p>
          <p className="mt-2 text-sm">
            Infinite sum = ln(2) ≈ {EXAMPLES.ln2Label} (conditional convergence).
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Generalized harmonic numbers insert an exponent p:
        </p>
        <div className={calloutClass}>
          <p className="font-mono text-sm">H_{'{n,p}'} = Σ 1/k^p</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            <li>p = 1 → standard harmonic (divergent infinite series)</li>
            <li>p &gt; 1 → convergent p-series</li>
            <li>0 &lt; p ≤ 1 → divergent positive infinite series</li>
          </ul>
        </div>
      </section>

      <section id="hs-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Where do we calculate the harmonic series?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Harmonic numbers appear in calculus teaching, number theory, asymptotic
          analysis, and algorithm analysis (for example, expected cost of some
          search or insertion processes scales with H_n). Engineers and
          scientists also meet reciprocal sums when discretizing continuous
          models. Always match the finite sum you need to the infinite-series
          story you claim.
        </p>
      </section>

      <section id="hs-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Harmonic series formula
        </h2>
        <div className={tipClass}>
          <p className="font-mono text-sm">H_n = Σ_{'{k=1}'}^n 1/k</p>
          <p className="mt-2 font-mono text-sm">
            H_{'{n,p}'} = Σ_{'{k=1}'}^n 1/k^p
          </p>
          <p className="mt-2 font-mono text-sm">
            A_n = Σ_{'{k=1}'}^n (-1)^{'{k+1}'}/k
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Here n is the last index of a finite sum, k runs through integers, and
          p is the generalized exponent. Infinite limits exist only for certain
          families (e.g. alternating → ln(2), p-series with p &gt; 1).
        </p>
      </section>

      <section id="hs-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Examples of harmonic series calculations
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 1: H_5
        </h3>
        <p className="mt-2 font-mono text-sm text-muted-foreground">
          H_5 = 1 + 1/2 + 1/3 + 1/4 + 1/5 ≈ {EXAMPLES.H5Label}
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 2: H_10
        </h3>
        <p className="mt-2 font-mono text-sm text-muted-foreground">
          H_10 ≈ {EXAMPLES.H10Label}
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 3: H_{'{3,2}'}
        </h3>
        <p className="mt-2 font-mono text-sm text-muted-foreground">
          1 + 1/4 + 1/9 ≈ {EXAMPLES.H32Label}
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 4: A_4
        </h3>
        <p className="mt-2 font-mono text-sm text-muted-foreground">
          1 − 1/2 + 1/3 − 1/4 ≈ {EXAMPLES.A4Label}
        </p>
        <p className="mt-3 text-muted-foreground">
          A_4 is not ln(2); larger alternating partial sums approach{' '}
          {EXAMPLES.ln2Label}.
        </p>
      </section>

      <section id="hs-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our harmonic series calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the calculation type.</li>
          <li>Enter the starting term (or n for H_n / single terms).</li>
          <li>Enter the number of terms when building a custom range.</li>
          <li>Choose standard, generalized, or alternating series.</li>
          <li>Enter exponent p for generalized series.</li>
          <li>Choose decimal precision for display.</li>
          <li>Read the partial sum, expansion, and convergence note.</li>
          <li>Inspect the dynamic term table.</li>
        </ol>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <div className="mt-3 flex flex-wrap gap-x-1 gap-y-2 text-sm text-muted-foreground">
          <Link
            href="/tools/sequence-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Sequence Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/arithmetic-sequence-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Arithmetic Sequence Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/geometric-sequence-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Geometric Sequence Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/scientific-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Scientific Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/percentage-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Percentage Calculator
          </Link>
        </div>
      </section>

      <section id="hs-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...HS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
