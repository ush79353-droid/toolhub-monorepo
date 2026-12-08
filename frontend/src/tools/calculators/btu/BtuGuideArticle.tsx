import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BTU_CAPACITY_TABLE, BTU_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';
const example =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-accent';

export function BtuGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="btu-what" className={h2}>
        What is a BTU?
      </h2>
      <p className={p}>
        A British Thermal Unit (BTU) is a traditional energy unit—roughly the
        heat needed to raise one pound of water by one degree Fahrenheit.
        Heating and cooling equipment is usually rated in <strong>BTU per
        hour</strong> (BTU/hr), a rate of energy transfer, not a one-time energy
        total.
      </p>
      <p className={p}>
        Choosing capacity carefully matters: undersized units struggle to reach
        setpoint; oversized units may short-cycle, waste energy, and manage
        humidity poorly. This page offers simplified estimates only.
      </p>
      <div className={callout}>
        Convert rooms to cooling BTU/hr with occupancy and climate factors, or
        estimate heating/cooling from volume and temperature difference—then
        confirm with a professional load when needed.
      </div>

      <h2 id="btu-size" className={h2}>
        Size and Ceiling Height
      </h2>
      <p className={p}>
        Floor area and ceiling height set room volume. High ceilings and
        open-plan spaces usually need more capacity than a low, closed room of
        the same footprint. The AC tool starts near 20 BTU per square foot and
        scales by height ÷ 8 ft.
      </p>
      <p className={p}>
        Rough capacity reference (not a definitive HVAC chart):
      </p>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[16rem] text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Area to cool (sq ft)</th>
              <th className="px-3 py-2">Approx. capacity (BTU/hr)</th>
            </tr>
          </thead>
          <tbody>
            {BTU_CAPACITY_TABLE.map((row, i) => (
              <tr
                key={row.area}
                className={`border-t border-border ${
                  i % 2 === 1 ? 'bg-muted/20' : 'bg-white'
                }`}
              >
                <td className="px-3 py-1.5 text-accent">{row.area}</td>
                <td className="px-3 py-1.5 tabular-nums text-muted-foreground">
                  {row.btu}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="btu-insulation" className={h2}>
        Insulation Condition
      </h2>
      <p className={p}>
        Insulation slows heat transfer through the building envelope. Better
        walls, ceilings, and windows (higher R-value, less leakage) usually lower
        heating and cooling demand. This calculator uses simplified categories
        (poor → excellent) as multipliers—not measured R-values.
      </p>

      <h2 id="btu-temp" className={h2}>
        Desired Temperature Increase or Decrease
      </h2>
      <p className={p}>
        Enter the <em>difference</em> between outdoor and desired indoor
        conditions, not the thermostat setpoint alone. Larger ΔT generally means
        a larger load.
      </p>
      <div className={example}>
        Outside 35°C, target 25°C → temperature difference = 10°C.
      </div>

      <h2 id="btu-other" className={h2}>
        Other Factors
      </h2>
      <ul className={ul}>
        <li>Occupants and appliance heat</li>
        <li>Sunlight, window size, and orientation</li>
        <li>Insulation, ceiling height, and layout</li>
        <li>Climate, ventilation, and air leakage</li>
        <li>Equipment efficiency and airflow</li>
      </ul>
      <p className={p}>
        Detailed HVAC design accounts for these beyond the simplified estimators
        on this page.
      </p>

      <h2 id="btu-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...BTU_FAQS]} />
      </div>
    </article>
  );
}
