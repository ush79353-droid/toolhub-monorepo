import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateDewPointC,
  round1,
} from './calculation';
import { DEW_POINT_COMFORT, DEW_POINT_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';
const formula =
  'mt-3 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-accent sm:text-sm';

const exampleTd = calculateDewPointC(20, 65);

export function DewPointGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="dp-humidity" className={h2}>
        What is humidity?
      </h2>
      <p className={p}>
        Humidity describes water vapor in the air. Absolute humidity is the mass
        of vapor in a volume of air (often g/m³). Relative humidity compares
        current vapor to the maximum the air can hold at the same temperature,
        as a percentage.
      </p>
      <p className={p}>
        Warmer air can hold more vapor. Heating a parcel without adding moisture
        lowers relative humidity; cooling raises it toward saturation and dew.
      </p>

      <h2 id="dp-what" className={h2}>
        What is dew point?
      </h2>
      <p className={p}>
        Dew point is the temperature to which air must be cooled (at constant
        moisture and pressure) to become saturated. Further cooling favors
        condensation on surfaces—dew on grass, fog in the air, or frost when
        below freezing.
      </p>
      <p className={p}>
        Low dew points mean drier air; high dew points mean more moisture and
        often muggier warm weather because sweat evaporates less efficiently.
        Dew point is a handy moisture measure because it is less skewed by air
        temperature swings than relative humidity alone.
      </p>

      <h2 id="dp-how" className={h2}>
        How to Calculate Dew Point
      </h2>
      <p className={p}>
        This calculator uses the Magnus–Tetens approximation. Internally all
        temperatures are converted to Celsius before solving.
      </p>
      <div className={formula}>
        γ = ln(RH/100) + (17.625 × T) / (243.04 + T)
        <br />
        Td = (243.04 × γ) / (17.625 − γ)
        <br />
        <span className="font-sans text-muted-foreground">
          T, Td in °C; RH in percent. Inverse modes solve RH from T+Td or T from
          RH+Td.
        </span>
      </div>
      <div className={callout}>
        Example: T = 20°C, RH = 65% → Td ≈ {round1(exampleTd)}°C. Leaving dew
        point empty and entering those two values yields the same result in the
        calculator.
      </div>

      <h2 id="dp-levels" className={h2}>
        Understanding Dew Point Levels
      </h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[18rem] text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Dew Point</th>
              <th className="px-3 py-2">Description</th>
              <th className="px-3 py-2">General Comfort</th>
            </tr>
          </thead>
          <tbody>
            {DEW_POINT_COMFORT.map((row, i) => (
              <tr
                key={row.range}
                className={`border-t border-border ${
                  i % 2 === 1 ? 'bg-muted/20' : 'bg-white'
                }`}
              >
                <td className="px-3 py-1.5 font-medium text-accent">
                  {row.range}
                </td>
                <td className="px-3 py-1.5 text-muted-foreground">
                  {row.description}
                </td>
                <td className="px-3 py-1.5 text-muted-foreground">
                  {row.comfort}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={p}>
        Ranges are approximate. Perceived comfort also depends on air
        temperature, activity, clothing, and airflow.
      </p>

      <h2 id="dp-uses" className={h2}>
        Where is Dew Point Used?
      </h2>
      <ul className={ul}>
        <li>Weather: moisture, fog, and condensation risk</li>
        <li>Agriculture and greenhouses: crop and irrigation moisture</li>
        <li>HVAC: indoor humidity control and condensation prevention</li>
        <li>Aviation and industry: visibility, drying, and storage</li>
        <li>Buildings: mold risk, insulation, and ventilation planning</li>
      </ul>

      <h2 id="dp-vs" className={h2}>
        Dew Point vs Relative Humidity
      </h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[16rem] text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Dew Point</th>
              <th className="px-3 py-2">Relative Humidity</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border">
              <td className="px-3 py-1.5 text-muted-foreground">
                Moisture as a temperature (°C/°F)
              </td>
              <td className="px-3 py-1.5 text-muted-foreground">
                Moisture vs saturation (%)
              </td>
            </tr>
            <tr className="border-t border-border bg-muted/20">
              <td className="px-3 py-1.5 text-muted-foreground">
                Less skewed by air-temperature swings
              </td>
              <td className="px-3 py-1.5 text-muted-foreground">
                Changes when T changes even if vapor mass is fixed
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={p}>
        Related tools: Heat Index Calculator and Wind Chill Calculator for
        feels-like estimates in hot or cold conditions.
      </p>

      <h2 id="dp-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...DEW_POINT_FAQS]} />
      </div>
    </article>
  );
}
