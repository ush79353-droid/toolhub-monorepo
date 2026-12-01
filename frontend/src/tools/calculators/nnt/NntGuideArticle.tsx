export function NntGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="how-use" className="scroll-mt-24">
        <h2>How to use the NNT calculator?</h2>
        <p>
          Choose percentage risks or event counts per arm, enter control and
          experimental values, and read ARR with NNT or NNH.
        </p>
      </section>
      <section id="how-calc" className="scroll-mt-24">
        <h2>How to calculate NNT?</h2>
        <p>
          ARR (fraction) = control risk − experimental risk. NNT =
          ceil(1/ARR) when ARR is positive.
        </p>
      </section>
      <section id="nnh" className="scroll-mt-24">
        <h2>Number needed to harm formula</h2>
        <p>
          If experimental risk exceeds control, report NNH =
          ceil(1/|ARR|) instead of NNT.
        </p>
      </section>
      <section id="arr" className="scroll-mt-24">
        <h2>Absolute risk reduction calculation</h2>
        <p>
          ARR is also shown in percentage points (fraction × 100). Equal risks
          yield no finite NNT/NNH.
        </p>
      </section>
    </article>
  );
}
