import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateEtHorsepower, calculateTrapHorsepower, formatHp } from './calculation';
import { ENGINE_HP_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const formula =
  'mt-3 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-accent sm:text-sm';
const card =
  'mt-3 rounded-xl border border-border bg-muted/15 px-4 py-3 text-sm text-accent';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

const etEx = calculateEtHorsepower({
  weight: 5000,
  weightUnit: 'lb',
  et: 20,
  timeUnit: 's',
});
const trapEx = calculateTrapHorsepower({
  weight: 5000,
  weightUnit: 'lb',
  speed: 70,
  speedUnit: 'mph',
});

export function EngineHorsepowerGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="ehp-et" className={h2}>
        The Elapsed Time (ET) Method
      </h2>
      <p className={p}>
        Estimate horsepower from vehicle weight and quarter-mile elapsed time
        (402.3 m). Normalize weight to pounds and ET to seconds, then apply:
      </p>
      <div className={formula}>HP = Weight / (ET / 5.825)³</div>
      <div className={card}>
        <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs">
          {etEx.breakdown}
        </pre>
        <p className="mt-2 text-xs text-muted-foreground">
          ≈ {formatHp(etEx.horsepower)} HP
        </p>
      </div>

      <h2 id="ehp-trap" className={h2}>
        The Trap-Speed Method
      </h2>
      <p className={p}>
        Use weight and trap speed at the quarter-mile mark (not average speed).
        Normalize to pounds and mph:
      </p>
      <div className={formula}>HP = Weight × (Speed / 234)³</div>
      <div className={card}>
        <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs">
          {trapEx.breakdown}
        </pre>
        <p className="mt-2 text-xs text-muted-foreground">
          ≈ {formatHp(trapEx.horsepower)} HP
        </p>
      </div>

      <h2 id="ehp-precautions" className={h2}>
        Precautions
      </h2>
      <p className={p}>
        Measuring ET or trap speed at maximum output requires care. Drivers must
        know what they are doing—inexperienced drivers can cause serious
        accidents. Do not measure on public streets or highways. Use legal drag
        strips or race tracks, confirm safety equipment, tire condition, engine
        tune, and brakes. Performance testing belongs only in controlled, legal
        environments.
      </p>

      <h2 id="ehp-what" className={h2}>
        What Is Horsepower?
      </h2>
      <p className={p}>
        Horsepower measures power—the rate of doing work. James Watt popularized
        the unit to compare steam engines with draft horses. Mechanical
        horsepower is still a common engine-performance unit:
      </p>
      <div className={formula}>1 HP ≈ 745.7 W</div>
      <p className={p}>
        Metric horsepower (PS) is slightly different (~735.5 W). Mechanical and
        metric horsepower are related but not identical.
      </p>

      <h2 id="ehp-measure" className={h2}>
        Measuring Horsepower
      </h2>
      <p className={p}>
        Dynos measure torque and rotational speed. Engine dynos measure at the
        crank; chassis dynos measure at the wheels. With torque in lb·ft and RPM
        in revolutions per minute:
      </p>
      <div className={formula}>HP = (Torque × RPM) / 5252</div>
      <p className={p}>
        Measured horsepower depends on setup and whether power is taken at the
        engine or wheels.
      </p>

      <h2 id="ehp-gross-net" className={h2}>
        Gross or Net Horsepower
      </h2>
      <p className={p}>
        Gross horsepower reflects engine output under specified test conditions
        without the full accessory load. Net horsepower includes specified
        accessories (alternator, water pump, power steering, exhaust) and better
        represents real vehicle performance. Drivetrain losses further reduce
        wheel horsepower versus engine output.
      </p>

      <h2 id="ehp-torque" className={h2}>
        Horsepower Versus Torque
      </h2>
      <p className={p}>
        Torque is rotational force; horsepower is how quickly that work is done.
        They are linked through RPM:
      </p>
      <div className={formula}>HP = (Torque × RPM) / 5252</div>
      <p className={p}>
        They are related but not interchangeable. Higher RPM can raise horsepower
        even if torque falls, depending on the engine curve and gearing.
      </p>

      <h2 id="ehp-perf" className={h2}>
        Horsepower and Performance
      </h2>
      <p className={p}>
        Acceleration and quarter-mile results also depend on power-to-weight
        ratio, aero drag, tire traction, gear ratios, and drivetrain efficiency.
        Two vehicles with the same horsepower can perform differently. These
        calculators give estimates, not exact dyno numbers.
      </p>
      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/horsepower-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Horsepower Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/wheel-horsepower-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Wheel Horsepower Calculator
        </Link>
      </div>

      <h2 id="ehp-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...ENGINE_HP_FAQS]} />
      </div>
    </article>
  );
}
