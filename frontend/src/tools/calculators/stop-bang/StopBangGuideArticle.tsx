export function StopBangGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What is STOP-Bang?
        </h2>
        <p className="text-muted-foreground">
          STOP-Bang is an eight-item yes/no screening questionnaire for
          obstructive sleep apnea risk. It is not a diagnosis and does not
          replace clinical evaluation or sleep testing.
        </p>
      </section>
      <section id="scoring" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Scoring</h2>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>S — Loud snoring</li>
          <li>T — Daytime tiredness / sleepiness</li>
          <li>O — Observed apnea / choking / gasping</li>
          <li>P — High blood pressure (or treatment)</li>
          <li>B — BMI &gt; 35 kg/m²</li>
          <li>A — Age older than 50</li>
          <li>N — Neck ≥ 40 cm (16 in collar)</li>
          <li>G — Male sex</li>
        </ul>
        <p className="text-muted-foreground">
          Source: STOP-Bang questionnaire (stopbang.ca); Chung F et al., Br J
          Anaesth 2012.
        </p>
      </section>
      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">See the FAQ list below.</p>
      </section>
    </div>
  );
}
