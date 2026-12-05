import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateAverageAmpDrawFromWeight,
  calculateEstimatedFlightTimeMin,
  calculateUsableBatteryCapacity,
  generateDroneFlightResult,
} from './calculation';
import { DFT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnBox =
  'mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const demo = generateDroneFlightResult({
  capacityAh: 5,
  dischargePercent: 80,
  voltageV: 36,
  auwKg: 2.5,
  measuredFlightMin: null,
  powerWPerKg: 170,
});
const amp = calculateAverageAmpDrawFromWeight(2.5, 170, 36);
const usable = calculateUsableBatteryCapacity(5, 80);
const mins = calculateEstimatedFlightTimeMin(usable, amp);

export function DroneFlightTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Drone Flight Time Calculator estimates how long a multirotor can
          stay airborne from usable battery capacity and average current. Enter
          pack Ah, discharge limit, and voltage; then either a measured flight
          duration or AUW with an estimated W/kg assumption.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/battery-life-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Life Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/battery-capacity-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Capacity Calculator
          </Link>
          .
        </div>
      </section>

      <section id="dft-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Drone flight time formula
        </h2>
        <div className={formulaBox}>
          <p className="font-semibold">
            Flight time (h) = Capacity × Discharge ÷ Average amp draw
          </p>
          <p>
            Capacity in Ah · Discharge as a fraction (80% → 0.8) · Current in A.
            Minutes = hours × 60.
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: 5 Ah × 0.80 = 4 Ah usable. At 12 A average, time = 4/12 h =
          20 minutes. LiPo packs are rarely planned to 0% discharge—leave a
          landing reserve.
        </p>
      </section>

      <section id="dft-amp" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the amp draw
        </h2>
        <p className="mt-3 text-muted-foreground">
          From a measured flight: Average A = usable Ah ÷ flight hours. From
          weight: Average A = (AUW × W/kg) ÷ battery voltage, since Power (W) =
          AUW × W/kg and A = W ÷ V.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">AUW</strong> — all-up weight (kg).
          </li>
          <li>
            <strong className="text-accent">W/kg</strong> — estimated electrical
            power density (not universal).
          </li>
          <li>
            <strong className="text-accent">Voltage</strong> — pack volts.
          </li>
        </ul>
        <div className={calloutClass}>
          Measured current (from a known flight) is more trustworthy than a
          generic W/kg guess. This calculator prioritizes measured flight time
          when both are present.
        </div>
      </section>

      <section id="dft-quad" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Quadcopter flight time calculation
        </h2>
        <p className="mt-3 text-muted-foreground">
          Illustrative estimate (not a universal quad spec):
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Discharge limit 80%.</li>
          <li>Battery voltage 36 V.</li>
          <li>AUW 2.5 kg.</li>
          <li>Estimated 170 W/kg → power 425 W.</li>
          <li>
            Average amp draw = 425 / 36 ≈ {Number(amp.toPrecision(6))} A.
          </li>
          <li>
            With 5 Ah pack, usable 4 Ah → flight ≈{' '}
            {Number(mins.toPrecision(6))} min.
          </li>
        </ol>
        <div className={formulaBox}>
          <p>
            Model output for these inputs: {demo.displayAmpDraw} ·{' '}
            {demo.displayFlightMin} · energy {demo.displayEnergyWh}.
          </p>
        </div>
      </section>

      <section id="dft-modes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Various flying modes
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Hovering</strong> — often a baseline
            current; still depends on AUW and efficiency.
          </li>
          <li>
            <strong className="text-accent">Light flight</strong> — gentle
            maneuvering may draw less than aggressive flying.
          </li>
          <li>
            <strong className="text-accent">Aggressive flight</strong> —
            hard acceleration raises average amps.
          </li>
          <li>
            <strong className="text-accent">Windy conditions</strong> — motors
            fight the wind; endurance can drop.
          </li>
          <li>
            <strong className="text-accent">Payload</strong> — extra mass
            increases AUW and power demand.
          </li>
        </ul>
        <div className={warnBox}>
          Actual flight time depends on the full drone configuration and
          environment. Treat calculator output as a planning estimate and land
          with reserve.
        </div>
      </section>

      <section id="dft-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DFT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
