import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateBatteryRuntime,
  calculateLeadAcidCapacity,
  calculateLithiumIonCapacity,
  calculateLoadCurrent,
  calculateRequiredCapacity,
} from './calculation';
import { BS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const i10 = calculateLoadCurrent(120, 12);
const ideal50 = calculateRequiredCapacity(10, 5);
const bn625 = calculateLeadAcidCapacity(10, 5, 20, 0);
const bnLi = calculateLithiumIonCapacity(10, 5, 20);
const runtimeEx = calculateBatteryRuntime(100, 10);

export function BatterySizeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Battery size (amp-hours) must cover the application load for the
          required duration while leaving a reserve of charge. Voltage sets the
          current drawn for a given wattage; chemistry affects how deeply you
          should discharge. This calculator sizes lead-acid and lithium-ion packs
          from watts, volts, hours, and reserve percentage.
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
          {' · '}
          <Link
            href="/tools/battery-charge-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Charge Time Calculator
          </Link>
          .
        </div>
      </section>

      <section id="bs-discharge" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate the discharging time of a battery?
        </h2>
        <div className={formulaBox}>
          <p className="font-semibold">Basic runtime</p>
          <p>Discharging Time (h) = Battery Capacity (Ah) / Load Current (A)</p>
          <p>
            Example: 100 Ah ÷ 10 A ≈ {runtimeEx} hours (ideal, no reserve)
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Real runtime is shorter when you apply a reserve, when discharge rates
          are high, or when temperature and age reduce capacity. For device-style
          mAh estimates with sleep modes, use the{' '}
          <Link
            href="/tools/battery-life-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Life Calculator
          </Link>
          .
        </p>
      </section>

      <section id="bs-lead" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I measure a lead-acid battery capacity?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Size the pack from load current, required duration, and the percentage
          of charge that must remain (Q). Lead-acid batteries are typically kept
          from deep cycling; manufacturers often recommend limited depth of
          discharge.
        </p>
        <div className={formulaBox}>
          <p className="font-semibold">Lead-acid sizing</p>
          <p>
            B<sub>n</sub> = (100 × I<sub>L</sub> × t) / (100 − Q) × (1 + e)
          </p>
          <p>
            I<sub>L</sub> = load current (A) · t = duration (h) · Q = reserve %
          </p>
          <p>
            e = documented correction only; this calculator uses <strong>e = 0</strong>{' '}
            (no invented Peukert factor).
          </p>
          <p>
            Example: I<sub>L</sub> = 10 A, t = 5 h, Q = 20% → B<sub>n</sub> ={' '}
            {bn625} Ah
          </p>
        </div>
      </section>

      <section id="bs-li" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I check the capacity of a lithium-ion battery after use?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Lithium-ion packs often allow deeper usable discharge than flooded
          lead-acid, but you still set a reserve Q for longevity and BMS cutoffs.
          Remaining charge on a known nominal pack is Nominal × SOC% / 100.
        </p>
        <div className={formulaBox}>
          <p className="font-semibold">Lithium-ion sizing</p>
          <p>
            B<sub>n</sub> = (100 × I<sub>L</sub> × t) / (100 − Q)
          </p>
          <p>
            Same example with Q = 20% → B<sub>n</sub> = {bnLi} Ah (matches
            lead-acid when e = 0)
          </p>
        </div>
        <div className={calloutClass}>
          Actual capacity depends on cell condition, temperature, age, and
          discharge rate. Datasheet Ah ratings are at specified test currents.
        </div>
      </section>

      <section id="bs-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use battery size calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the application load in watts.</li>
          <li>Select lead-acid or lithium-ion.</li>
          <li>Enter battery voltage.</li>
          <li>Enter required operating duration in hours.</li>
          <li>Enter reserve / remaining-charge percentage Q.</li>
          <li>Read the calculated load current I = P / V.</li>
          <li>Read required nominal capacity B<sub>n</sub>.</li>
        </ol>
        <div className={formulaBox}>
          <p className="font-semibold">Worked example</p>
          <p>
            Load = 120 W · V = 12 V → I = {i10} A · t = 5 h → ideal ={' '}
            {ideal50} Ah
          </p>
          <p>
            Q = 20% → usable 80% → B<sub>n</sub> = 10 × 5 / 0.80 = {bn625} Ah
          </p>
        </div>
        <div className={warnClass}>
          Do not routinely discharge beyond the manufacturer&apos;s recommended
          limits. Choose a pack with adequate rated Ah and current capability for
          peaks and cold weather.
        </div>
      </section>

      <section id="bs-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
