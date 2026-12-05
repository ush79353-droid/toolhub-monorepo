import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateBestArrangement,
  calculateContainerVolume,
  formatVol,
} from './calculation';
import { CONTAINER_PRESETS } from './types';
import { CL_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const v20 = calculateContainerVolume(5.9, 2.35, 2.39);
const demo = calculateBestArrangement(5.9, 2.35, 2.39, 0.4, 0.3, 0.25);

export function ContainerLoadingGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Container Loading Calculator estimates how many rectangular
          packages fit inside a container using internal dimensions and
          orientation search. It also tracks volume utilization and optional
          payload limits. Results are planning estimates—not a certified load
          plan.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/cbm-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            CBM Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/sandbox-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Sandbox Calculator
          </Link>
          .
        </div>
      </section>

      <section id="cl-fill" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I fill a container?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Filling well means matching package sizes to internal space, trying
          orientations, watching stack and weight limits, and leaving room to
          secure cargo. A calculator helps compare counts and leftover volume
          before booking equipment.
        </p>
      </section>

      <section id="cl-chart" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Container size chart
        </h2>
        <p className="mt-3 text-muted-foreground">
          Approximate internal dimensions used by this tool. Manufacturer
          models differ—verify the unit you book. Pallet-wide widths are less
          common; confirm availability.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[36rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Container</th>
                <th className={th}>Internal L×W×H (m)</th>
                <th className={th}>Approx. volume</th>
                <th className={th}>Approx. payload</th>
              </tr>
            </thead>
            <tbody>
              {CONTAINER_PRESETS.filter((c) => c.value !== 'custom').map(
                (c) => (
                  <tr key={c.value}>
                    <td className={td}>{c.label}</td>
                    <td className={td}>
                      {c.lengthM} × {c.widthM} × {c.heightM}
                    </td>
                    <td className={td}>
                      ~
                      {formatVol(
                        calculateContainerVolume(
                          c.lengthM,
                          c.widthM,
                          c.heightM
                        )
                      )}{' '}
                      m³
                    </td>
                    <td className={td}>~{c.payloadKg.toLocaleString()} kg</td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section id="cl-volume" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate container volume
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">Volume = Length × Width × Height</p>
          <p>
            Example 20ft internals: 5.9 × 2.35 × 2.39 ≈ {formatVol(v20)} m³
          </p>
        </div>
      </section>

      <section id="cl-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use container loading calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select a container preset or choose Custom.</li>
          <li>Confirm internal L×W×H and payload kg.</li>
          <li>Enter package dimensions, weight, and requested qty.</li>
          <li>Optionally lock orientation or cap stack layers.</li>
          <li>Review physical load count, grid L×W×H, utilization, and payload.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Demo: 0.4×0.3×0.25 m cartons in 5.9×2.35×2.39 m → best grid{' '}
            {demo.alongL}×{demo.alongW}×{demo.alongH} = {demo.total} packages
            (axis-aligned).
          </p>
        </div>
      </section>

      <section id="cl-consider" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Package loading considerations
        </h2>
        <p className="mt-3 text-muted-foreground">
          Orientation, stackability, irregular shapes (use bounding boxes),
          fragile cargo, weight distribution, door access, and securing all
          reduce real capacity versus a perfect rectangular grid. Volume÷package
          volume alone overstates what you can load.
        </p>
      </section>

      <section id="cl-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...CL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
