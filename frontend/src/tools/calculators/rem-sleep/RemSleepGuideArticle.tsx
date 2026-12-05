export function RemSleepGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">What Is REM?</h2>
        <p className="text-muted-foreground">
          Rapid eye movement (REM) sleep is a recurring sleep stage associated
          with vivid dreams and muscle atonia. Cycle structure varies by person
          and night.
        </p>
      </section>
      <section id="model" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Cycle Model</h2>
        <p className="text-muted-foreground">
          This tool adds fall-asleep latency to bedtime, then places
          illustrative markers every average cycle length (default 90 minutes).
          Wake time is after N cycles. Educational scheduling only.
        </p>
      </section>
      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">See the FAQ list below.</p>
      </section>
    </div>
  );
}
