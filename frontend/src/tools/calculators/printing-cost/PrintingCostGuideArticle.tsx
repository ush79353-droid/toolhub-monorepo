import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateFilamentWeightKgFromGeometry,
  calculateFinalPrice,
  calculateLaborCost,
  calculateMaterialCost,
} from './calculation';
import { MATERIALS } from './types';
import { PC_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td =
  'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const absGeo = calculateFilamentWeightKgFromGeometry(1.05, 1.75, 100);
const exMaterial = calculateMaterialCost(1, 20);
const exLabor = calculateLaborCost(2, 5);
const exFinal = calculateFinalPrice(exMaterial + exLabor, 10);

export function PrintingCostGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Pricing a 3D print starts with filament usage and time on the machine.
          This calculator estimates material cost from cylindrical filament
          geometry (or a manual weight), adds labor from print duration, then
          applies markup for a final price.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/upload-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Upload Time Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/bandwidth-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/uptime-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Uptime Calculator
          </Link>
          .
        </div>
      </section>

      <section id="pc-cost" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How much does it cost to 3D print?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Cost depends on filament type and density, diameter and length (or
          weighed mass), filament price, print duration, labor rate, and any
          selling markup. Electricity and machine depreciation are outside this
          simple model—add them into hourly labor if you want them included.
        </p>
        <div className={formulaBox}>
          <p>A = π × (d / 2)² (d in cm)</p>
          <p>V = A × L (L in cm → cm³)</p>
          <p>Weight (g) = Volume × Density</p>
          <p>Weight (kg) = Weight (g) / 1000</p>
          <p>Material Cost = Weight (kg) × Price per kg</p>
          <p>Labor Cost = Printing Time (hours) × Cost per Hour</p>
          <p>Base Cost = Material Cost + Labor Cost</p>
          <p>Final Price = Base Cost × (1 + Markup / 100)</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example geometry: ABS 1.05 g/cm³, Ø 1.75 mm, 100 cm → about{' '}
          {Number(absGeo.weightGrams.toPrecision(6))} g. Example pricing: 1 kg
          @ 20 → material {exMaterial}; 2 h @ 5 → labor {exLabor}; 10% markup →
          final {exFinal}.
        </p>
      </section>

      <section id="pc-filaments" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          3D printer filaments
        </h2>
        <p className="mt-3 text-muted-foreground">
          Different plastics have different densities and prices. Selecting a
          material seeds a reference density—you can override it when your
          spool&apos;s datasheet differs.
        </p>
        <div className={tableWrap}>
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className={th}>Filament</th>
                <th className={th}>Full name</th>
                <th className={th}>Density (g/cm³)</th>
              </tr>
            </thead>
            <tbody>
              {MATERIALS.map((m) => (
                <tr key={m.id}>
                  <td className={td}>{m.id}</td>
                  <td className={td}>{m.fullName}</td>
                  <td className={`${td} tabular-nums`}>{m.density.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Densities are reference defaults. Manufacturer specifications may
          differ—override density when you have spool-specific data.
        </div>
      </section>

      <section id="pc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
