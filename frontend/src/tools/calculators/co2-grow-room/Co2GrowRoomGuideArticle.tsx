const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function Co2GrowRoomGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate how much CO₂ gas to add to raise a grow room from ambient ppm
          to a target, and the tank flow rate for a chosen open time.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter width×length×height or volume, current and target ppm, and
          optional tank time in minutes. Area and required CO₂ update
          automatically.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>
          V = W × L × H
          <br />
          CO₂_needed = (target − current) / 10⁶ × V
          <br />
          flow = CO₂_needed / time_hours
        </div>
      </section>
    </article>
  );
}
