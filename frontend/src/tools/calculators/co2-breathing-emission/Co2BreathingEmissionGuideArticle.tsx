const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function Co2BreathingEmissionGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate how much CO₂ builds up in a room from people breathing,
          using room type ventilation, occupancy, activity, and stay time.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Pick room function and prior occupancy, set people, activity, duration,
          outdoor CO₂ (%), and room size. Read the resulting min–max CO₂ in % and
          ppm.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          c = ((E·N)/(ACH·V))(1−e^(−ACH·t)) + (cOut−cInit)e^(−ACH·t) + cInit
        </div>
        <p className="mt-3 text-muted-foreground">
          E is CO₂ emission per person (m³/h), N people, ACH air changes per
          hour, V room volume, t hours. Outdoor % is converted to a volume
          fraction.
        </p>
      </section>
    </article>
  );
}
