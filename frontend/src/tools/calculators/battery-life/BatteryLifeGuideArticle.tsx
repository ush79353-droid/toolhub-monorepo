import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateAverageCurrent,
  calculateBatteryEnergy,
  calculateBatteryLifeFromCurrent,
  calculateBatteryLifeFromPower,
  calculateUsableCapacity,
} from './calculation';
import { BL_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const usable = calculateUsableCapacity(5000, 0.2);
const life8 = calculateBatteryLifeFromCurrent(usable, 500);
const avg = calculateAverageCurrent(200, 2, 10, 8);
const lifeSleep = calculateBatteryLifeFromCurrent(usable, avg);
const energy = calculateBatteryEnergy(5, 3.7);
const usableWh = calculateUsableCapacity(energy, 0.2);
const lifeW = calculateBatteryLifeFromPower(usableWh, 1.85);

export function BatteryLifeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Battery life is how long a pack can run a device before recharge.
          Capacity, discharge safety, and average load set the estimate. Sleep
          modes lower average consumption and extend runtime. This calculator
          supports continuous operation and awake/sleep cycles, using either
          current draw (mA) or wattage (with battery voltage).
        </p>
        <div className={calloutClass}>
          Related:{' '}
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

      <section id="bl-video" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Battery life calculation video
        </h2>
        <p className="mt-3 text-muted-foreground">
          A walkthrough of capacity, discharge safety, and load-based runtime.
          No third-party embed is published on this page without an approved
          asset—use the formulas and examples below, or browse the{' '}
          <a
            href="https://www.youtube.com/@OmegaCalculators"
            className="font-medium text-primary underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Omega Calculators YouTube channel
          </a>{' '}
          for related explainers when available.
        </p>
        <div
          className="mt-4 flex aspect-video w-full items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 px-4 text-center text-sm text-muted-foreground"
          role="img"
          aria-label="Video placeholder — no approved embed URL for this calculator"
        >
          Video placeholder (no approved embed URL)
        </div>
      </section>

      <section id="bl-runtime" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the battery runtime
        </h2>
        <p className="mt-3 text-muted-foreground">
          Usable capacity is the portion you allow the device to consume.
          Runtime is usable capacity divided by average consumption.
        </p>
        <div className={formulaBox}>
          <p className="font-semibold">Current-based life</p>
          <p>
            Usable (mAh) = Capacity × (1 − Discharge Safety)
          </p>
          <p>Battery Life (h) = Usable (mAh) / Average Current (mA)</p>
          <p>
            Equivalently: Life = Capacity / Consumption × (1 − Discharge
            Safety) when units match.
          </p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Worked example</p>
          <p>Capacity = 5,000 mAh · Safety = 20% · Load = 500 mA</p>
          <p>
            Usable = {usable} mAh → Life = {usable} / 500 = {life8} hours
          </p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Wattage-based life</p>
          <p>Energy (Wh) = Capacity (Ah) × Voltage (V)</p>
          <p>
            Usable Wh = Energy × (1 − Safety) → Life = Usable Wh / Power (W)
          </p>
          <p>
            Example: 5 Ah × 3.7 V = {energy} Wh · 20% safety → {usableWh} Wh
            ÷ 1.85 W = {lifeW} hours
          </p>
        </div>
        <div className={calloutClass}>
          Never divide mAh directly by watts. Convert to Wh with voltage first.
        </div>
      </section>

      <section id="bl-sleep" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How long will a battery last: sleep mode
        </h2>
        <p className="mt-3 text-muted-foreground">
          Many devices spend most of their time sleeping at low current, then
          wake briefly at higher draw. Use a time-weighted average before
          applying the life formula.
        </p>
        <div className={formulaBox}>
          <p className="font-semibold">Average consumption</p>
          <p>
            Avg = (C₁ × T₁ + C₂ × T₂) / (T₁ + T₂)
          </p>
          <p>Use the same time unit for T₁ and T₂ (converted to hours).</p>
        </div>
        <div className={formulaBox}>
          <p className="font-semibold">Worked example</p>
          <p>
            Awake 200 mA × 2 h · Sleep 10 mA × 8 h → Avg = {avg} mA
          </p>
          <p>
            Usable {usable} mAh ÷ {avg} mA ≈{' '}
            {Number(lifeSleep.toPrecision(6))} hours
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Lower sleep current stretches runtime far more than trimming a short
          awake burst of the same duration.
        </p>
      </section>

      <section id="bl-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
