export function CdaiGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is CDAI?</h2>
      <p>
        The Crohn&apos;s Disease Activity Index (Best et al., 1976) combines
        stool frequency, symptoms, complications, hematocrit, and weight into a
        single activity score. This page is educational only.
      </p>

      <h2 id="formula">Formula</h2>
      <p>
        Weighted sum of eight determinants as described in the calculator help
        text. Pain and well-being use a single average daily rating multiplied
        once by 5 and 7 respectively (matching the reference UI), rather than
        summing seven diary days again.
      </p>

      <h2 id="interpretation">Interpretation</h2>
      <p>
        Scores under 150 are commonly called remission; 150–450 active disease;
        above 450 severe. Response is typically a drop of more than 70 points
        between assessments.
      </p>

      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for calculation details and clinical limits.</p>
    </article>
  );
}
