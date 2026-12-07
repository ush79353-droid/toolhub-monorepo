import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'plants-calculator', label: 'Plants Calculator' },
  { slug: 'potting-soil-calculator', label: 'Potting Soil Calculator' },
  { slug: 'fertilizer-calculator', label: 'Fertilizer Calculator' },
] as const;

export function BulbSpacingGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Count bulbs for a rectangular bed using plant spacing, optional
          borders, and rectangular or triangular grids. Presets fill common
          bulb spacings such as Allium at 10.16 cm.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose rectangular or triangular grid.</li>
          <li>Enter bed length, width, and border (metres).</li>
          <li>Pick a bulb (or custom spacing) and read plant count.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>
          n = floor((dim − 2·border) / spacing) + 1
        </div>
        <div className={formulaClass}>
          triangular row spacing = s · √3 / 2
        </div>
        <div className={calloutClass}>
          Example: 1×1 m, 0 border, 50 cm square grid → 3 × 3 = 9 plants.
        </div>
        <div className={warnClass}>
          Counts assume a flat rectangle. Curves and obstacles need manual
          adjustment.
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
