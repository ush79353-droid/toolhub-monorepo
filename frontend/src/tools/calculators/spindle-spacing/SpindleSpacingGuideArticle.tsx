export function SpindleSpacingGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How to Space Spindles</h2>
      <p>
        Find how many railing spindles fit between posts and whether to use
        even gaps or centered spindles with equal end spaces.
      </p>
      <h2 id="formula">Even and Centered Layouts</h2>
      <p>
        Unit length = spindle width + maximum spacing. Count = floor(inside /
        unit). Even spacing = (inside − count × width) / (count + 1). Centered
        end spacing = (inside − count × unit + max spacing) / 2 with gaps at the
        maximum.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 75 cm worked example.</p>
    </article>
  );
}
