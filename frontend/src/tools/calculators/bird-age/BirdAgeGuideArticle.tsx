import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'cat-age-calculator', label: 'Cat Age Calculator' },
  { slug: 'dog-age-calculator', label: 'Dog Age Calculator' },
  { slug: 'hamster-age-calculator', label: 'Hamster Age Calculator' },
] as const;

export function BirdAgeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate human-year equivalents for common pet birds by comparing the
          species average lifespan to human life expectancy.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the bird species (default Parakeet / Budgie).</li>
          <li>Enter bird age or human age — the other is solved.</li>
          <li>Optionally show and edit assumed lifespans.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          human age = bird age × human lifespan / bird lifespan
        </div>
        <div className={calloutClass}>
          Budgie avg lifespan 7 yrs; 1 bird year ≈ 72.6/7 ≈ 10.4 human years.
        </div>
        <div className={warnClass}>
          Approximation only — sexual maturity and aging curves are not linear.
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
