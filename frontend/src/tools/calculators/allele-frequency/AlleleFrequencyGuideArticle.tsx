import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'punnett-square-calculator', label: 'Punnett Square Calculator' },
  {
    slug: 'hardy-weinberg-equilibrium-calculator',
    label: 'Hardy–Weinberg Equilibrium Calculator',
  },
  {
    slug: 'dihybrid-cross-punnett-square-calculator',
    label: 'Dihybrid Cross Punnett Square Calculator',
  },
] as const;

export function AlleleFrequencyGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate healthy (p) and mutant (q) allele frequencies from how
          common an autosomal recessive disease is in a population under
          Hardy–Weinberg equilibrium.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Proportion (1 in N) or Percentage.</li>
          <li>Enter disease occurrence in the population.</li>
          <li>Read p, q, and the carrier frequency 2pq.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>q = √f &nbsp;&nbsp; p = 1 − q</div>
        <p className="mt-3 text-muted-foreground">
          For recessive disease, f = q². Genotype shares follow p² + 2pq + q² =
          1.
        </p>
        <div className={formulaClass}>p² + 2pq + q² = 1</div>
        <div className={calloutClass}>
          Example: 1 in 2,500 → f = 0.0004 → q = 0.02 → p = 0.98.
        </div>
        <div className={warnClass}>
          Population structure, selection, and non-recessive inheritance break
          this estimate. Educational use only.
        </div>

        <figure className="mt-4 rounded-xl border border-border bg-muted/20 p-4">
          <svg
            viewBox="0 0 320 130"
            className="mx-auto h-auto w-full max-w-md"
            role="img"
            aria-label="Disease frequency maps to q squared then p and q alleles"
          >
            <rect
              x="16"
              y="36"
              width="70"
              height="52"
              rx="6"
              className="fill-primary/15 stroke-primary"
              strokeWidth="2"
            />
            <text
              x="51"
              y="66"
              textAnchor="middle"
              className="fill-accent text-[11px]"
            >
              f = q²
            </text>
            <path
              d="M96 62 H140"
              className="stroke-accent"
              strokeWidth="2"
              markerEnd="url(#af-arrow)"
            />
            <rect
              x="148"
              y="36"
              width="70"
              height="52"
              rx="6"
              className="fill-sky-100 stroke-sky-600"
              strokeWidth="2"
            />
            <text
              x="183"
              y="66"
              textAnchor="middle"
              className="fill-accent text-[11px]"
            >
              q = √f
            </text>
            <path
              d="M228 62 H268"
              className="stroke-accent"
              strokeWidth="2"
              markerEnd="url(#af-arrow)"
            />
            <rect
              x="276"
              y="36"
              width="28"
              height="52"
              rx="6"
              className="fill-amber-100 stroke-amber-600"
              strokeWidth="2"
            />
            <text
              x="290"
              y="66"
              textAnchor="middle"
              className="fill-accent text-[10px]"
            >
              p
            </text>
            <defs>
              <marker
                id="af-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L6,3 L0,6 Z" className="fill-accent" />
              </marker>
            </defs>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            Prevalence → mutant allele q → healthy allele p = 1 − q.
          </figcaption>
        </figure>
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
