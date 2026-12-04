export function FreeTestosteroneGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Free vs Bioavailable Testosterone
        </h2>
        <p className="text-muted-foreground">
          Most circulating testosterone is bound to SHBG or albumin. Free
          testosterone is unbound; bioavailable testosterone includes free plus
          albumin-bound hormone. This calculator estimates both from total
          testosterone, SHBG, and albumin.
        </p>
      </section>

      <section id="vermeulen" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Vermeulen Model
        </h2>
        <p className="text-muted-foreground">
          Following Vermeulen et al. (1999): Ka = 3.6×10⁴ L/mol, Kt = 1×10⁹
          L/mol, N = 1 + Ka×[albumin]. Free T is the positive root of the
          quadratic mass-action equation. Bioavailable T = N × free T. Estimates
          depend on binding assumptions and are not direct assays — caution in
          pregnancy or with competing steroids.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to Use</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Confirm or edit albumin (default 4.3 g/dL).</li>
          <li>Enter total testosterone and SHBG with matching units.</li>
          <li>Read free T, free %, bioavailable T, and bioavailable %.</li>
          <li>Reload calculator to restore defaults.</li>
        </ol>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">
          Assay vs calculation and bioavailable definitions are covered in the
          FAQ below.
        </p>
      </section>
    </div>
  );
}
