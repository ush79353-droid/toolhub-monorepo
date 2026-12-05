import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateBatteryCapacity,
  calculateBatteryRuntimeFromPower,
  calculateCRate,
  calculateChargingTime,
  calculateDischargeCurrent,
  calculateDischargingTime,
  calculateStoredEnergy,
  calculateUsableCapacity,
  convertCapacityToAh,
} from './calculation';
import { BC_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const e1200 = calculateStoredEnergy(12, 100);
const medical = calculateStoredEnergy(12, 7);
const droneAh = convertCapacityToAh(2200, 'mAh');
const droneWh = calculateStoredEnergy(11.1, droneAh);
const qFromE = calculateBatteryCapacity(26.4, 12);
const crate = calculateCRate(50, 100);
const iFromC = calculateDischargeCurrent(0.5, 100);
const chargeT = calculateChargingTime({
  capacityAh: 100,
  initialSoc: 0.2,
  targetSoc: 1,
  chargeCurrentA: 20,
  efficiency: 0.9,
});
const usable = calculateUsableCapacity(100, 0.8);
const discT = calculateDischargingTime(usable, 20);
const runtime = calculateBatteryRuntimeFromPower(1000, 100);

export function BatteryCapacityGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Battery capacity tells you how much charge a pack can store (amp-hours)
          and—with voltage—how much energy it holds (watt-hours). This calculator
          converts voltage and capacity into stored energy and estimates C-rate,
          charge time, discharge time, and runtime.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/battery-charge-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Charge Time Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/led-savings-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            LED Savings Calculator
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

      <section id="bc-ah" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What are battery amp-hours?
        </h2>
        <p className="mt-3 text-muted-foreground">
          An amp-hour (Ah) is a unit of electric charge. A 100 Ah battery can
          theoretically deliver 100 A for one hour, or 10 A for ten hours, at
          rated conditions. Milliamp-hours are common for small packs:{' '}
          <strong className="text-accent">1 Ah = 1,000 mAh</strong>.
        </p>
        <p className="mt-3 text-muted-foreground">
          Capacity alone does not fix energy: you also need voltage. Ah measures
          charge; Wh = V × Ah measures stored energy. Runtime depends on the
          load current or power and how deeply you may discharge the pack.
        </p>
      </section>

      <section id="bc-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Battery capacity formula
        </h2>
        <div className={formulaBox}>
          <p className="font-semibold">Electrical power</p>
          <p>P = V × I</p>
          <p>P in watts, V in volts, I in amperes</p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Stored energy</p>
          <p>E = V × Q</p>
          <p>E in watt-hours, Q in amp-hours</p>
          <p>
            Example: 12 V × 100 Ah = {e1200} Wh · Medical 12 V × 7 Ah ={' '}
            {medical} Wh · Drone 11.1 V × 2.2 Ah = {droneWh} Wh
          </p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Capacity from energy</p>
          <p>Q = E / V</p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Runtime (current load)</p>
          <p>t = Q / I</p>
          <p>Usable Q often = nominal Q × depth of discharge</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          These are ideal DC relationships. Real packs lose capacity at high
          C-rates, in cold weather, and with age.
        </p>
      </section>

      <section id="bc-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate amp-hours?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Note the battery voltage.</li>
          <li>Find stored energy (Wh) or rated capacity.</li>
          <li>Use E = V × Q or Q = E / V.</li>
          <li>Convert mAh ↔ Ah when needed (÷ or × 1,000).</li>
          <li>Review usable capacity after applying DoD limits.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Example: E = 26.4 Wh, V = 12 V → Q = 26.4 / 12 = {qFromE} Ah
          </p>
        </div>
      </section>

      <section id="bc-other" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Battery capacity calculator — other battery parameters
        </h2>
        <div className={formulaBox}>
          <p className="font-semibold">C-rate</p>
          <p>C-rate = I / Q → 50 A / 100 Ah = {crate}C</p>
          <p>I = C-rate × Q → 0.5C × 100 Ah = {iFromC} A</p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Charging time</p>
          <p>
            t = Q × (SOC<sub>target</sub> − SOC<sub>init</sub>) / (I × η)
          </p>
          <p>
            100 Ah · 20%→100% · 20 A · 90% → ≈{' '}
            {Number(chargeT.toPrecision(4))} h
          </p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Discharge time</p>
          <p>
            Usable = 100 Ah × 80% = {usable} Ah → t = {usable}/20 = {discT}{' '}
            h
          </p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Runtime from energy</p>
          <p>
            1,000 Wh / 100 W = {runtime} h
          </p>
        </div>
        <div className={calloutClass}>
          Treat charge and runtime figures as planning estimates—not charger
          or BMS guarantees. See also the{' '}
          <Link
            href="/tools/battery-charge-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Charge Time Calculator
          </Link>
          .
        </div>
      </section>

      <section id="bc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
