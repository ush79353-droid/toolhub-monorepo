export function DogSizeQuizGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Five questions on puppy growth, zoomies, chocolate toxicity, growth
          plates, and medication dosing.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Answer every question, then optionally show explanations and correct
          answers. Score appears only when complete.
        </p>
      </section>
    </article>
  );
}
