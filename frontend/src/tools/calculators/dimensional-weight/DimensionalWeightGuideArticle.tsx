import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  applyCarrierRounding,
  calculateDimensionalWeight,
  calculatePackageVolume,
  formatNum,
  lengthToMeters,
} from './calculation';
import { DW_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const L = lengthToMeters(70, 'in');
const W = lengthToMeters(14, 'in');
const H = lengthToMeters(14, 'in');
const vol = calculatePackageVolume(L, W, H);
const upsRaw = calculateDimensionalWeight(vol.in3, 139)!;
const uspsRaw = calculateDimensionalWeight(vol.in3, 166)!;

export function DimensionalWeightGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Dimensional Weight Calculator estimates volumetric shipping
          weight for UPS, FedEx, and USPS using package dimensions and
          configurable divisors, then compares them with actual weight for a
          billable estimate. Factors are illustrative—not live tariffs.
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
            href="/tools/container-loading-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Container Loading Calculator
          </Link>
          .
        </div>
      </section>

      <section id="dw-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is and how to calculate dimensional weight?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Dimensional (volumetric) weight converts package size into a weight
          used for pricing when cargo is light but bulky. Carriers often charge
          the greater of actual and dimensional weight.
        </p>
        <div className={formulaBox}>
          <p className="font-medium">
            Dimensional Weight = (L × W × H) ÷ Dimensional Factor
          </p>
          <p>
            Use in³ with an imperial divisor (e.g. 139) for pounds, or cm³ with
            a metric divisor for kilograms.
          </p>
        </div>
      </section>

      <section id="dw-ups" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          UPS dimensional weight calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          This tool defaults to an illustrative UPS divisor of 139 (in³/lb) or
          5000 (cm³/kg). Override the factor for your service. Billable weight
          is max(actual, DIM) with optional whole-unit rounding.
        </p>
      </section>

      <section id="dw-fedex" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          FedEx dimensional weight calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          FedEx also commonly uses size-based divisors; 139 appears in many
          educational examples but is not universal. Configure the FedEx factor
          field to match your quote sheet.
        </p>
      </section>

      <section id="dw-usps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">USPS calculator</h2>
        <p className="mt-3 text-muted-foreground">
          USPS dimensional weight applies only to certain products and size
          conditions. Here we use an educational gate (longest side &gt; 12 in)
          and illustrative divisor 166 (in³/lb). Smaller packages may bill on
          actual weight only in this model.
        </p>
      </section>

      <section id="dw-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Example of calculations
        </h2>
        <p className="mt-3 text-muted-foreground">
          Package 70 × 14 × 14 inches:
        </p>
        <div className={formulaBox}>
          <p>Volume = 70 × 14 × 14 = {formatNum(vol.in3, 0)} in³</p>
          <p>
            UPS/FedEx @ 139: {formatNum(vol.in3, 0)} ÷ 139 ≈{' '}
            {formatNum(upsRaw, 2)} lb
            {` → round-up ${applyCarrierRounding(upsRaw, true)} lb`}
          </p>
          <p>
            USPS @ 166: {formatNum(vol.in3, 0)} ÷ 166 ≈{' '}
            {formatNum(uspsRaw, 2)} lb
            {` → round-up ${applyCarrierRounding(uspsRaw, true)} lb`}
          </p>
          <p>
            Final billed weight can still differ after live carrier rounding and
            service rules.
          </p>
        </div>
      </section>

      <section id="dw-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DW_FAQS]} />
        </div>
      </section>
    </article>
  );
}
