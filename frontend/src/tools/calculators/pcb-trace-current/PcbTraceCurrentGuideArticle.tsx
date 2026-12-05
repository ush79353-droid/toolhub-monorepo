import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { sampleCurrentVsWidth } from './calculation';
import { PTC_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function PcbTraceCurrentGuideArticle() {
  const chart = sampleCurrentVsWidth('external', 0.035, 10, [
    0.25, 0.5, 0.75, 1, 1.5, 2, 3,
  ]);
  const maxI = Math.max(...chart.map((p) => p.currentA), 1);

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          A PCB copper trace is a flat conductor etched on or inside a board.
          Current heats the copper; width, thickness, placement (internal vs
          external), and allowed temperature rise set how much current is
          practical before the design overheats.
        </p>
      </section>

      <section id="ptc-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How much current can a PCB trace carry, and why does it matter?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Capacity grows with copper cross-section and permitted ΔT, and is
          higher for external copper that sheds heat to air. Undersized traces
          can lift soldermask, damage laminates, or cause voltage droop.
        </p>
        <div className="mt-4 rounded-xl border border-border bg-white px-3 py-3">
          <p className="mb-2 text-[13px] font-semibold text-accent">
            Example: external 1 oz (35 µm), ΔT=10 °C — Imax vs width
          </p>
          <svg
            viewBox="0 0 280 120"
            className="h-auto w-full"
            role="img"
            aria-label="Calculated IPC-2221 current versus trace width"
          >
            {chart.map((p, i) => {
              const barH = (p.currentA / maxI) * 80;
              const x = 30 + i * 34;
              return (
                <g key={p.widthMm}>
                  <rect
                    x={x}
                    y={95 - barH}
                    width="22"
                    height={barH}
                    fill="#2563eb"
                    opacity="0.85"
                  />
                  <text
                    x={x + 11}
                    y={108}
                    textAnchor="middle"
                    fontSize="8"
                    className="fill-muted-foreground"
                  >
                    {p.widthMm}
                  </text>
                </g>
              );
            })}
            <text x="140" y="118" textAnchor="middle" fontSize="8" className="fill-muted-foreground">
              Width (mm) · live IPC-2221 samples
            </text>
          </svg>
        </div>
      </section>

      <section id="ptc-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the PCB trace current calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select internal or external copper.</li>
          <li>Enter trace width and thickness (units convertible).</li>
          <li>Enter maximum desired temperature rise ΔT.</li>
          <li>Optionally set ambient, length, ρ, and α.</li>
          <li>Read Imax and cross-section; expand additional outputs for R, V, P.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Default example: internal · W=1 mm · T=35 µm · ΔT=10 °C → Imax from
            IPC-2221 with k=0.024.
          </p>
        </div>
      </section>

      <section id="ptc-more" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More than just a PCB trace current capacity calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Beyond Imax, the tool reports area, operating temperature, current
          density, and—when length is entered—temperature-corrected resistance,
          voltage drop, and power. Internal vs external placement changes k and
          the SVG stack-up view.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>I = k × ΔT^0.44 × A^0.725</strong>
          </p>
          <p>A in mil² · external k=0.048 · internal k=0.024</p>
          <p>R = ρ(T)·L/A · V = I·R · P = I²·R</p>
        </div>
        <div className={calloutClass}>
          IPC-2221 is an empirical approximation. IPC-2152 and thermal
          simulation supersede it for demanding designs.
        </div>
      </section>

      <section id="ptc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PTC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
