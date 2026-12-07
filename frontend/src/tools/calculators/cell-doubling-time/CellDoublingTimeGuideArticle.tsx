const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

function ExponentialGrowthFigure() {
  return (
    <figure className="mt-4 rounded-xl border border-border bg-muted/20 p-4">
      <svg
        viewBox="0 0 320 120"
        className="mx-auto h-auto w-full max-w-md text-accent"
        role="img"
        aria-label="Exponential growth: one cell divides into two, four, then eight"
      >
        <title>Exponential cell growth</title>
        <text
          x="160"
          y="16"
          textAnchor="middle"
          className="fill-current text-[11px] font-semibold"
        >
          EXPONENTIAL GROWTH
        </text>
        <circle cx="40" cy="70" r="10" className="fill-teal-600/80" />
        <line
          x1="50"
          y1="70"
          x2="95"
          y2="50"
          className="stroke-current"
          strokeWidth="1.5"
        />
        <line
          x1="50"
          y1="70"
          x2="95"
          y2="90"
          className="stroke-current"
          strokeWidth="1.5"
        />
        <circle cx="105" cy="50" r="9" className="fill-teal-600/70" />
        <circle cx="105" cy="90" r="9" className="fill-teal-600/70" />
        <line
          x1="114"
          y1="50"
          x2="155"
          y2="35"
          className="stroke-current"
          strokeWidth="1.5"
        />
        <line
          x1="114"
          y1="50"
          x2="155"
          y2="65"
          className="stroke-current"
          strokeWidth="1.5"
        />
        <line
          x1="114"
          y1="90"
          x2="155"
          y2="75"
          className="stroke-current"
          strokeWidth="1.5"
        />
        <line
          x1="114"
          y1="90"
          x2="155"
          y2="105"
          className="stroke-current"
          strokeWidth="1.5"
        />
        <circle cx="165" cy="35" r="8" className="fill-teal-600/60" />
        <circle cx="165" cy="65" r="8" className="fill-teal-600/60" />
        <circle cx="165" cy="75" r="8" className="fill-teal-600/60" />
        <circle cx="165" cy="105" r="8" className="fill-teal-600/60" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle
            key={i}
            cx={250}
            cy={28 + i * 12}
            r="6"
            className="fill-teal-600/50"
          />
        ))}
        <text x="40" y="98" textAnchor="middle" className="fill-muted-foreground text-[9px]">
          1
        </text>
        <text x="105" y="112" textAnchor="middle" className="fill-muted-foreground text-[9px]">
          2
        </text>
        <text x="165" y="118" textAnchor="middle" className="fill-muted-foreground text-[9px]">
          4
        </text>
        <text x="250" y="118" textAnchor="middle" className="fill-muted-foreground text-[9px]">
          8
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
        Each doubling multiplies the population by two.
      </figcaption>
    </figure>
  );
}

export function CellDoublingTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Doubling time is how long a cell culture takes to double during
          exponential growth. Reference parameters can be counts, concentration,
          or confluence.
        </p>
        <ExponentialGrowthFigure />
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter any three of N₀, Nₜ, duration, and growth rate (or doubling time
          instead of rate). Blank fields are solved automatically.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>
          r = ln(Nₜ / N₀) / t
          <br />
          Td = t · ln(2) / ln(Nₜ / N₀) = ln(2) / r
        </div>
      </section>
    </article>
  );
}
