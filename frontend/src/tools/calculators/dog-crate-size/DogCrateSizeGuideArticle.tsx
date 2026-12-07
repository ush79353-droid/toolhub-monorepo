import { DogMeasurementDiagram } from './DogMeasurementDiagram';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function DogCrateSizeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate minimum crate height and length from your dog’s standing
          height and body length plus a size-based clearance.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Measure height and length in cm, pick extra clearance (default medium
          3 in / 7.6 cm), and read the minimum crate dimensions.
        </p>
        <div className="mt-3 max-w-md">
          <DogMeasurementDiagram />
        </div>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          crate_dim = dog_dim + clearance
        </div>
      </section>
    </article>
  );
}
