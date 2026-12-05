export function SleepCycleGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Sleep Cycles</h2>
        <p className="text-muted-foreground">
          Sleep often unfolds in repeating cycles. Scheduling wake or bedtime
          around complete average cycles is a common educational heuristic — not
          a monitor of your actual stages.
        </p>
      </section>
      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to Use</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Choose bedtime-from-wake or wake-from-bedtime mode.</li>
          <li>Enter the target clock time and latency (default 15 min).</li>
          <li>Optionally set a custom cycle length.</li>
          <li>Read 3–6 cycle suggestions.</li>
        </ol>
      </section>
      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">See the FAQ list below.</p>
      </section>
    </div>
  );
}
