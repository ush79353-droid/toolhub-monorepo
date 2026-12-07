export function CatculatorGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Answer five lighthearted questions about affection, sleep, food,
          drinks, and vacation style to see which playful cat type you match —
          dominant, unpredictable, shy, extroverted, or agreeable.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How it works</h2>
        <p className="mt-3 text-muted-foreground">
          Each choice maps to one trait. After all five answers, percentages
          show how the points split, and the top trait gets a short trait list.
          For entertainment only.
        </p>
      </section>
    </article>
  );
}
