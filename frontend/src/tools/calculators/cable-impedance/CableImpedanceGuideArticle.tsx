import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  acosh,
  calculateCoaxialImpedance,
  calculateTwistedPairImpedance,
} from './calculation';
import { CI_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const zCoax = calculateCoaxialImpedance(5, 1, 2.25);
const zTp = calculateTwistedPairImpedance(1.5, 0.5, 2.25);
const zTpExpected = (120 / Math.sqrt(2.25)) * acosh(3);

export function CableImpedanceGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Cable impedance—more precisely characteristic impedance—sets how
          traveling waves relate voltage and current on a transmission line.
          Geometry and dielectric permittivity control Z₀. Matching impedances
          reduces reflections. This calculator estimates Z₀, C′, L′, and delay
          for coaxial and idealized twisted-pair models.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/battery-size-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Size Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/amdahls-law-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Amdahl&apos;s Law Calculator
          </Link>
          .
        </div>
      </section>

      <section id="ci-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use Omega&apos;s Cable Impedance Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Coaxial or Twisted Pair.</li>
          <li>Enter conductor dimensions in millimeters.</li>
          <li>Enter relative dielectric permittivity εr.</li>
          <li>Optionally enter cable length for total delay.</li>
          <li>Review impedance, capacitance, delay, and inductance.</li>
          <li>Change inputs to compare configurations.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Each cable type uses a different formula. Cutoff frequency is marked
          not applicable for these TEM models.
        </p>
      </section>

      <section id="ci-def" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Impedance definition: What is impedance?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Electrical impedance combines resistance and reactance. Characteristic
          impedance Z₀ of a transmission line is the ratio V/I for a forward
          traveling wave. It is not the DC resistance of the copper. When a load
          differs from Z₀, part of the wave reflects.
        </p>
      </section>

      <section id="ci-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Impedance formula: How to calculate impedance?
        </h2>
        <div className={formulaBox}>
          <p className="font-semibold">Coaxial (ideal homogeneous dielectric)</p>
          <p>Z₀ = (60 / √εr) ln(D / d)</p>
          <p>D = shield inner diameter · d = inner conductor diameter</p>
          <p>
            Example: d = 1 mm, D = 5 mm, εr = 2.25 → Z₀ = 40 ln(5) ≈{' '}
            {Number(zCoax.toPrecision(6))} Ω
          </p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">
            Twisted pair (idealized two-wire differential)
          </p>
          <p>Z₀ = (120 / √εr) acosh(s / d)</p>
          <p>s = center-to-center spacing · d = conductor diameter · s &gt; d</p>
          <p>
            Example: d = 0.5 mm, s = 1.5 mm, εr = 2.25 → Z₀ ≈{' '}
            {Number(zTp.toPrecision(6))} Ω
            {Math.abs(zTp - zTpExpected) < 1e-9 ? '' : ''}
          </p>
          <p>
            Approximation only—commercial twisted pair depends on twist,
            insulation, and frequency.
          </p>
        </div>
        <div className={calloutClass}>
          Capacitance and inductance follow TEM relations; delay per meter is
          √εr / c. TEM coaxial lines do not have a conventional TEM cutoff
          frequency in this calculator.
        </div>
      </section>

      <section id="ci-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CI_FAQS]} />
        </div>
      </section>
    </article>
  );
}
