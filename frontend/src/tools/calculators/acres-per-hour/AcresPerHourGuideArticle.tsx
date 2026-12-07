import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'acreage-calculator', label: 'Acreage Calculator' },
  { slug: 'acres-to-hectares-converter', label: 'Acres to Hectares Converter' },
  { slug: 'square-meter-calculator', label: 'Square Meter Calculator' },
] as const;

export function AcresPerHourGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate how much ground a mower, plow, or other implement covers per
          hour from working width and speed, then optionally convert a plot
          size into finish time.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the tool&apos;s effective width and average ground speed.</li>
          <li>Read area per hour (default hectares per hour).</li>
          <li>Open Mowing time, enter plot area, and read time to complete.</li>
          <li>Open Overlapping area to change the default 10% overlap.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>APS = width × speed × (1 − overlap)</div>
        <p className="mt-3 text-muted-foreground">
          Width and speed are converted to metres and metres per second so APS
          is square metres per second. Area per hour is APS × 3600.
        </p>
        <div className={formulaClass}>time = plot area ÷ APS</div>
        <div className={calloutClass}>
          Default overlap is 10%. Set overlap to 0% when the full width is
          effective.
        </div>
        <div className={warnClass}>
          Results are estimates. Shape, turns, and obstacles change wall-clock
          time.
        </div>

        {/* Original diagram — Omni-style width × path illustration (not scraped). */}
        <figure className="mt-4 rounded-xl border border-border bg-muted/20 p-4">
          <svg
            viewBox="0 0 320 120"
            className="mx-auto h-auto w-full max-w-md"
            role="img"
            aria-label="Implement width times forward path equals covered area"
          >
            <rect
              x="24"
              y="28"
              width="72"
              height="64"
              rx="6"
              className="fill-primary/15 stroke-primary"
              strokeWidth="2"
            />
            <text
              x="60"
              y="64"
              textAnchor="middle"
              className="fill-accent text-[11px]"
            >
              width
            </text>
            <path
              d="M110 60 H210"
              className="stroke-accent"
              strokeWidth="2"
              markerEnd="url(#aph-arrow)"
            />
            <text x="150" y="48" textAnchor="middle" className="fill-muted-foreground text-[10px]">
              speed × time
            </text>
            <rect
              x="220"
              y="28"
              width="76"
              height="64"
              rx="6"
              className="fill-sky-100 stroke-sky-600"
              strokeWidth="2"
            />
            <text
              x="258"
              y="64"
              textAnchor="middle"
              className="fill-accent text-[11px]"
            >
              area
            </text>
            <defs>
              <marker
                id="aph-arrow"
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
            Covered strip ≈ width × distance traveled (minus overlap).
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
