export function GlycemicIndexGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What Is the Glycemic Index?
        </h2>
        <p className="text-muted-foreground">
          The glycemic index (GI) ranks carbohydrate foods by how much they
          raise blood glucose relative to pure glucose (GI = 100). Values come
          from controlled feeding studies, not from serving-size arithmetic.
        </p>
      </section>

      <section id="bands" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Low / Mid / High Bands
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Low GI: ≤ 55</li>
          <li>Mid-range GI: 56–69</li>
          <li>High GI: ≥ 70</li>
        </ul>
        <p className="text-muted-foreground">
          Bands follow the University of Sydney / International tables
          convention. This calculator shows curated extracts only.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to Use</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Search by name or pick a food in a category.</li>
          <li>Read the GI number and low/mid/high label.</li>
          <li>Compare multiple categories if needed.</li>
          <li>Reload calculator to clear selections.</li>
        </ol>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">
          Coverage limits and GI vs GL are covered in the FAQ below.
        </p>
      </section>
    </div>
  );
}
