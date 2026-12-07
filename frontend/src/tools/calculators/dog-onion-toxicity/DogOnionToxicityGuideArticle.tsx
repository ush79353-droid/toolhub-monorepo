const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function DogOnionToxicityGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate onion toxic and serious-toxicity gram thresholds from dog
          weight, then compare an amount consumed.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter weight in kg and onion amount in grams. Results show toxic and
          serious thresholds plus a simple risk flag.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Thresholds</h2>
        <div className={formulaClass}>
          toxic_g = kg × 2.5; serious_g = kg × 5
        </div>
      </section>
    </article>
  );
}
