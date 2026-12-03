import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SS_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function SunscreenGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Sunscreen Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planning tool that estimates how much sunscreen you
        may need from body size, exposed skin fraction, application density, and
        reapplication schedule. It does not diagnose or guarantee protection.
      </p>

      <h2 id="why" className={h2}>
        Why Do We Need Sunscreen?
      </h2>
      <p className={p}>
        Sunscreen is one layer of sun protection alongside shade, clothing, and
        timing outdoor activity. Quantity estimates help you pack and apply
        enough product—not replace other measures.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Sunscreen Should You Apply?
      </h2>
      <pre className={pre}>{`Mass (mg) = exposed_cm² × density_mg/cm²
Default density reference: 2 mg/cm²`}</pre>

      <h2 id="bsa" className={h2}>
        What Is Body Surface Area?
      </h2>
      <pre className={pre}>{`Mosteller: BSA (m²) = sqrt((H_cm × W_kg) / 3600)
Example: 170 cm, 70 kg → ≈ 1.82 m²`}</pre>

      <h2 id="exposed" className={h2}>
        How to Estimate Exposed Skin Area
      </h2>
      <pre className={pre}>{`A_exposed = BSA × coverage_fraction
Regional fractions are illustrative approximations`}</pre>

      <h2 id="quantity" className={h2}>
        How Sunscreen Quantity Is Calculated
      </h2>
      <p className={p}>
        Convert BSA to cm², multiply by density, convert mg→g, then optionally
        g→mL using an editable product density (default 1 g/mL assumption).
      </p>

      <h2 id="spf" className={h2}>
        What Does SPF Mean?
      </h2>
      <p className={p}>
        SPF relates to UVB sunburn protection under standardized testing. It is
        not a countdown of guaranteed safe minutes in the sun.
      </p>

      <h2 id="spf30-50" className={h2}>
        SPF 30 vs. SPF 50
      </h2>
      <p className={p}>
        Higher SPF can block a larger fraction of UVB in lab settings, but is not
        simply “twice” another SPF, and under-application erodes real-world
        performance. Reapply either way.
      </p>

      <h2 id="uva-uvb" className={h2}>
        UVA vs. UVB Radiation
      </h2>
      <p className={p}>
        UVB strongly drives sunburn; UVA penetrates more deeply. Choose
        broad-spectrum products when that label matters for your region’s rules.
      </p>

      <h2 id="broad" className={h2}>
        What Is Broad-Spectrum Sunscreen?
      </h2>
      <p className={p}>
        Broad-spectrum labeling indicates protection intended against both UVA and
        UVB under applicable standards—definitions vary by jurisdiction.
      </p>

      <h2 id="reapply" className={h2}>
        How Often Should Sunscreen Be Reapplied?
      </h2>
      <pre className={pre}>{`Example: 5 h outdoors, interval 2 h
Apps at 0, 2, 4 → 3 applications (no end-of-window double count)`}</pre>

      <h2 id="swim" className={h2}>
        Sunscreen and Swimming
      </h2>
      <p className={p}>
        Reapply after swimming according to the product’s water-resistance claim
        and label timing.
      </p>

      <h2 id="sweat" className={h2}>
        Sunscreen and Sweating
      </h2>
      <p className={p}>
        Heavy sweating and towel drying can remove product—plan earlier
        reapplication than the basic interval if needed.
      </p>

      <h2 id="water-resist" className={h2}>
        What Does Water-Resistant Sunscreen Mean?
      </h2>
      <p className={p}>
        It retains labeled SPF for a tested water time—not indefinite waterproof
        performance.
      </p>

      <h2 id="adults" className={h2}>
        Sunscreen for Adults
      </h2>
      <p className={p}>
        Enter adult height/weight, coverage, and outdoor schedule. Full-body
        amounts are often larger than people expect.
      </p>

      <h2 id="children" className={h2}>
        Sunscreen Considerations for Children
      </h2>
      <p className={p}>
        Child BSA here still uses Mosteller as an estimate. For infants under six
        months, prioritize shade and protective clothing and consult a pediatric
        clinician about sunscreen.
      </p>

      <h2 id="family" className={h2}>
        How Much Sunscreen Does a Family Need?
      </h2>
      <p className={p}>
        Multiply a shared daily need by people, or run separate calculations when
        sizes and coverage differ.
      </p>

      <h2 id="vacation" className={h2}>
        How Much Sunscreen Should You Pack for Vacation?
      </h2>
      <pre className={pre}>{`Total = daily_mass × days × people
Packages = ceil(total_volume / package_size)`}</pre>

      <h2 id="beach" className={h2}>
        How Much Sunscreen Is Needed for a Beach Trip?
      </h2>
      <p className={p}>
        Expect high outdoor hours and water-related reapplications—raise
        applications/day accordingly.
      </p>

      <h2 id="bottles" className={h2}>
        How to Calculate Sunscreen Bottle Requirements
      </h2>
      <p className={p}>
        Normalize mass/volume with density, then round package count up. Leftover
        = packages×size − required.
      </p>

      <h2 id="cost" className={h2}>
        How to Calculate Sunscreen Costs
      </h2>
      <p className={p}>
        Purchase cost = packages × price. Consumption value uses used volume ×
        price per mL—these differ when you buy whole bottles.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Sunscreen Application Mistakes
      </h2>
      <p className={p}>
        Too little product, missed areas, skipping reapplication, confusing SPF
        with unlimited time, and treating mass as mL without density.
      </p>

      <h2 id="clothing" className={h2}>
        How Clothing Affects Exposed Skin Area
      </h2>
      <p className={p}>
        Covered skin needs less product. Lower the coverage fraction when wearing
        long sleeves, pants, or hats—fractions remain approximate.
      </p>

      <h2 id="sports" className={h2}>
        Sunscreen and Outdoor Sports
      </h2>
      <p className={p}>
        Sweat and friction increase reapplication needs; do not rely on a single
        morning coat for long events.
      </p>

      <h2 id="storage" className={h2}>
        Sunscreen Storage and Expiration
      </h2>
      <p className={p}>
        Store as directed and discard expired product. Heat in cars can degrade
        some formulas.
      </p>

      <h2 id="uvi" className={h2}>
        Sunscreen and UV Index
      </h2>
      <p className={p}>
        Higher UV index means stronger UV conditions. This calculator does not
        convert SPF into safe exposure minutes from UV index.
      </p>

      <h2 id="beyond" className={h2}>
        Sun Protection Beyond Sunscreen
      </h2>
      <p className={p}>
        Seek shade, wear protective clothing, and limit midday exposure when
        practical—sunscreen is one tool, not the only one.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Sunscreen Quantity Estimates
      </h2>
      <p className={p}>
        BSA formulas, coverage fractions, and 1 g/mL density are models. Real
        bodies, products, and behaviors vary—treat outputs as packing estimates.
      </p>

      <h2 id="ss-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...SS_FAQS]} />
      </div>
    </article>
  );
}
