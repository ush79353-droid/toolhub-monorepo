import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateGasMileage, formatMileage } from './calculation';
import { GAS_MILEAGE_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const card =
  'mt-3 rounded-xl border border-border bg-muted/15 px-4 py-3 text-sm text-accent';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';
const ol = 'mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground';

const metricEx = calculateGasMileage({
  tab: 'metric',
  currentOdometer: 18900,
  previousOdometer: 18300,
  distanceUnit: 'km',
  fuelAdded: 50,
  fuelUnit: 'L',
  fuelPrice: 1,
});

const usEx = calculateGasMileage({
  tab: 'us',
  currentOdometer: 12000,
  previousOdometer: 11700,
  distanceUnit: 'mi',
  fuelAdded: 10,
  fuelUnit: 'us_gal',
  fuelPrice: null,
});

export function GasMileageGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <div className={card}>
        <p className="font-medium text-accent">Worked examples</p>
        <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-xs">
          {usEx.breakdown}
        </pre>
        <p className="mt-2 text-xs text-muted-foreground">
          → {formatMileage(usEx.primaryValue)} {usEx.primaryUnit}
        </p>
        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-xs">
          {metricEx.breakdown}
        </pre>
        <p className="mt-2 text-xs text-muted-foreground">
          → {formatMileage(metricEx.primaryValue)} {metricEx.primaryUnit}
        </p>
      </div>

      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/fuel-cost-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Fuel Cost Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/mileage-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Mileage Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/gas-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Gas Calculator
        </Link>
      </div>

      <h2 id="gm-improve" className={h2}>
        How to Improve Gas Mileage?
      </h2>
      <p className={p}>
        Carpooling, public transportation, walking, or bicycling are the best
        options for maximum fuel efficiency. When driving is necessary, these
        tips help stretch each tank.
      </p>
      <ol className={ol}>
        <li>
          <strong className="text-accent">Drive a fuel-efficient vehicle.</strong>{' '}
          Compare official fuel-economy ratings before buying. See the U.S.
          Department of Energy fuel economy resources for model comparisons.
        </li>
        <li>
          <strong className="text-accent">Tires.</strong> Keep tires at the
          manufacturer-recommended pressure, check alignment, and inspect
          regularly—underinflation raises rolling resistance and fuel use.
        </li>
        <li>
          <strong className="text-accent">Maintain efficient speeds.</strong>{' '}
          Higher speeds increase aerodynamic drag. Drive smoothly within speed
          limits; cruise control can help on flat highways when appropriate.
        </li>
        <li>
          <strong className="text-accent">Don&apos;t be aggressive.</strong>{' '}
          Hard acceleration and braking burn more fuel. Accelerate smoothly,
          brake gradually, and anticipate traffic.
        </li>
        <li>
          <strong className="text-accent">Keep vehicles in good shape.</strong>{' '}
          Follow maintenance schedules, use the correct oil, replace dirty air
          filters when needed, and fix faults that hurt efficiency.
        </li>
        <li>
          <strong className="text-accent">Remove unnecessary weight.</strong>{' '}
          Extra luggage, unused gear, and roof cargo increase energy demand.
        </li>
        <li>
          <strong className="text-accent">Roll up the windows.</strong> Open
          windows and external carriers can increase drag at higher speeds; the
          effect depends on speed and vehicle design.
        </li>
        <li>
          <strong className="text-accent">Air conditioning.</strong> A/C uses
          engine power. Balance comfort with efficiency based on weather, speed,
          and vehicle type.
        </li>
      </ol>
      <p className={p}>
        Better fuel economy lowers operating cost and emissions. Track fill-ups
        with this calculator to see how habits and maintenance change results.
      </p>

      <h2 id="gm-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...GAS_MILEAGE_FAQS]} />
      </div>
    </article>
  );
}
