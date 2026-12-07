const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function DogCalorieGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate daily calorie needs from weight and activity, then optionally
          convert to grams of food.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Pick activity (default moderate low-intensity 1–3h/day), enter weight
          in kg, then optionally open food amount using kcal/100g and days.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          kcal/day = factor × weight_kg^0.75
          <br />
          g/day = (kcal/day × 100) / (kcal per 100 g)
        </div>
      </section>
    </article>
  );
}
