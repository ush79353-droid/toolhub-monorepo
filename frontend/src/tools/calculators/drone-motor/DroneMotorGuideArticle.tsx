import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { generateDroneMotorResult } from './calculation';
import { DM_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnBox =
  'mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const demo = generateDroneMotorResult({
  droneG: 500,
  batteryG: 150,
  equipmentG: 50,
  thrustRatio: 2,
  motorCount: 4,
  totalUnit: 'g',
  thrustUnit: 'g',
});

export function DroneMotorGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Drone Motor Calculator estimates how much thrust your motors need
          from drone, battery, and equipment weight plus a chosen
          thrust-to-weight ratio and motor count.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/drone-flight-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Drone Flight Time Calculator
          </Link>
          .
        </div>
      </section>

      <section id="dm-weigh" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How much does your drone weigh?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Total all-up weight drives motor sizing. Split mass into frame/drone,
          battery, and equipment/payload, then sum in consistent units.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Drone weight</strong> — frame,
            motors, props, landing gear, core electronics.
          </li>
          <li>
            <strong className="text-accent">Battery weight</strong> — LiPo pack
            mass.
          </li>
          <li>
            <strong className="text-accent">Equipment weight</strong> — camera,
            FPV, GPS, payload.
          </li>
        </ul>
        <div className={formulaBox}>
          <p>
            Example: 500 g + 150 g + 50 g ={' '}
            <strong>{demo.displayTotalWeight}</strong>.
          </p>
        </div>
      </section>

      <section id="dm-tw" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Drone thrust to weight ratio
        </h2>
        <p className="mt-3 text-muted-foreground">
          A <strong className="text-accent">2:1</strong> ratio means total
          thrust is twice AUW—typical for many camera platforms. A{' '}
          <strong className="text-accent">3:1</strong> ratio leaves more
          punch for freestyle or heavy winds. Higher ratios need motors,
          props, and batteries that can deliver the current.
        </p>
        <div className={calloutClass}>
          The ratio is a design target, not a guarantee of flight performance.
        </div>
      </section>

      <section id="dm-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculating the motor thrust: an example
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Total weight: 500 + 150 + 50 = 700 g.</li>
          <li>Thrust-to-weight ratio: 2:1.</li>
          <li>Total required thrust: 700 × 2 = 1400 g.</li>
          <li>Motors: 4.</li>
          <li>Thrust per motor: 1400 / 4 = 350 g.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Calculator output: {demo.displayTotalThrust} total ·{' '}
            {demo.displayThrustPerMotor} each · {demo.displayRatio}.
          </p>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Required thrust is a design target—compare against measured motor +
          prop thrust at your battery voltage, not just a nameplate peak.
        </p>
      </section>

      <section id="dm-build" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Final step: build your drone
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Determine total drone weight.</li>
          <li>Select a suitable thrust-to-weight ratio.</li>
          <li>Calculate required total thrust.</li>
          <li>Divide by the number of motors.</li>
          <li>Compare against motor/prop thrust tables.</li>
          <li>Confirm battery and ESC current capability.</li>
          <li>Account for payload, temperature, and wind.</li>
          <li>Keep a safety margin.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Also check KV, prop diameter/pitch, cell count, ESC rating, max
          motor current, efficiency, and thermal limits.
        </p>
        <div className={warnBox}>
          This calculator estimates the required thrust target. Verify motor
          selection with manufacturer thrust tables and compatible battery,
          ESC, and propeller specifications.
        </div>
      </section>

      <section id="dm-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DM_FAQS]} />
        </div>
      </section>
    </article>
  );
}
