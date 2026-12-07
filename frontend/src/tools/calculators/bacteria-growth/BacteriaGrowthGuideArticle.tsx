import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  {
    slug: 'cell-doubling-time-calculator',
    label: 'Cell Doubling Time Calculator',
  },
  { slug: 'log-reduction-calculator', label: 'Log Reduction Calculator' },
  {
    slug: 'allele-frequency-calculator',
    label: 'Allele Frequency Calculator',
  },
] as const;

export function BacteriaGrowthGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Model exponential-phase bacterial growth: relate initial and final
          counts, elapsed hours, continuous growth rate, and doubling
          (generation) time.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter any three linked values (counts, time, rate, or Td).</li>
          <li>Read the solved remaining fields.</li>
          <li>Use hours consistently for time and doubling time.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>N(t) = N(0)·e^(r·t)</div>
        <div className={formulaClass}>r = ln(N(t)/N(0)) / t</div>
        <div className={formulaClass}>Td = ln(2) / r</div>
        <div className={calloutClass}>
          Example: N(0)=100, N(t)=200, t=5 h → r=ln(2)/5, Td=5 h.
        </div>
        <div className={warnClass}>
          Negative r (decay) yields no positive doubling time.
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related tools</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
