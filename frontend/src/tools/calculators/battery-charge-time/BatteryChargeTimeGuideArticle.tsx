import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BCT_FAQS } from './content';

export function BatteryChargeTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Battery Charge Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Charging time matters for phones, tools, EVs accessories, and backup
          banks. Larger capacity takes longer at the same current; higher
          charging current shortens the estimate; a partially charged pack needs
          less remaining energy. This calculator estimates remaining charge time
          from capacity, current, state of charge (SOC), and a chemistry-based
          efficiency assumption. Related:{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          ,{' '}
          <Link
            href="/tools/tesla-charging-cost-calculator"
            className="text-primary hover:underline"
          >
            Tesla Charging Cost Calculator
          </Link>
          .
        </p>
      </section>

      <section id="quick-guide" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculating battery charge time: a quick guide
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Available capacity</strong> is the
          unfilled portion of the pack:
        </p>
        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-sm text-amber-950">
          AvailableCapacity = Capacity × (1 − SOC/100)
          <br />
          EffectiveCurrent = Current × Efficiency
          <br />
          ChargingTime = AvailableCapacity ÷ EffectiveCurrent
        </div>
        <p className="mt-3 text-muted-foreground">
          Rated charger current is not always fully delivered into the cells.
          The efficiency factor is a planning assumption by chemistry—not a lab
          measurement—and real chargers often taper current near full charge.
        </p>
      </section>

      <section id="car-battery-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How long does it take to charge a car battery? Example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Capacity <strong className="text-accent">200 Ah</strong>, SOC{' '}
          <strong className="text-accent">40%</strong>, charging current{' '}
          <strong className="text-accent">40 A</strong>, assumed efficiency{' '}
          <strong className="text-accent">90%</strong>:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Remaining = 200 × (1 − 0.40) = 120 Ah</li>
          <li>Effective current = 40 × 0.90 = 36 A</li>
          <li>Time = 120 ÷ 36 ≈ 3.333 hours ≈ 3 hours 20 minutes</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Automotive lead-acid chargers often use multi-stage profiles; this
          simplified Ah/current model is only a baseline estimate.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use battery charge time calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter battery capacity.</li>
          <li>Select Ah or mAh.</li>
          <li>Enter charging current.</li>
          <li>Select A or mA.</li>
          <li>Enter the current state of charge (0–100%).</li>
          <li>Select battery chemistry.</li>
          <li>Read the automatically calculated charging time.</li>
        </ol>
      </section>

      <section id="factors" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Factors affecting battery charging time
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Battery capacity and starting SOC</li>
          <li>Charging current and charger limits</li>
          <li>Chemistry and assumed charging efficiency</li>
          <li>Temperature and battery age/condition</li>
          <li>CC/CV profiles and taper near full charge</li>
          <li>Battery management system (BMS) constraints</li>
        </ul>
      </section>

      <section id="battery-charge-time-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...BCT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
