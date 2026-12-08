const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function CryptocurrencyFootprintGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Compare energy, CO₂, or climate-damage intensity of proof-of-work
          crypto mining with selected metals using 2018/2021 snapshot factors.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose mode, network, snapshot year, coin and metal prices, then read
          kWh/$ (or CO₂ / climate metrics). Label the year — factors are not
          live.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          power_MW = HR×PE×3600×2.78e-10; E_MJ/$ = 3600×power / (R×P×60/tb);
          kWh/$ = E_MJ/3.6
        </div>
      </section>
    </article>
  );
}
