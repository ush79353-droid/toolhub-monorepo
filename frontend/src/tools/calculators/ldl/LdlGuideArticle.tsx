export function LdlGuideArticle() {
  return (
  <article className="prose-like space-y-6 text-[15px] leading-relaxed text-accent">
      <section id="what-is">
        <h2 className="text-xl font-semibold">What is LDL cholesterol?</h2>
        <p>
          Low-density lipoprotein cholesterol (LDL-C) is often called
          &quot;bad&quot; cholesterol because higher levels associate with
          atherosclerotic cardiovascular risk in population studies. Many labs
          report LDL directly; when only total cholesterol, HDL, and
          triglycerides are available, clinicians use validated estimating
          equations.
        </p>
      </section>

      <section id="formula">
        <h2 className="text-xl font-semibold">
          Friedewald and Martin/Hopkins formulas
        </h2>
        <p>
          <strong>Friedewald (1972):</strong> LDL = TC − HDL − TG/5 when
          concentrations are in mg/dL, or LDL = TC − HDL − TG/2.2 in mmol/L.
        </p>
        <p>
          <strong>Martin/Hopkins (JAMA 2013):</strong> LDL = Non-HDL − TG/novel
          factor, where Non-HDL = TC − HDL and the novel factor is the
          patient-specific triglyceride-to-VLDL-C ratio chosen from
          triglyceride and non-HDL strata (Merck Manual professional table). This
          tool applies Friedewald when triglycerides are ≤ 400 mg/dL and
          Martin/Hopkins when they are higher.
        </p>
      </section>

      <section id="limits">
        <h2 className="text-xl font-semibold">Limits and fasting</h2>
        <p>
          Friedewald assumes a fasting lipid panel and breaks down when
          triglycerides are very high (&gt; 400 mg/dL), when triglycerides are
          unusually low, or in type III hyperlipoproteinemia. Results are
          educational estimates — follow your clinician and laboratory report
          for diagnosis and treatment targets.
        </p>
      </section>
    </article>
  );
}