export function TiradsGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="introduction">TI-RADS Calculator</h2>
      <p>
        This worksheet applies the American College of Radiology Thyroid Imaging
        Reporting and Data System (ACR TI-RADS, 2017) point scale to ultrasound
        features of a thyroid nodule.
      </p>

      <h2 id="what">What is ACR TI-RADS?</h2>
      <p>
        ACR TI-RADS assigns points across composition, echogenicity, shape,
        margin, and echogenic foci, then maps the total to TR1–TR5 suspicion
        levels with published fine-needle aspiration (FNA) and follow-up size
        thresholds.
      </p>

      <h2 id="how">How points are assigned</h2>
      <ul>
        <li>Composition: cystic/spongiform 0, mixed 1, solid 2</li>
        <li>Echogenicity: anechoic 0, hyper/iso 1, hypo 2, very hypo 3</li>
        <li>Shape: wider-than-tall 0, taller-than-wide 3</li>
        <li>Margin: smooth/ill-defined 0, lobulated/irregular 2, ETE 3</li>
        <li>
          Echogenic foci (sum all that apply): none/comet-tail 0, macro 1, rim
          2, punctate 3
        </li>
      </ul>

      <h2 id="levels">TR levels and size thresholds</h2>
      <ul>
        <li>TR1 (0 pts): benign — no FNA</li>
        <li>TR2 (1–2 pts here; ACR chart lists 2): not suspicious — no FNA</li>
        <li>TR3 (3): FNA if ≥ 2.5 cm; follow if ≥ 1.5 cm</li>
        <li>TR4 (4–6): FNA if ≥ 1.5 cm; follow if ≥ 1.0 cm</li>
        <li>TR5 (≥7): FNA if ≥ 1.0 cm; follow if ≥ 0.5 cm</li>
      </ul>
      <p>
        Source: Tessler FN et al. ACR TI-RADS white paper. J Am Coll Radiol.
        2017;14:587–595. Educational only.
      </p>
    </article>
  );
}
