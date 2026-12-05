export function GlycemicLoadGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What Is Glycemic Load?
        </h2>
        <p className="text-muted-foreground">
          Glycemic load (GL) combines a food’s glycemic index with how many
          grams of available carbohydrate you eat in a portion. It estimates the
          glucose impact of that serving.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p className="text-muted-foreground">
          <span className="font-medium text-accent">
            GL = GI × available carbohydrate (g) ÷ 100
          </span>
          . Prefer available (digestible) carbohydrate when labeled separately
          from total carbohydrate + fiber.
        </p>
      </section>

      <section id="bands" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">GL Bands</h2>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Low: ≤ 10</li>
          <li>Medium: 11–19</li>
          <li>High: ≥ 20</li>
        </ul>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">
          Worked examples and band definitions are in the FAQ below. Pair with
          the Glycemic Index calculator to look up GI values.
        </p>
      </section>
    </div>
  );
}
