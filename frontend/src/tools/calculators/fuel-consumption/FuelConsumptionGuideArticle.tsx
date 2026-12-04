import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FC_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function FuelConsumptionGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Fuel Consumption Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Estimate vehicle fuel consumption and fuel economy from distance and
          fuel used—or convert between L/100 km, km/L, US mpg, and Imperial mpg.
          Optional trip cost uses your pump price (denomination only; no live FX).
        </p>
      </section>

      <section id="what-is-fuel-consumption" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is fuel consumption?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Fuel consumption is how much fuel a vehicle uses over a distance,
          commonly expressed as liters per 100 kilometers (L/100 km). Fuel
          economy is the inverse idea—kilometers per liter or miles per gallon.
          Higher MPG (or km/L) is better; lower L/100 km is better. Driving
          conditions strongly influence both.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the fuel consumption of a vehicle
        </h2>
        <p className="mt-3 text-muted-foreground">
          Measure distance traveled and fuel used, then apply:
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Fuel consumption (L/100 km)</strong> = Fuel used (L) ÷
            Distance (km) × 100
          </p>
          <p>
            <strong>Fuel economy (km/L)</strong> = Distance (km) ÷ Fuel used (L)
          </p>
          <p>
            <strong>US mpg</strong> ≈ 235.214583 ÷ L/100 km
          </p>
          <p>
            <strong>Imperial mpg</strong> ≈ 282.480936 ÷ L/100 km
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: 1,000 km and 75 L → (75÷1000)×100 ={' '}
          <strong className="text-accent">7.5 L/100 km</strong>, or 13.333… km/L
          (≈ 31.36 US mpg / ≈ 37.66 Imperial mpg).
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Understanding fuel economy units
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>L/100 km — common metric consumption (lower is better).</li>
          <li>km/L — metric economy (higher is better).</li>
          <li>US mpg — miles per US gallon (~3.785 L).</li>
          <li>Imperial mpg — miles per Imperial gallon (~4.546 L).</li>
        </ul>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this fuel consumption calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter distance traveled and choose km, mi, or m.</li>
          <li>Enter fuel used and choose L, US gal, or Imperial gal.</li>
          <li>Review fuel economy and fuel consumption (or enter either directly).</li>
          <li>Expand Trip cost, enter fuel price and currency symbol.</li>
          <li>Read estimated fuel required and trip cost.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>Trip fuel cost</strong> = Fuel required (L) × Price per liter
          </p>
        </div>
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
              href="/tools/mpg-calculator"
              className="text-primary hover:underline"
            >
              MPG Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/mpg-to-l100-km-converter"
              className="text-primary hover:underline"
            >
              MPG to L/100 km Converter
            </Link>
          </li>
        </ul>
      </section>

      <section id="fuel-consumption-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...FC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
