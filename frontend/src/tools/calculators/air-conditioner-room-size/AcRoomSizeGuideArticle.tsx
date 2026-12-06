export function AcRoomSizeGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="sizing">Room AC Sizing</h2>
      <p>
        Match cooling capacity to room size so the unit can remove heat and
        humidity without short-cycling. This tool estimates capacity in watts and
        BTU/h using ENERGY STAR room-AC guidance.
      </p>
      <h2 id="chart">ENERGY STAR Chart</h2>
      <p>
        Base capacity rises with floor area — for example 100–150 ft² → 5,000
        BTU/h, 150–250 ft² → 6,000 BTU/h, up through 2,000–2,500 ft² → 34,000
        BTU/h.
      </p>
      <h2 id="adjustments">Adjustments</h2>
      <p>
        Add 1,000 BTU/h per foot of ceiling above 8 ft, 600 BTU/h per occupant
        beyond two, and 4,000 BTU/h for kitchens. Reduce 10% for shaded rooms or
        increase 10% for very sunny rooms. Watts = BTU/h ÷ 3.412142.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
