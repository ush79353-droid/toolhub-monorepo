export function Covid19WasteGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          This page documents the retired COVID-19 waste estimator. It does not
          calculate mask, glove, or sanitizer footprints.
        </p>
      </section>
      <section id="status" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Availability</h2>
        <p className="mt-3 text-muted-foreground">
          The live calculator is unavailable. Use Plastic Footprint when you
          need a general plastic-use estimate instead of inventing pandemic PPE
          emission factors.
        </p>
      </section>
    </article>
  );
}
