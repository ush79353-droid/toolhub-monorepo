import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, PROVIDER_NOTE } from './types';
import { MILEAGE_FAQS } from './content';

const related = [
  { slug: 'gas-mileage-calculator', label: 'Gas Mileage Calculator' },
  { slug: 'fuel-cost-calculator', label: 'Fuel Cost Calculator' },
  { slug: 'mpg-calculator', label: 'MPG Calculator' },
  { slug: 'drive-time-calculator', label: 'Drive Time Calculator' },
] as const;

export function MileageGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="mileage-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Mileage Calculator
        </h2>
        <p className="mt-3">
          Use this mileage calculator to determine travel distance in miles and
          kilometers and approximate time by car between two locations. Driving
          time estimates may vary with traffic, road restrictions, and route
          selection.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="mileage-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How driving mileage is calculated
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Resolve From and To with Nominatim geocoding (coordinates).</li>
          <li>Request an OSRM driving route between those coordinates.</li>
          <li>
            Convert route meters: miles = meters ÷ 1609.344; km = meters ÷
            1000.
          </li>
          <li>Format duration from route seconds into hours and minutes.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{PROVIDER_NOTE}</p>
        <div className="mt-4 rounded-xl border border-border bg-muted/30 px-4 py-3">
          <p className="text-sm font-semibold text-accent">Related</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {related.slice(0, 2).map((item) => (
              <Link
                key={item.slug}
                href={`/tools/${item.slug}`}
                className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-sm font-medium text-sky-800 hover:bg-sky-100"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="mileage-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MILEAGE_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
