const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function CattlePerAcreGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate how many cattle can graze a pasture from forage yield (AUM/ac),
          utilization rate, and animal-unit size.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose cattle type (default: 1000 lb cow with calf).</li>
          <li>Enter pasture acres.</li>
          <li>
            Estimate forage from precipitation + condition, or enter AUM/ac
            yourself.
          </li>
          <li>Adjust utilization (default 50%) and read stocking results.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Stocking math</h2>
        <div className={formulaClass}>
          monthly AUM/ac ≈ yield_AUM/ac × utilization
        </div>
        <div className={formulaClass}>
          cattle/ac = (monthly AUM/ac) ÷ animal units
        </div>
        <div className={warnClass}>
          Yields follow the Alberta Forage Manual table used by Omni; treat as a
          planning estimate.
        </div>
      </section>
    </article>
  );
}
