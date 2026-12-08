import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateHeatIndexFromHumidity,
  celsiusToFahrenheit,
  round1,
} from './calculation';
import { HeatIndexChart } from './HeatIndexChart';
import { HEAT_INDEX_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';
const formula =
  'mt-3 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-accent sm:text-sm';

const example = calculateHeatIndexFromHumidity({
  airTemp: 30,
  airUnit: 'C',
  humidity: 70,
});

export function HeatIndexGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="hi-what" className={h2}>
        What is Heat Index?
      </h2>
      <p className={p}>
        Heat index (apparent or feels-like temperature) estimates how hot
        conditions feel by combining air temperature and relative humidity.
        Higher humidity reduces sweat evaporation, so the body cools less
        effectively and the same thermometer reading can feel hotter.
      </p>
      <p className={p}>
        Official charts generally assume shade and light wind. Direct sunlight
        can raise exposure well above the calculated index.
      </p>

      <h2 id="hi-how" className={h2}>
        How to Calculate Heat Index?
      </h2>
      <p className={p}>
        Convert temperature to Fahrenheit when needed, then apply NOAA/NWS
        guidance: a Steadman simplified check for cooler values, and the
        Rothfusz regression with humidity adjustments when the index is in the
        warm range.
      </p>
      <div className={formula}>
        HI = −42.379 + 2.04901523T + 10.14333127RH − 0.22475541T·RH
        <br />
        − 0.00683783T² − 0.05481717RH² + 0.00122874T²·RH + 0.00085282T·RH²
        <br />− 0.00000199T²·RH²
        <br />
        <span className="font-sans text-muted-foreground">
          T and HI in °F; RH in percent. NWS low/high humidity adjustments may
          apply.
        </span>
      </div>
      <div className={callout}>
        Example: 30°C ({round1(celsiusToFahrenheit(30))}°F) at 70% RH → heat
        index {example.heatIndexFormatted} ({example.categoryLabel}).
      </div>

      <h2 id="hi-chart" className={h2}>
        Heat Index Chart
      </h2>
      <p className={p}>
        Approximate feels-like temperatures (°F) from the same algorithm:
      </p>
      <HeatIndexChart />

      <h2 id="hi-effects" className={h2}>
        Potential Effects of Heat Index
      </h2>
      <ul className={ul}>
        <li>
          <strong>Caution:</strong> fatigue possible with prolonged activity —
          hydrate and rest in shade.
        </li>
        <li>
          <strong>Extreme Caution:</strong> heat cramps/exhaustion more likely —
          limit outdoor work.
        </li>
        <li>
          <strong>Danger:</strong> cramps and exhaustion likely; heat stroke
          possible.
        </li>
        <li>
          <strong>Extreme Danger:</strong> heat stroke risk is very high —
          seek cool shelter.
        </li>
      </ul>
      <p className={p}>
        Categories describe potential risk, not individual medical outcomes.
      </p>

      <h2 id="hi-table" className={h2}>
        Effects of the Heat Index
      </h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[18rem] text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Celsius</th>
              <th className="px-3 py-2">Fahrenheit</th>
              <th className="px-3 py-2">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border bg-amber-50">
              <td className="px-3 py-1.5">27–32°C</td>
              <td className="px-3 py-1.5">80–90°F</td>
              <td className="px-3 py-1.5 text-muted-foreground">
                Caution: fatigue possible
              </td>
            </tr>
            <tr className="border-t border-border bg-orange-100">
              <td className="px-3 py-1.5">32–39°C</td>
              <td className="px-3 py-1.5">90–103°F</td>
              <td className="px-3 py-1.5 text-muted-foreground">
                Extreme caution: cramps/exhaustion possible
              </td>
            </tr>
            <tr className="border-t border-border bg-orange-200">
              <td className="px-3 py-1.5">39–52°C</td>
              <td className="px-3 py-1.5">103–125°F</td>
              <td className="px-3 py-1.5 text-muted-foreground">
                Danger: exhaustion likely; stroke possible
              </td>
            </tr>
            <tr className="border-t border-border bg-red-200">
              <td className="px-3 py-1.5">Over 52°C</td>
              <td className="px-3 py-1.5">Over 125°F</td>
              <td className="px-3 py-1.5 text-muted-foreground">
                Extreme danger: heat stroke highly likely
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={callout}>
        Drink water, take cool breaks, reduce peak-heat activity, wear light
        clothing, and never leave children or pets in vehicles. Suspected heat
        stroke needs emergency care. Local official guidance takes precedence.
      </div>

      <h2 id="hi-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...HEAT_INDEX_FAQS]} />
      </div>
    </article>
  );
}
