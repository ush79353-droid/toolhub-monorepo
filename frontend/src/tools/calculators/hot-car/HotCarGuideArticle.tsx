export function HotCarGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="greenhouse">Why parked cars heat up</h2>
      <p>
        Short-wavelength sunlight passes through glass and warms dashboards, seats,
        and air. Those surfaces re-emit longer-wavelength heat that glass blocks,
        so the cabin acts like a greenhouse. Measurements show most of the rise
        happens in the first half hour on sunny days.
      </p>

      <h2 id="sources">Sources and formulas</h2>
      <p>
        Cabin rise vs. time uses published average increments for a dark sedan with
        closed windows in full sun: about +19 °F in 10 minutes and +43 °F in 60
        minutes (McLaren, Null &amp; Quinn, <em>Pediatrics</em> 2005; Null vehicle
        heat study). Lighter vehicles and cracked windows use Null’s paired
        measurements — not new coefficients. Cloud cover reduces solar-driven rise
        proportionally to clear sky, following Grundstein, Meentemeyer &amp; Dowd
        (2009), which treats cloud cover as a solar-radiation surrogate. Optional
        solar-radiation mode scales heating by solar noon elevation (Spencer 1971
        declination).
      </p>
      <p>
        The toddler core curve scales Foster/Grundstein pediatric increments
        (46,498 J per °C for a 13.4 kg child) with the illustrated cabin heat
        relative to the reference case.
      </p>

      <h2 id="safety">Safety message</h2>
      <p>
        This page is for awareness only. No outside temperature, cloud cover, paint
        color, or window gap makes it safe to leave a child or pet alone in a parked
        vehicle. If you see a child in a hot car, call emergency services.
      </p>

      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for model limits and citations.</p>
    </article>
  );
}