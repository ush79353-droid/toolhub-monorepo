import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'tree-diameter-calculator', label: 'Tree Diameter Calculator' },
  { slug: 'tree-age-calculator', label: 'Tree Age Calculator' },
  { slug: 'tree-height-calculator', label: 'Tree Height Calculator' },
] as const;

export function BasalAreaGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Basal area is the cross-sectional area of a trunk at breast height.
          Enter DBH in centimetres to get basal area in square metres for one
          or many equal-sized trees.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose one tree or more than one tree.</li>
          <li>Enter DBH in cm (and tree count if multiple).</li>
          <li>Read basal area in m² (per tree and total when multiple).</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          BA (m²) = π × (DBH_cm / 200)² = 0.00007854 × DBH_cm²
        </div>
        <div className={calloutClass}>
          Example: DBH 40 cm → radius 0.2 m → BA ≈ 0.1257 m².
        </div>
        <div className={warnClass}>
          Breast-height convention differs by country (~1.3 m vs 4.5 ft).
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
