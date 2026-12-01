export function PackYearGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="how" className="scroll-mt-24">
        <h2>How to calculate the pack years</h2>
        <p>
          Pack-years = (cigarettes per day ÷ cigarettes per pack) × years
          smoked. The usual pack size is 20 cigarettes.
        </p>
      </section>
      <section id="example" className="scroll-mt-24">
        <h2>Example of pack year calculation</h2>
        <p>10 cigarettes/day for 20 years with 20/pack → 10 pack-years.</p>
      </section>
      <section id="details" className="scroll-mt-24">
        <h2>Pack and smoking details information</h2>
        <p>
          Open Pack and smoking details to change cigarettes per pack when packs
          are not the standard size of 20.
        </p>
      </section>
    </article>
  );
}
