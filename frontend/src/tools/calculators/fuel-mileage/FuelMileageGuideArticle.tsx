import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FM_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function FuelMileageGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Fuel Mileage Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Calculate vehicle fuel mileage from distance traveled and fuel used.
          Convert among km/L, mi/L, US mpg, Imperial mpg, and L/100 km, then
          optionally estimate fuel consumption and trip cost (denomination
          only—no live FX).
        </p>
      </section>

      <section id="what-is-fuel-mileage" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is fuel mileage and how to calculate it?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Fuel mileage (fuel economy) is the distance a vehicle travels per unit
          of fuel consumed—kilometers per liter, miles per liter, or miles per
          gallon. It describes efficiency as distance ÷ fuel used.
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Fuel Mileage</strong> = Distance Traveled ÷ Fuel Used
          </p>
          <p>
            <strong>km/L</strong> = Distance (km) ÷ Fuel (L)
          </p>
          <p>
            <strong>US MPG</strong> = Distance (mi) ÷ Fuel (US gal)
          </p>
          <p>
            <strong>Imperial MPG</strong> = Distance (mi) ÷ Fuel (Imperial gal)
          </p>
          <p>
            <strong>L/100 km</strong> = Fuel (L) ÷ Distance (km) × 100
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: a vehicle travels 500 km using 25 liters → 500 ÷ 25 ={' '}
          <strong>20 km/L</strong>. Fuel consumption is the inverse idea (fuel
          per distance), often shown as L/100 km.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the distance traveled.</li>
          <li>Select kilometers or miles.</li>
          <li>Enter the amount of fuel used.</li>
          <li>Select liters, US gallons, or Imperial gallons.</li>
          <li>Review the calculated fuel mileage.</li>
          <li>Change the output unit if required (km/L, MPG, L/100 km).</li>
          <li>
            Expand Fuel cost and consumption to estimate expenses and
            consumption rates.
          </li>
        </ol>
      </section>

      <section id="related-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/fuel-cost-calculator"
              className="text-primary hover:underline"
            >
              Fuel Cost Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/fuel-consumption-calculator"
              className="text-primary hover:underline"
            >
              Fuel Consumption Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/fuel-distance-calculator"
              className="text-primary hover:underline"
            >
              Fuel Distance Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/mpg-calculator"
              className="text-primary hover:underline"
            >
              MPG Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="how-to-calculate-fuel-mileage" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate fuel mileage?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Determine the total distance traveled.</li>
          <li>Determine the total amount of fuel consumed.</li>
          <li>Divide distance by fuel used.</li>
          <li>Convert the result into the required unit.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Example: Distance 420 km, fuel 30 L → 420 ÷ 30 ={' '}
            <strong>14 km/L</strong>
          </p>
          <p>
            <strong>Fuel Cost</strong> = Fuel Used × Price per Fuel Unit
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Distance-per-fuel (mileage) and fuel-per-distance (consumption)
          describe the same efficiency inversely—do not confuse reciprocal
          conversions.
        </p>
      </section>

      <section id="fuel-mileage-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...FM_FAQS]} />
        </div>
      </section>
    </article>
  );
}
