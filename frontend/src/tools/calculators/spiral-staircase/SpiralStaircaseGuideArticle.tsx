export function SpiralStaircaseGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Spiral Staircase Dimensions</h2>
      <p>
        Size a spiral stair from inside and outside diameters, the angle of
        rotation between floors, total rise, and a maximum riser height. The
        calculator chooses a whole step count so the actual riser stays within
        your limit, then reports tread geometry and helix lengths.
      </p>
      <h2 id="formula">Steps, Arcs, and Helix Lengths</h2>
      <p>
        Steps = ceil(total rise ÷ max riser). Actual riser = total rise ÷ steps.
        Treads = steps − 1. Tread angle = rotation ÷ treads. Tread length =
        (outside − inside) ÷ 2. Inner and outer arcs use θ · radius; the tread
        depth check uses the walk line at two-thirds of the outside radius.
        Handrail and inner stringer lengths unwrap each helical step with the
        Pythagorean theorem and multiply by the number of steps. Headroom uses
        the actual riser times the number of treads that fit in 360°.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for Omni step-count and tread-angle examples.</p>
    </article>
  );
}
