import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FD_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function FuelDistanceGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Fuel Distance Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Estimate how far a vehicle can travel from a known fuel quantity and
          fuel efficiency. Convert among km/L, US mpg, Imperial mpg, and L/100
          km, then optionally estimate trip fuel cost from pump price
          (denomination only—no live FX).
        </p>
      </section>

      <section id="how-to-calculate-fuel-distance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate the fuel distance?
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>Distance</strong> = Fuel quantity × Fuel efficiency
          </p>
          <p>
            <strong>D<sub>km</sub></strong> = Q<sub>L</sub> × E<sub>km/L</sub>
          </p>
          <p>
            <strong>D<sub>mi</sub></strong> = D<sub>km</sub> ÷ 1.609344
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: 25 miles per US gallon and 10 US gallons → 250 miles. Units
          must be compatible before multiplying; this calculator normalizes to
          liters and km/L first.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I use the fuel distance calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the vehicle’s fuel efficiency.</li>
          <li>Select km/L, mpg (US), mpg (Imperial), or L/100 km.</li>
          <li>Enter the available fuel quantity.</li>
          <li>Select L, US gal, or Imperial gal.</li>
          <li>Read the calculated distance; switch km ↔ mi as needed.</li>
          <li>Optionally open Trip cost calculation for a price estimate.</li>
        </ol>
      </section>

      <section id="how-to-calculate-cost" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate cost in the fuel distance calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter efficiency and fuel quantity.</li>
          <li>Review the estimated distance.</li>
          <li>Expand Trip cost calculation.</li>
          <li>Enter fuel price and choose per liter or per gallon.</li>
          <li>Read the estimated total fuel cost for that quantity.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>Trip cost</strong> = Fuel quantity (L) × Price per liter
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
              href="/tools/fuel-consumption-calculator"
              className="text-primary hover:underline"
            >
              Fuel Consumption Calculator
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

      <section id="fuel-distance-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...FD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
