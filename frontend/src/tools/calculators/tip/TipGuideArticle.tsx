import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TIP_FAQS, TYPICAL_TIPS } from './content';
import { WorldTippingMap } from './WorldTippingMap';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm';

export function TipGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/percentage-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Percentage Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/discount-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Discount Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/sales-tax-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Sales Tax Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/vat-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          VAT Calculator
        </Link>
      </div>

      <h2 id="tip-what" className={h2}>
        What is a tip or gratuity?
      </h2>
      <p className={p}>
        A tip or gratuity is an extra sum of money paid to certain service
        workers for a provided service. Practices differ across countries and
        industries—restaurants, food delivery, hotels, transportation, personal
        services, and tourism.
      </p>
      <p className={p}>
        Depending on local customs, tipping may be expected, optional, or
        uncommon. Always consider the setting before deciding how much to leave.
      </p>

      <h2 id="tip-customs" className={h2}>
        Tipping customs around the world
      </h2>
      <p className={p}>
        Customs vary widely. In some places a percentage tip is expected; in
        others a service charge is included; elsewhere tipping is optional or
        unusual. Restaurant, hotel, and transportation norms can differ even
        within the same country.
      </p>

      <h2 id="tip-map" className={h2}>
        World tipping map
      </h2>
      <WorldTippingMap className="mt-4" />

      <h2 id="tip-services" className={h2}>
        Typical Tips by Service
      </h2>
      <p className={p}>
        General U.S.-oriented guidelines—not universal rules. Adjust for local
        customs and service quality.
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <thead className="bg-muted/50 text-accent">
            <tr>
              <th className="px-3 py-2 font-semibold">Services</th>
              <th className="px-3 py-2 font-semibold">Typical Tip</th>
            </tr>
          </thead>
          <tbody>
            {TYPICAL_TIPS.map((row) => (
              <tr key={row.service} className="border-t border-border">
                <td className="px-3 py-2 text-accent">{row.service}</td>
                <td className="px-3 py-2 text-muted-foreground">{row.tip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="tip-related" className={h2}>
        Related calculators
      </h2>
      <ul className={ul}>
        <li>
          <Link
            href="/tools/percentage-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Percentage Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/discount-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Discount Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/sales-tax-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            Sales Tax Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/vat-calculator"
            className="font-medium text-sky-700 underline-offset-2 hover:underline"
          >
            VAT Calculator
          </Link>
        </li>
      </ul>

      <h2 id="tip-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TIP_FAQS]} />
      </div>
    </article>
  );
}
