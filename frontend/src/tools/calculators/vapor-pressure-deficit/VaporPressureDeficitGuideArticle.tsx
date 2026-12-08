const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function VaporPressureDeficitGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Calculate vapor pressure deficit for air or leaf/canopy from
          temperature and humidity inputs.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose whether you know canopy temperature, then calculate with RH,
          dew point, or wet bulb.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          es(T) = 0.61078·exp(17.2694·T/(T+237.3)) kPa
          <br />
          VPD_air = es(T_air)·(1 − RH)
          <br />
          VPD_leaf = es(T_leaf) − RH·es(T_air)
        </div>
      </section>
    </article>
  );
}
