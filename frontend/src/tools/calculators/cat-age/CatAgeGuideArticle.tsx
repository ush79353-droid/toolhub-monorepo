import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'dog-age-calculator', label: 'Dog Age Calculator' },
  { slug: 'bird-age-calculator', label: 'Bird Age Calculator' },
  {
    slug: 'cat-quality-of-life-calculator',
    label: 'Cat Quality of Life Calculator',
  },
] as const;

export function CatAgeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Convert cat age to human-year equivalents (and back) using the common
          piecewise chart — not a flat 7:1 ratio.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Cat→human or Human→cat.</li>
          <li>Enter age in years or months.</li>
          <li>Read the converted age in the other field.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Chart rules</h2>
        <div className={formulaClass}>1 cat year ≈ 15 human years</div>
        <div className={formulaClass}>2 cat years ≈ 24 human years</div>
        <div className={formulaClass}>
          after 2: human = 24 + (cat − 2) × 4
        </div>
        <div className={calloutClass}>
          Example: 5 cat years → 36 human years; 10 cat years → 56 human years.
        </div>
        <div className={warnClass}>
          Outdoor lifestyle and breed change real aging — chart is a guide.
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
