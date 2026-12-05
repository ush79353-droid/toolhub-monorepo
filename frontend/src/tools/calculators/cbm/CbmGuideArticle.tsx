import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateSinglePackageCBM,
  calculateTotalCBM,
  calculateVolumetricWeight,
  convertLengthToMeters,
  formatCbm,
  formatWeight,
} from './calculation';
import { CONTAINERS } from './types';
import { CBM_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const L = convertLengthToMeters(50, 'cm');
const W = convertLengthToMeters(40, 'cm');
const H = convertLengthToMeters(30, 'cm');
const per = calculateSinglePackageCBM(L, W, H);
const total = calculateTotalCBM(per, 10);
const vol = calculateVolumetricWeight(total, 6000)!;

export function CbmGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The CBM Calculator converts package dimensions into cubic meters,
          multiplies by quantity, and summarizes shipment weight, optional
          volumetric weight, and approximate container fill. Use it for freight
          planning estimates—not as a binding carrier quote.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/sandbox-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Sandbox Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/rainfall-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Rainfall Calculator
          </Link>
          .
        </div>
      </section>

      <section id="cbm-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is CBM?</h2>
        <p className="mt-3 text-muted-foreground">
          CBM means cubic meter—the SI volume of a 1 m × 1 m × 1 m cube.
          Freight teams use CBM to describe how much space cargo occupies.
          Volume and weight are different: a large empty box can have high CBM
          and low mass.
        </p>
        <div className={formulaBox}>
          <p className="font-medium">Basic formula (meters)</p>
          <p className="font-mono text-xs">CBM = Length × Width × Height</p>
        </div>
      </section>

      <section id="cbm-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate CBM?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure length, width, and height.</li>
          <li>Convert each dimension to meters.</li>
          <li>Multiply L × W × H for one package.</li>
          <li>Multiply by package quantity for total shipment CBM.</li>
        </ol>
        <div className={formulaBox}>
          <p>cm: CBM = (L×W×H) ÷ 1,000,000</p>
          <p>mm: CBM = (L×W×H) ÷ 1,000,000,000</p>
          <p>inches/feet: convert to meters first (1 in = 0.0254 m).</p>
        </div>
      </section>

      <section id="cbm-weight" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Total weight vs. volumetric weight
        </h2>
        <p className="mt-3 text-muted-foreground">
          Actual weight is measured mass. Volumetric (dimensional) weight
          converts volume into a kg figure with a carrier divisor. Chargeable
          weight for air in this tool is the larger of actual and volumetric.
          Other modes do not automatically apply that max rule. Divisors are
          not universal—enter yours.
        </p>
        <div className={formulaBox}>
          <p className="font-mono text-xs">
            Volumetric kg = (volume cm³) ÷ divisor
          </p>
          <p className="font-mono text-xs">
            Density kg/m³ = total kg ÷ total m³
          </p>
        </div>
      </section>

      <section id="cbm-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our shipping cube calculator: an example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Package 50 × 40 × 30 cm, 20 kg each, quantity 10 (matches the default
          calculator fixture):
        </p>
        <div className={formulaBox}>
          <p>
            Per box: 0.50 × 0.40 × 0.30 = {formatCbm(per)} m³
          </p>
          <p>
            Total CBM: {formatCbm(per)} × 10 = {formatCbm(total)} m³
          </p>
          <p>Total weight: 20 × 10 = 200 kg</p>
          <p>
            Volumetric @ divisor 6000: {formatWeight(vol)} kg (chargeable air =
            max(200, {formatWeight(vol)}) = 200 kg)
          </p>
        </div>
      </section>

      <section id="cbm-containers" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Container types in the cubic meter calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Reference approximate internal dimensions and volumes. Usable cargo
          space is usually lower after packing inefficiencies and equipment
          variation.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[32rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Container</th>
                <th className={th}>Approx. L×W×H (m)</th>
                <th className={th}>Approx. volume</th>
              </tr>
            </thead>
            <tbody>
              {CONTAINERS.map((c) => (
                <tr key={c.value}>
                  <td className={td}>{c.label}</td>
                  <td className={td}>
                    {c.lengthM} × {c.widthM} × {c.heightM}
                  </td>
                  <td className={td}>~{c.volumeM3} m³</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="cbm-irregular" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate CBM when your package is irregularly shaped?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Measure the longest length, width, and height of the bounding box
          that encloses the item. That rectangular volume estimates occupied
          space for freight—not the true geometric volume of an odd shape.
          Carrier measurement policies may differ.
        </p>
      </section>

      <section id="cbm-sea" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why is CBM calculation for sea shipment important?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Ocean freight allocates container space carefully. FCL books a whole
          container; LCL consolidates many shippers and often prices by volume
          (and sometimes weight). Knowing CBM helps estimate utilization and
          whether cargo fits selected equipment—alongside weight limits and
          packing reality.
        </p>
      </section>

      <section id="cbm-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...CBM_FAQS]} />
        </div>
      </section>
    </article>
  );
}
