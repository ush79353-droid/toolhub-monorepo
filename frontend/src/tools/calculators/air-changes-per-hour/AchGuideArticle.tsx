export function AchGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is-ach">What Is ACH?</h2>
      <p>
        Air changes per hour (ACH) estimates how many times a room’s air volume
        is replaced each hour at a given ventilation airflow. Typical targets
        vary by space type; this worksheet does not certify air quality.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        ACH = hourly airflow ÷ room volume, with volume = floor area × ceiling
        height. For CFM: ACH = (CFM × 60) ÷ (area_ft² × height_ft). For m³/min:
        ACH = (m³/min × 60) ÷ (area_m² × height_m).
      </p>
      <h2 id="how-to">How To Use</h2>
      <p>
        Enter area and height with consistent units, then enter airflow with a
        volume unit and time base. The calculator converts airflow to m³/h and
        volume to m³ before dividing.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
