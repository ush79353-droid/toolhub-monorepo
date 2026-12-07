const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function CatPregnancyGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate a cat&apos;s kitten due date from the mating date using the
          common 63-day average gestation, plus a 58–71 day window.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the estimated mating date (no default).</li>
          <li>Read the typical due date and expected delivery window.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Due date math</h2>
        <div className={formulaClass}>due date ≈ mating date + 63 days</div>
        <div className={formulaClass}>
          window ≈ mating + 58 days … mating + 71 days
        </div>
        <div className={warnClass}>
          Belly enlargement can also signal illness — have a veterinarian
          confirm pregnancy.
        </div>
      </section>
    </article>
  );
}
