const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function HorseWeightGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate a horse’s actual and ideal weight from height, neck, girth,
          and length using Omni’s type-specific formulas.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose Arabian, Pony, or Stock horse, enter A–D measurements in cm,
          and read estimated and ideal kilograms.
        </p>
        <svg
          viewBox="0 0 320 140"
          className="mt-4 w-full max-w-md rounded-xl border border-border bg-muted/20"
          role="img"
          aria-label="Horse measurement diagram A height B neck C girth D length"
        >
          <ellipse cx="170" cy="78" rx="88" ry="28" fill="#e8eef0" stroke="#163c43" />
          <rect x="250" y="40" width="22" height="40" rx="8" fill="#d5e0e3" stroke="#163c43" />
          <circle cx="268" cy="36" r="14" fill="#d5e0e3" stroke="#163c43" />
          <line x1="170" y1="20" x2="170" y2="78" stroke="#0ea5a8" strokeWidth="2" />
          <text x="176" y="40" fontSize="12" fill="#163c43">
            A
          </text>
          <path d="M248 48 Q268 28 286 48" fill="none" stroke="#0ea5a8" strokeWidth="2" />
          <text x="290" y="40" fontSize="12" fill="#163c43">
            B
          </text>
          <ellipse cx="150" cy="78" rx="34" ry="22" fill="none" stroke="#0ea5a8" strokeWidth="2" />
          <text x="108" y="78" fontSize="12" fill="#163c43">
            C
          </text>
          <line x1="90" y1="110" x2="230" y2="110" stroke="#0ea5a8" strokeWidth="2" />
          <text x="150" y="126" fontSize="12" fill="#163c43">
            D
          </text>
        </svg>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          W = C^1.486 L^0.554 H^0.599 N^0.173 / d; ideal = 2.8L + 4.2H − c
        </div>
      </section>
    </article>
  );
}
