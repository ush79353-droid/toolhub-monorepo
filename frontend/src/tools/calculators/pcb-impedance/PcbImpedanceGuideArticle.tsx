import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PCB_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function PcbImpedanceGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The PCB Impedance Calculator estimates characteristic impedance for
          common PCB transmission-line geometries from conductor size, dielectric
          height, εr, and coupling spacing. High-speed digital and RF layouts
          treat traces as transmission lines—not DC wires—so geometry-driven Z₀
          is central to signal integrity.
        </p>
      </section>

      <section id="pcb-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Omni&apos;s PCB Impedance Calculator: how to use it
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select a PCB conductor topology.</li>
          <li>Enter copper thickness (or wire diameter).</li>
          <li>Enter width W when the topology uses a strip.</li>
          <li>Enter substrate / plane spacing H (and H2 or S when shown).</li>
          <li>Enter dielectric constant εr.</li>
          <li>Optionally enable effective signal width.</li>
          <li>Read Z₀, εeff, and coupled-mode results when applicable.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Example defaults: microstrip T=35 µm, W=200 µm, H=100 µm, εr=4.5 →
            Z₀ in the ~50 Ω class (analytical model).
          </p>
        </div>
        <div className={calloutClass}>
          Changing the conductor type swaps the diagram, required inputs, and
          engineering model—not a single shared formula.
        </div>
      </section>

      <section id="pcb-design" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          PCB design in your project
        </h2>
        <p className="mt-3 text-muted-foreground">
          Controlled-impedance routing, stack-up selection, and differential
          pairs reduce reflections and help meet USB/PCIe/RF budgets. Match Z₀
          to the intended system impedance (often 50 Ω single-ended or 90–100 Ω
          differential) and keep discontinuities short relative to the edge
          rate.
        </p>
      </section>

      <section id="pcb-types" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          PCB conductor types and impedance calculations
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>Microstrip</strong> — outer trace over ground; Hammerstad Z₀
            with optional Wheeler-style Weff.
          </li>
          <li>
            <strong>Edge-coupled microstrip</strong> — adjacent pair; Zodd/Zeven
            and Zdiff≈2·Zodd.
          </li>
          <li>
            <strong>Wire microstrip</strong> — round wire above ground (acosh).
          </li>
          <li>
            <strong>Embedded microstrip</strong> — covered strip; εeff blended
            toward εr.
          </li>
          <li>
            <strong>Symmetric / asymmetric stripline</strong> — strip between
            planes (equal or unequal gaps).
          </li>
          <li>
            <strong>Edge- / broadside-coupled stripline</strong> — planar or
            stacked pairs with odd/even modes.
          </li>
        </ul>
        <div className={formulaBox}>
          <p>
            Microstrip εeff ≈ (εr+1)/2 + (εr−1)/2 · 1/√(1+12·h/W)
          </p>
          <p>
            W/h ≤ 1: Z₀ = (60/√εeff)·ln(8h/W + 0.25·W/h)
          </p>
          <p>
            W/h ≥ 1: Z₀ = 120π / [√εeff·(W/h + 1.393 + 0.667·ln(W/h+1.444))]
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          These are closed-form approximations—not full-wave field solutions.
          Use a fabricator calculator or EM solver for final stack-up sign-off.
        </p>
      </section>

      <section id="pcb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PCB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
