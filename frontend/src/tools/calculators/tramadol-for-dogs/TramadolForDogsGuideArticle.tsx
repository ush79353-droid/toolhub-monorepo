const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function TramadolForDogsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Educational tramadol dose range from dog body weight. Prescription
          opioid — veterinarian direction required; never self-medicate.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter weight in kilograms to see the suggested mg range, daily
          ceiling, and approximate 25 mg tablet count at the low end.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          min mg = 2 × kg
          <br />
          max mg = 5 × kg
          <br />
          daily ceiling mg = 10 × kg
          <br />
          low-end 25 mg tablets ≈ min mg ÷ 25
        </div>
      </section>
    </article>
  );
}
