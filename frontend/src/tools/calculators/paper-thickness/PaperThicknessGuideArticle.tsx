import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PAPER_THICKNESS_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function PaperThicknessGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is Paper Thickness?
      </h2>
      <p className={p}>
        Paper thickness (caliper) is the distance through a sheet from one face
        to the other. Stack height is the same idea applied to many sheets:
        roughly sheets × thickness, before compression and humidity effects.
      </p>

      <h2 id="how-thick" className={h2}>
        How Thick Is a Piece of Paper?
      </h2>
      <p className={p}>
        Everyday office paper often sits near 0.1 mm, but cardstock, photo paper,
        and newsprint differ widely. Measure when precision matters.
      </p>

      <h2 id="caliper" className={h2}>
        What Is Paper Caliper?
      </h2>
      <p className={p}>
        Caliper is the industry term for thickness. Paper points use 1 pt =
        0.001 inch = 0.0254 mm—separate from typographic font points.
      </p>

      <h2 id="measure" className={h2}>
        How to Measure Paper Thickness
      </h2>
      <p className={p}>
        Prefer a micrometer on a single sheet, or measure a counted stack and
        divide. Keep the stack square and note compression under clamps.
      </p>

      <h2 id="sheet-t" className={h2}>
        How to Calculate Individual Sheet Thickness
      </h2>
      <p className={p}>
        <code>t = T / N</code>. Example: 50 mm ÷ 500 sheets = 0.1 mm (100 µm ≈
        3.937 pt).
      </p>

      <h2 id="stack-t" className={h2}>
        How to Calculate the Thickness of a Paper Stack
      </h2>
      <p className={p}>
        <code>T = N × t</code>. Example: 250 × 0.12 mm = 30 mm.
      </p>

      <h2 id="count" className={h2}>
        How to Estimate the Number of Sheets in a Stack
      </h2>
      <p className={p}>
        <code>N = T / t</code>. Example: 75 mm ÷ 0.1 mm = 750. Non-integer
        results are estimates—sheets come in whole numbers.
      </p>

      <h2 id="formula" className={h2}>
        Paper Thickness Formula
      </h2>
      <p className={p}>
        One relation links three quantities: stack thickness, sheet count, and
        sheet thickness. Know any two to solve the third.
      </p>

      <h2 id="examples" className={h2}>
        Paper Thickness Calculator Examples
      </h2>
      <p className={p}>
        5 cm / 500 → 0.1 mm/sheet. 1,000 × 0.08 mm → 80 mm stack. 4 pt → 0.1016
        mm. 80 GSM @ 0.8 g/cm³ → ~0.1 mm estimated.
      </p>

      <h2 id="100" className={h2}>
        Thickness of 100 Sheets of Paper
      </h2>
      <p className={p}>At 0.1 mm/sheet → 10 mm.</p>

      <h2 id="500" className={h2}>
        Thickness of 500 Sheets of Paper
      </h2>
      <p className={p}>At 0.1 mm/sheet → 50 mm (5 cm).</p>

      <h2 id="1000" className={h2}>
        Thickness of 1,000 Sheets of Paper
      </h2>
      <p className={p}>At 0.1 mm/sheet → 100 mm (10 cm).</p>

      <h2 id="mm" className={h2}>
        Paper Thickness in Millimeters
      </h2>
      <p className={p}>
        Millimeters are a convenient SI unit for both sheets and stacks. This
        calculator stores values internally in mm.
      </p>

      <h2 id="um" className={h2}>
        Paper Thickness in Micrometers
      </h2>
      <p className={p}>1 mm = 1,000 µm, so 0.1 mm = 100 µm.</p>

      <h2 id="in" className={h2}>
        Paper Thickness in Inches
      </h2>
      <p className={p}>
        1 inch = 25.4 mm. Mils are thousandths of an inch; paper points match
        mils one-for-one by definition here.
      </p>

      <h2 id="pts" className={h2}>
        Paper Caliper Points Explained
      </h2>
      <p className={p}>
        4 pt = 4 mils = 0.004 in = 0.1016 mm = 101.6 µm. Do not confuse with CSS
        or font “pt.”
      </p>

      <h2 id="gsm" className={h2}>
        Paper GSM vs. Thickness
      </h2>
      <p className={p}>
        GSM is areal density. Thickness needs bulk/density assumptions—never treat
        GSM as a direct thickness reading.
      </p>

      <h2 id="gsm-thick" className={h2}>
        Does Higher GSM Mean Thicker Paper?
      </h2>
      <p className={p}>
        Often, but not always. Higher GSM with higher density can stay similar in
        caliper; bulky low-density sheets can be thick at modest GSM.
      </p>

      <h2 id="office" className={h2}>
        Office Paper Thickness
      </h2>
      <p className={p}>
        Presets near 0.1 mm illustrate common office grades; override with your
        measured caliper.
      </p>

      <h2 id="printer" className={h2}>
        Printer Paper Thickness
      </h2>
      <p className={p}>
        Multipurpose printer papers cluster around similar calipers; specialty
        stocks diverge.
      </p>

      <h2 id="card" className={h2}>
        Cardstock Thickness
      </h2>
      <p className={p}>
        Cover and card stocks are often described in points (e.g. 10–16 pt).
        Convert with 0.0254 mm/pt.
      </p>

      <h2 id="photo" className={h2}>
        Photo Paper Thickness
      </h2>
      <p className={p}>
        Coatings add caliper. Check product data sheets rather than office-paper
        assumptions.
      </p>

      <h2 id="density" className={h2}>
        How Paper Density Affects Thickness
      </h2>
      <p className={p}>
        For a fixed GSM, lower apparent density → greater thickness in the
        estimate t = GSM/(1000ρ).
      </p>

      <h2 id="humidity" className={h2}>
        How Humidity Affects Paper Thickness
      </h2>
      <p className={p}>
        Absorbed moisture can swell sheets and change stack height. Compare
        measurements in similar environments.
      </p>

      <h2 id="compress" className={h2}>
        Why Paper Stacks Compress
      </h2>
      <p className={p}>
        Air gaps and soft coatings compress under weight, so N×single-sheet
        caliper can overestimate a tightly pressed pile.
      </p>

      <h2 id="tol" className={h2}>
        Paper Manufacturing Tolerances
      </h2>
      <p className={p}>
        Mills specify ranges. Presets here are educational approximations, not
        guarantees.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Paper Thickness Calculator
      </h2>
      <p className={p}>
        Choose a mode, enter stack and/or sheet data with units, optionally add
        GSM or ream estimates, then copy the summary.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Paper Measurement Mistakes
      </h2>
      <p className={p}>
        Mixing font points with caliper points, treating GSM as thickness,
        ignoring compression, or entering fractional sheet counts as physical
        inventory.
      </p>

      <h2 id="table" className={h2}>
        Paper Thickness Conversion Table
      </h2>
      <p className={p}>
        0.1 mm = 100 µm ≈ 3.937 mil ≈ 3.937 pt ≈ 0.003937 in. 1 in = 25.4 mm. 1
        cm = 10 mm.
      </p>

      <h2 id="pt-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...PAPER_THICKNESS_FAQS]} />
      </div>
    </article>
  );
}
