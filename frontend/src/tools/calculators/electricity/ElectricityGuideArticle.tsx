import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  APPLIANCE_TABLE_GROUPS,
  ELECTRICITY_FAQS,
  ENERGY_SAVING_TIPS,
} from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const formula =
  'mt-3 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-accent sm:text-sm';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

export function ElectricityGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="el-units" className={h2}>
        Units of Electricity
      </h2>
      <p className={p}>
        Appliance power is commonly rated in watts (W). A kilowatt (kW) is 1,000
        watts. Energy use over time is measured in kilowatt-hours (kWh)—the unit
        most electricity bills use.
      </p>
      <div className={formula}>
        1 kW = 1000 W
        <br />
        E = P × t
        <br />
        <span className="font-sans text-muted-foreground">
          Power (P) is a rate; energy (E) is power × time. kWh ≠ kW.
        </span>
      </div>
      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/ohms-law-calculator"
          className="font-medium underline-offset-2 hover:underline"
        >
          Ohms Law Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/resistor-calculator"
          className="font-medium underline-offset-2 hover:underline"
        >
          Resistor Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/btu-calculator"
          className="font-medium underline-offset-2 hover:underline"
        >
          BTU Calculator
        </Link>
      </div>

      <h2 id="el-btu" className={h2}>
        BTU and BTU/h
      </h2>
      <p className={p}>
        A British thermal unit (BTU) measures heat energy. BTU/h measures heating
        or cooling power. HVAC nameplates often list BTU/h; convert carefully
        when estimating electrical load.
      </p>
      <div className={formula}>
        1 BTU ≈ 0.293071 Wh ≈ 0.000293071 kWh
        <br />
        1 kWh ≈ 3412 BTU
      </div>

      <h2 id="el-hp" className={h2}>
        Horsepower
      </h2>
      <p className={p}>
        Horsepower (hp) describes mechanical power for motors and engines.
        Definitions differ by context.
      </p>
      <div className={formula}>
        1 mechanical hp = 745.7 W
        <br />
        1 metric hp = 735.5 W
      </div>

      <h2 id="el-ton" className={h2}>
        Ton of Refrigeration
      </h2>
      <p className={p}>
        A ton of refrigeration measures cooling capacity, often used for air
        conditioners.
      </p>
      <div className={formula}>
        1 ton ≈ 3517 W ≈ 12,000 BTU/h
      </div>

      <h2 id="el-table" className={h2}>
        Amount of Energy Used by Common Appliances
      </h2>
      <p className={p}>
        Approximate wattage ranges for planning. Actual devices vary by size,
        efficiency, and cycle.
      </p>
      {APPLIANCE_TABLE_GROUPS.map((group) => (
        <div key={group.title} className="mt-4">
          <h3 className="text-sm font-semibold text-accent">{group.title}</h3>
          <div className="mt-2 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[18rem] text-left text-sm">
              <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 font-medium">Appliance</th>
                  <th className="px-3 py-2 font-medium">Estimated wattage (W)</th>
                </tr>
              </thead>
              <tbody>
                {group.rows.map((row, i) => (
                  <tr
                    key={row.id}
                    className={i % 2 === 0 ? 'bg-white' : 'bg-muted/20'}
                  >
                    <td className="px-3 py-2 text-accent">{row.label}</td>
                    <td className="px-3 py-2 tabular-nums text-muted-foreground">
                      {row.minW.toLocaleString()}–{row.maxW.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      <h2 id="el-tips" className={h2}>
        Energy Saving Tips
      </h2>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-muted-foreground">
        {ENERGY_SAVING_TIPS.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ol>
      <p className={p}>
        Tips are general guidance—savings depend on your climate, tariffs, and
        equipment.
      </p>

      <h2 id="el-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...ELECTRICITY_FAQS]} />
      </div>
    </article>
  );
}
