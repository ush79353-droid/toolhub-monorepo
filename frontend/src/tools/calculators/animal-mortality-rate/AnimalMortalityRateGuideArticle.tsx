import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'cattle-per-acre-calculator', label: 'Cattle Per Acre Calculator' },
  { slug: 'fcr-calculator', label: 'FCR Calculator' },
  { slug: 'livestock-fence-calculator', label: 'Livestock Fence Calculator' },
] as const;

export function AnimalMortalityRateGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Turn opening stock, births, sales, and closing counts into deaths,
          mortality rate, cumulative mortality, and optional disease case
          fatality for a growing cycle.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter opening stock, newborns, animals sold, and closing stock.</li>
          <li>Read available stock, deaths, mortality %, and cumulative mortality.</li>
          <li>Optionally enter disease cases and disease deaths for case mortality %.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>
          deaths = opening + newborns − sold − closing
        </div>
        <div className={formulaClass}>
          mortality% = deaths / (opening + newborns) × 100
        </div>
        <div className={formulaClass}>cumulative = deaths / closing</div>
        <div className={formulaClass}>
          case% = disease deaths / disease cases × 100
        </div>
        <div className={calloutClass}>
          Example: 200 open, 182 close → 18 deaths → 9% mortality; cumulative
          18/182 ≈ 0.099.
        </div>
        <div className={warnClass}>
          Poor records bias every rate. Use one consistent time window per
          calculation.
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
