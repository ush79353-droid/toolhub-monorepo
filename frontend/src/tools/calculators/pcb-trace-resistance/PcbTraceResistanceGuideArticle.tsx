import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PTR_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function PcbTraceResistanceGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          PCB copper traces are resistors. Width, thickness, length, and
          temperature set how much voltage they drop and how much they heat under
          load. This calculator applies the SI resistance law with a copper
          temperature correction so you can size power and signal runs before
          layout freeze.
        </p>
      </section>

      <section id="ptr-eq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          PCB trace resistance equation — Ohm&apos;s law made practical
        </h2>
        <p className="mt-3 text-muted-foreground">
          Ideal rectangular copper has resistance <strong>R = ρL / A</strong>{' '}
          with cross-section <strong>A = W × T</strong>. Convert every dimension
          to meters and resistivity to Ω·m before dividing—mixing mils with mm
          without conversion is a common error.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>R = ρL / A</strong> · <strong>A = W × T</strong>
          </p>
          <p>ρ in Ω·m · L, W, T in meters · R in ohms</p>
          <p>
            <strong>ρ(T) = ρ₀ [1 + α(T − T₀)]</strong>
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Longer or narrower copper raises R; thicker copper lowers R. Bulk
          copper ρ₀ ≈ 1.724×10⁻⁸ Ω·m at 20 °C; α ≈ 0.00393 /°C near that
          reference.
        </p>
      </section>

      <section id="ptr-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the PCB trace resistance calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter trace width W (mm, µm, mil, or inch).</li>
          <li>Enter length L (mm, cm, m, inch, or ft).</li>
          <li>Enter copper thickness T (µm default ≈ 1 oz).</li>
          <li>Enter ambient / evaluation temperature for ρ(T).</li>
          <li>Optionally edit ρ₀, α, and T₀ under resistivity properties.</li>
          <li>Read temperature-corrected resistance plus area, R/L, and G.</li>
          <li>Open voltage drop and enter current for V and P (required).</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Worked defaults: W=1 mm, L=10 cm, T=35 µm, T_eval=25 °C, ρ₀=1.724×10⁻⁸
            Ω·m, α=0.00393 /°C, T₀=20 °C → A=3.5×10⁻⁸ m², ρ(25 °C)≈1.758×10⁻⁸
            Ω·m, <strong>R≈50.2 mΩ</strong>.
          </p>
        </div>
      </section>

      <section id="ptr-vd" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          PCB trace voltage drop calculator — the hidden feature
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>V = I × R</strong> · <strong>P = I² R</strong> ·{' '}
            <strong>J = I / A</strong>
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Power-delivery nets need low drop so rails stay within budget. Enter
          the actual current—never invent a default I. Ambient in this tool is
          the temperature used for ρ(T), not a separate trace self-heating
          model.
        </p>
        <div className={calloutClass}>
          Copper resistance rises with temperature; hot boards drop more voltage
          for the same current than cold ones. Leave current empty until you
          have a real load value.
        </div>
      </section>

      <section id="ptr-temp" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How temperature affects PCB trace resistance
        </h2>
        <p className="mt-3 text-muted-foreground">
          Metals increase resistivity as temperature rises. The linear model{' '}
          <strong>ρ(T) = ρ₀[1 + α(T − T₀)]</strong> is accurate near the
          reference (usually 20 °C). The calculator reports both R at T₀ and R
          at the evaluation temperature so you can see the correction.
        </p>
      </section>

      <section id="ptr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PTR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
