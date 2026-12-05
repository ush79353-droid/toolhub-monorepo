import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateFreightDensity,
  calculatePalletVolume,
  determineFreightClass,
  formatNum,
  lengthToMeters,
  massToKg,
} from './calculation';
import { FREIGHT_CLASS_FAQS } from './content';
import { NMFC_DENSITY_CLASS_TABLE } from './nmfc-table';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const L = lengthToMeters(4, 'ft');
const W = lengthToMeters(4, 'ft');
const H = lengthToMeters(3, 'ft');
const vol = calculatePalletVolume(L, W, H);
const density = calculateFreightDensity(960, vol.ft3)!;
const klass = determineFreightClass(density)!;
const massKg = massToKg(960, 'lb');

export function FreightClassGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Freight Class Calculator estimates an NMFC freight class from
          pallet dimensions and shipment mass using freight density (lb/ft³),
          then optionally estimates total cost from a user-entered rate per
          100 lb. Density is only one classification factor.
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
            href="/tools/dimensional-weight-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Dimensional Weight Calculator
          </Link>
          .
        </div>
      </section>

      <section id="fc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the freight class?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Freight classes categorize less-than-truckload (LTL) shipments in the
          US under the National Motor Freight Classification (NMFC) system.
          Class affects pricing. Density is a major factor—denser shipments
          generally receive lower class numbers under density-based tables—but
          handling, stowability, and liability can change the official class.
        </p>
      </section>

      <section id="fc-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do you calculate freight class?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure length, width, and height of the pallet or shipment.</li>
          <li>Convert all measurements to consistent units.</li>
          <li>Calculate volume = L × W × H.</li>
          <li>Weigh the shipment (including packaging).</li>
          <li>Density (lb/ft³) = weight (lb) ÷ volume (ft³).</li>
          <li>Compare density to the reference classification table.</li>
          <li>Review commodity-specific NMFC requirements with your carrier.</li>
        </ol>
        <div className={formulaBox}>
          <p className="font-medium">Volume = Length × Width × Height</p>
          <p className="font-medium">Density = Weight ÷ Volume</p>
          <p>
            Example: 4 × 4 × 3 ft → {formatNum(vol.ft3, 2)} ft³; 960 lb →
            density {formatNum(density, 2)} lb/ft³ (
            {formatNum(massKg, 1)} kg) → estimated class {klass.freightClass}.
          </p>
        </div>
        <div className={tableWrap}>
          <table className="w-full min-w-[22rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Freight class</th>
                <th className={th}>Density (lb/ft³)</th>
              </tr>
            </thead>
            <tbody>
              {NMFC_DENSITY_CLASS_TABLE.map((row) => (
                <tr key={row.freightClass}>
                  <td className={td}>{row.freightClass}</td>
                  <td className={td}>{row.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Approximate density bands for educational estimation—not a guarantee
          of official NMFC classification.
        </p>
      </section>

      <section id="fc-further" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Further steps</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Compare density with classification ranges.</li>
          <li>Check whether a small weight change moves the density band.</li>
          <li>Optimize pallet dimensions and reduce unused packaging volume.</li>
          <li>Review handling, stowability, and liability for your commodity.</li>
          <li>Confirm classification with the carrier or current NMFC docs.</li>
          <li>
            Use the Total Freight Cost section with your own CWT rate—estimates
            omit fuel, accessorials, and minimums.
          </li>
        </ul>
        <div className={calloutClass}>
          Need cubic meters for ocean or warehouse planning? Try the{' '}
          <Link
            href="/tools/cbm-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            CBM Calculator
          </Link>
          .
        </div>
      </section>

      <section id="fc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...FREIGHT_CLASS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
