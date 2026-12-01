export function MaintenanceFluidsGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="introduction" className="scroll-mt-24">
        <h2>How to use pediatric maintenance fluids calculator?</h2>
        <p>
          Enter body weight in kilograms or pounds. The calculator returns daily
          maintenance volume (Holliday–Segar), an hourly flow rate under the
          4–2–1 rule, and an educational 20 mL/kg bolus estimate. Results are
          for learning and planning discussion — not automatic orders.
        </p>
      </section>

      <section id="holliday-segar" className="scroll-mt-24">
        <h2>Holliday-Segar method and 4-2-1 rule</h2>
        <p>
          Daily maintenance (Holliday MA, Segar WE, 1957): 100 mL/kg for the
          first 10 kg, 50 mL/kg for the next 10 kg, and 20 mL/kg for weight
          above 20 kg.
        </p>
        <p>
          Hourly 4–2–1: 4 mL/kg/h for the first 10 kg, 2 mL/kg/h for the next
          10 kg, and 1 mL/kg/h thereafter. This is a separate bedside
          convention and is not identical to daily volume divided by 24.
        </p>
      </section>

      <section id="example" className="scroll-mt-24">
        <h2>How to use MIVF calculator — practical example</h2>
        <p>
          At 20 kg: daily Holliday–Segar = 1000 + 500 = 1500 mL/24 h; 4–2–1
          hourly = 40 + 20 = 60 mL/h. Daily÷24 would be 62.5 mL/h — the
          calculator labels both so the conventions are not confused.
        </p>
      </section>

      <section id="bolus" className="scroll-mt-24">
        <h2>Pediatric fluid bolus</h2>
        <p>
          The bolus field shows weight × 20 mL/kg as a common educational
          isotonic bolus factor. Indication, shock protocol, cardiac or renal
          limits, and local guidelines may require 10 mL/kg or other volumes.
          Never treat the displayed number as an automatic administration
          order.
        </p>
      </section>
    </article>
  );
}
