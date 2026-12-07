export function GroutGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Grout</h2>
      <p>
        Estimate tile joint grout volume from room size, tile size, and gap
        width/depth, then convert to dry bags using Omni’s density and dry-mix
        defaults.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        R = (l×w)/((l+g)×(w+g)). Grout area = A(1−R). Volume = area × depth. Dry
        weight = volume × density × dry material %. Bags = ceil(dry weight /
        bag weight).
      </p>
    </article>
  );
}

