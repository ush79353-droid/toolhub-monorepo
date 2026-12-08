export function ReduceYourPlasticGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Select plastic items, enter how often you use them now and your goal,
          then see how much mass you could avoid each year and over a lifetime.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Enable items under food, bathroom, disposables, or other. Enter
          current and goal frequencies, then read the saved kg/year result.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Current and goal footprints use the same Omni item-gram model as
          Plastic Footprint. Saved mass = current − goal; lifetime saved =
          annual saved × 75.
        </p>
      </section>
    </div>
  );
}
