import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculatePCBTraceArea,
  calculatePCBTraceWidth,
} from './calculation';
import { PTW_FAQS } from './content';
import { millimetersToMils } from './units';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

function workedExample() {
  const area = calculatePCBTraceArea('internal', 1, 10);
  const wMil = calculatePCBTraceWidth(area, millimetersToMils(0.035));
  return { area, wMil, wMm: wMil * 0.0254 };
}

export function PcbTraceWidthGuideArticle() {
  const ex = workedExample();

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          PCB trace width is the copper conductor width that carries current
          without exceeding a chosen temperature rise. Wider or thicker copper
          handles more current; internal layers need more copper than external
          layers for the same budget because they cool less efficiently.
        </p>
      </section>

      <section id="ptw-overview" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          PCB traces — a brief overview
        </h2>
        <p className="mt-3 text-muted-foreground">
          Traces are etched copper rectangles on or inside laminate. Thickness
          is often specified as copper weight (oz/ft²); 1 oz ≈ 35 µm is the
          common conversion used here. Current heats the copper; board stack-up,
          planes, and airflow change how hot a given geometry runs.
        </p>
      </section>

      <section id="ptw-how-wide" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How wide should PCB traces be?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Size from maximum expected current, copper weight, allowed ΔT, and
          whether the net is internal or external. Power nets usually need
          wider copper than signal nets. External traces (k=0.048) carry more
          current than internal ones (k=0.024) for the same cross-section under
          IPC-2221.
        </p>
        <div className={calloutClass}>
          Treat IPC-2221 as a starting point. Dense boards, heavy copper, and
          high ambient may require IPC-2152 or thermal simulation.
        </div>
      </section>

      <section id="ptw-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the width of a PCB trace?
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>A = (I / (k × ΔT^0.44))^(1/0.725)</strong>
          </p>
          <p>
            <strong>W = A / T</strong>
          </p>
          <p>
            A in mil² · T in mils · W in mils · external k=0.048 · internal
            k=0.024
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Worked example (live engine): internal · I=1 A · ΔT=10 °C · T=35 µm
          (1 oz) → A≈{ex.area.toFixed(2)} mil² →{' '}
          <strong>
            W≈{ex.wMil.toFixed(2)} mil ({ex.wMm.toFixed(3)} mm)
          </strong>
          .
        </p>
      </section>

      <section id="ptw-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the PCB trace width calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select internal or external trace.</li>
          <li>Enter maximum current (A or mA).</li>
          <li>Enter copper thickness (oz/ft², µm, mm, or mil).</li>
          <li>Enter maximum desired temperature rise.</li>
          <li>Optionally set ambient, length, ρ₀, α, and T₀.</li>
          <li>Read required width and cross-section.</li>
          <li>Expand additional outputs for R, V, and P when length is set.</li>
        </ol>
      </section>

      <section id="ptw-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Additional calculators for your electronics projects
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/pcb-trace-current-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              PCB Trace Current Calculator
            </Link>{' '}
            — allowable current for a known width.
          </li>
          <li>
            <Link
              href="/tools/pcb-trace-resistance-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              PCB Trace Resistance Calculator
            </Link>{' '}
            — DC resistance from geometry.
          </li>
          <li>
            <Link
              href="/tools/pcb-impedance-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              PCB Impedance Calculator
            </Link>{' '}
            — controlled-impedance stack-up estimates.
          </li>
        </ul>
      </section>

      <section id="ptw-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PTW_FAQS]} />
        </div>
      </section>
    </article>
  );
}
