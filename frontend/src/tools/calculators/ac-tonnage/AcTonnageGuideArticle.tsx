export function AcTonnageGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="why-tonnage">Why Tonnage Matters</h2>
      <p>
        Air-conditioner “tonnage” is cooling capacity. One ton of refrigeration
        removes 12,000 BTU per hour. Undersized equipment struggles on hot days;
        oversized equipment can short-cycle and leave humidity behind.
      </p>

      <h2 id="quick-estimate">Quick Estimate</h2>
      <p>
        The quick method starts from the ENERGY STAR room air conditioner
        capacity chart (square footage → BTU/h for an 8 ft ceiling), then adds
        1,000 BTU/h for each foot of ceiling above 8 ft, 600 BTU/h for each
        occupant beyond the first two, and 4,000 BTU/h for kitchens. Heavily
        shaded rooms reduce capacity 10%; very sunny rooms increase it 10%. Good
        insulation applies an additional 10% reduction in this worksheet.
      </p>

      <h2 id="manual-j">Simplified Manual J</h2>
      <p>
        The educational Manual J mode uses Omni Calculator’s simplified load:
        floor area (ft²) × ceiling height (ft) + 100 BTU/h per person + 1,000
        BTU/h per window + 1,000 BTU/h per exterior door. This is not a full ACCA
        Manual J with envelope, orientation, and infiltration detail.
      </p>

      <h2 id="example">Worked Example</h2>
      <p>
        Kitchen, 200 sq ft, 8 ft ceiling, 3 occupants, sunny: ENERGY STAR base
        6,000 BTU/h + 600 + 4,000 = 10,600, then ×1.1 ≈ 11,660 BTU/h ≈ 0.97 TR.
        The same room with simplified Manual J, 2 windows and 1 exterior door:
        200×8 + 3×100 + 2×1,000 + 1×1,000 = 4,900 BTU/h ≈ 0.41 TR.
      </p>

      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
