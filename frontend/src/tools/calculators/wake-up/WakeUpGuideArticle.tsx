export function WakeUpGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What time should I wake up?
        </h2>
        <p className="text-muted-foreground">
          Many adults aim for 5–6 complete average sleep cycles (~7.5–9 hours)
          plus time to fall asleep. Waking near a cycle boundary is a common
          educational heuristic — not a stage monitor.
        </p>
      </section>
      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Enter time to fall asleep (default 15 minutes).</li>
          <li>Select sleeping time to see wake suggestions, and/or</li>
          <li>Select waking-up time to see bedtime suggestions.</li>
          <li>Optionally open the sleep-routine risk disclosure.</li>
        </ol>
      </section>
      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">See the FAQ list below.</p>
      </section>
    </div>
  );
}
