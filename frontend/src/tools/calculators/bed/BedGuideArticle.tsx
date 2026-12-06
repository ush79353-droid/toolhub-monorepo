export function BedGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is BED?</h2>
      <p>
        Biologically effective dose (BED) estimates the biological effect of a
        fractionated radiotherapy schedule using the linear-quadratic model. This
        page also reports EQD2 — the equivalent total dose in 2 Gy fractions.
        Values are educational and are not a prescription or plan check.
      </p>

      <h2 id="formula">BED and EQD2 Formulas</h2>
      <p>
        For short irradiation (less than a few minutes): BED = Total dose × (1 +
        fraction dose / (α/β)). For longer fractions with incomplete repair: BED
        = Total dose × (1 + g × fraction dose / (α/β)), where g is the dose-rate
        factor (0 &lt; g ≤ 1). EQD2 = Total dose × (fraction dose + α/β) / (2 +
        α/β). Typical teaching α/β values: late-reacting tissue ≈ 3 Gy,
        early-reacting ≈ 10 Gy, CNS/kidney ≈ 2 Gy.
      </p>

      <h2 id="faq">FAQ</h2>
      <p>
        See the FAQ accordion for BED meaning, when to use g, and how EQD2 is
        derived.
      </p>
    </article>
  );
}
