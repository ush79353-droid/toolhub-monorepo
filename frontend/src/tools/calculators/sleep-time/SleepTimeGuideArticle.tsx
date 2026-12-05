export function SleepTimeGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What&apos;s sleep time?
        </h2>
        <p className="text-muted-foreground">
          Sleep often unfolds in repeating cycles of about 90 minutes. Waking
          near the end of a cycle is a common educational heuristic for feeling
          more refreshed — not a monitor of your actual stages.
        </p>
      </section>
      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Enter time to fall asleep (default 15 minutes).</li>
          <li>Select a target waking-up time (15-minute steps).</li>
          <li>Optionally enter custom cycle lengths.</li>
          <li>Read bedtime suggestions for 3–6 cycles.</li>
        </ol>
      </section>
      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">See the FAQ list below.</p>
      </section>
    </div>
  );
}
