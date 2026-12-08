import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  ParallelCircuitDiagram,
  SeriesCircuitDiagram,
} from './ResistorDiagrams';
import { RESISTOR_FAQS } from './content';
import { MATERIAL_CONDUCTIVITY } from './types';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const formula =
  'mt-3 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-accent sm:text-sm';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

export function ResistorGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="r-code" className={h2}>
        Resistor Color Code
      </h2>
      <p className={p}>
        Color bands encode a resistor’s nominal resistance and tolerance so small
        through-hole parts can be identified without printed digits. Read from the
        end with the closer band group (often opposite the tolerance band).
      </p>
      <p className={p}>
        3- and 4-band parts use two significant digits; 5- and 6-band parts use
        three. The next band is the multiplier; then tolerance; a sixth band may
        give temperature coefficient (ppm/K).
      </p>

      <h2 id="r-sig" className={h2}>
        Significant Figure Component
      </h2>
      <p className={p}>
        Digits map black→0 … white→9. Example: green (5) + red (2) → 52 before
        the multiplier is applied.
      </p>

      <h2 id="r-mult" className={h2}>
        Multiplier
      </h2>
      <p className={p}>
        Black ×1 through white ×10⁹; gold ×0.1 and silver ×0.01 cover low-ohm
        values. Resistance = significant figures × multiplier.
      </p>

      <h2 id="r-tol" className={h2}>
        Tolerance
      </h2>
      <p className={p}>
        Tolerance is the allowed deviation from nominal: Rmin = R(1 − t/100),
        Rmax = R(1 + t/100). Gold is ±5%, silver ±10%, brown ±1%, and so on.
        Three-band resistors traditionally imply ±20% (no tolerance band).
      </p>
      <div className={callout}>
        Example: 1,000 Ω ±5% → 950–1,050 Ω.
      </div>

      <h2 id="r-temp" className={h2}>
        Temperature Coefficient
      </h2>
      <p className={p}>
        A sixth band may indicate how resistance drifts with temperature
        (ppm/K). Not all resistors carry this band; datasheets remain
        authoritative for precision parts.
      </p>

      <h2 id="r-parallel" className={h2}>
        Resistors in Parallel
      </h2>
      <div className={formula}>1/Rtotal = 1/R1 + 1/R2 + … + 1/Rn</div>
      <ParallelCircuitDiagram />
      <p className={p}>
        Current divides among branches; total resistance is less than the
        smallest positive resistor.
      </p>

      <h2 id="r-series" className={h2}>
        Resistors in Series
      </h2>
      <div className={formula}>Rtotal = R1 + R2 + … + Rn</div>
      <SeriesCircuitDiagram />
      <p className={p}>
        The same current flows through each resistor; adding series resistors
        increases total resistance.
      </p>

      <h2 id="r-conductor" className={h2}>
        Resistance of a Conductor
      </h2>
      <div className={formula}>
        R = L / (σ × A), &nbsp; A = π × (d/2)²
      </div>
      <p className={p}>
        Longer wires raise R; thicker wires lower R. σ is conductivity (S/m)—do
        not confuse with resistivity ρ (Ω·m), where R = ρ·L/A.
      </p>
      <ul className={ul}>
        {Object.entries(MATERIAL_CONDUCTIVITY).map(([name, sigma]) => (
          <li key={name}>
            {name}: ≈ {sigma.toExponential(2)} S/m (approx. room temp)
          </li>
        ))}
      </ul>

      <h2 id="r-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...RESISTOR_FAQS]} />
      </div>
    </article>
  );
}
