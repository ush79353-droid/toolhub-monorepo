import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculatePackagesPerLayer,
  calculateStackingLayers,
} from './calculation';
import { PALLET_FAQS } from './content';
import { PALLET_PRESETS } from './presets';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const perLayer = calculatePackagesPerLayer(1200, 1000, 150, 200);
const layers = calculateStackingLayers(1000, 200);
const total = perLayer.count * layers;

export function PalletGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Pallet Calculator estimates how many identical packages fit on a
          pallet using footprint, max load height, orientation search, and a
          practical packing heuristic—with optional weight limits.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/freight-class-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Freight Class Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/cbm-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            CBM Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/dimensional-weight-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Dimensional Weight
          </Link>
          .
        </div>
      </section>

      <section id="pal-types" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Types of pallets</h2>
        <p className="mt-3 text-muted-foreground">
          Pallets are platforms that unitize freight for forklifts and racking.
          Dimensions vary by region and industry. Common materials include
          wood, plastic, and metal. Selection depends on shipment, hygiene,
          export rules, and transport mode.
        </p>
      </section>

      <section id="pal-sizes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What are the standard pallet sizes?
        </h2>
        <div className={tableWrap}>
          <table className="w-full min-w-[22rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Size</th>
                <th className={th}>Region</th>
              </tr>
            </thead>
            <tbody>
              {PALLET_PRESETS.filter((p) => p.id !== 'custom').map((p) => (
                <tr key={p.id}>
                  <td className={td}>
                    {p.lengthMm} × {p.widthMm} mm
                  </td>
                  <td className={td}>{p.region}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pal-how-many" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many packages fit on a pallet?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Count depends on pallet L×W, package sides, which face is up, max
          load height (layers), and optional weight caps. Rotating a package
          can change packages per layer dramatically.
        </p>
      </section>

      <section id="pal-stack" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to stack packages on a pallet?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Parallel grids, 90° in-plane rotation, alternating layers, and
          leftover-strip fills can reduce wasted edge space. This calculator
          compares orientations and a practical heuristic—not a certified
          warehouse WMS plan.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[20rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Pattern</th>
                <th className={th}>Idea</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Parallel</td>
                <td className={td}>Same orientation every package</td>
              </tr>
              <tr>
                <td className={td}>Rotated</td>
                <td className={td}>Swap footprint axes on the pallet</td>
              </tr>
              <tr>
                <td className={td}>Mixed / strip</td>
                <td className={td}>Fill remnant edge with rotated boxes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="pal-max" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Finding the maximum number of packages
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Set pallet footprint and max load height.</li>
          <li>Enter package sides A×B×C.</li>
          <li>Generate valid orientations that fit height.</li>
          <li>Compute packages per layer and layers.</li>
          <li>Compare uniform grid, strip fill, and greedy layers.</li>
          <li>Apply weight limits when enabled.</li>
          <li>Return the best valid arrangement found (heuristic).</li>
        </ol>
      </section>

      <section id="pal-weight" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How much weight can a pallet hold?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Manufacturers publish static, dynamic, and racking capacities that
          depend on design, material, and load distribution. This tool never
          invents a universal safe load—enter your rated max when using weight
          mode.
        </p>
      </section>

      <section id="pal-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the pallet calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select a standard pallet or Custom.</li>
          <li>Choose units and max load height.</li>
          <li>Optionally enable weight limits.</li>
          <li>Enter package sides (and weights if needed).</li>
          <li>Review count, layers, orientation, and preview.</li>
        </ol>
      </section>

      <section id="pal-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Example</h2>
        <div className={formulaBox}>
          <p>
            Pallet 1200×1000 mm, max height 1000 mm; package 150×200×200 mm.
          </p>
          <p>
            FLOOR(1200÷150)×FLOOR(1000÷200) = {perLayer.alongL}×{perLayer.alongW}{' '}
            = {perLayer.count} per layer; layers = FLOOR(1000÷200) = {layers};{' '}
            total = {total}.
          </p>
        </div>
      </section>

      <section id="pal-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PALLET_FAQS]} />
        </div>
      </section>
    </article>
  );
}
