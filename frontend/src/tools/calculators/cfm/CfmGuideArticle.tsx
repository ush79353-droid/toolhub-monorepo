export function CfmGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What CFM Means</h2>
      <p>
        CFM (cubic feet per minute) measures volumetric airflow. For room
        ventilation, required CFM is derived from room volume and the target air
        changes per hour (ACH).
      </p>
      <h2 id="formula">How Required CFM Is Calculated</h2>
      <p>
        Floor area = length × width. Volume = area × ceiling height. Required
        CFM = volume_ft³ × ACH / 60. In SI, airflow (m³/s) = volume_m³ × ACH /
        3600, with 1 CFM = 0.00047194745 m³/s.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
