const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function CostOfOwningADogGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate first-year style dog ownership costs in PKR across medical,
          food, grooming, and equipment.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Pick Small, Medium, or Large to load size presets, then edit any PKR
          field. Grooming multiplies service price by appointments per year.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          medical = vaccines + dental + flea + heartworm + wellness + neuter
          <br />
          food = treats + kibble
          <br />
          grooming = service × visits
          <br />
          equipment = crate + bed + gear + leash + bowls + toys
          <br />
          total = medical + food + grooming + equipment
        </div>
      </section>
    </article>
  );
}
