import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PIZZA_TIP_FAQS } from './content';
import { DELIVERY_TIP_BOOST_PERCENT, SERVICE_OPTIONS } from './tip-policy';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function PizzaTipGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Pizza Tip Calculator helps you pick a tip for pizza delivery or
          pickup, see the total with tip, and optionally split the bill equally.
          Suggestions depend on service quality and whether the pizza is
          delivered. Tipping customs differ by place—use the numbers as planning
          guidelines, not universal rules.
        </p>
      </section>

      <section id="pt-tip-def" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Tip definition</h2>
        <p className="mt-3 text-muted-foreground">
          A tip (gratuity) is an extra payment that recognizes service—delivery
          drivers, restaurant servers, or other staff who prepared or brought
          your food. It is usually a percentage of the pre-tip bill, though some
          people tip a flat amount. Practices vary by country, restaurant policy,
          and delivery arrangement.
        </p>
      </section>

      <section id="pt-how-much" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How much to tip pizza delivery?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Delivery tips often reflect service quality, distance, weather, order
          size, and local norms. Restaurant or pickup tips focus more on in-store
          service. This calculator’s documented policy:
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Service</th>
                <th className="px-3 py-2 font-semibold">Base tip</th>
              </tr>
            </thead>
            <tbody>
              {SERVICE_OPTIONS.map((s) => (
                <tr key={s.id} className="border-t border-border">
                  <td className="px-3 py-2">{s.label}</td>
                  <td className="px-3 py-2 tabular-nums">{s.basePercent}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Delivery adds a fixed +{DELIVERY_TIP_BOOST_PERCENT} percentage points
          on top of the service base (for example, Good + delivery = 18%). Pickup
          / dine-in uses the base only.
        </div>
        <div className={formulaBox}>
          <p>Tip amount = Bill × (Tip % ÷ 100)</p>
          <p>Total = Bill + Tip amount</p>
          <p>Cost per person = Total ÷ Number of people (equal split)</p>
        </div>
      </section>

      <section id="pt-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our pizza tip calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the number of people eating.</li>
          <li>Enter the total pizza bill and currency label.</li>
          <li>Choose the service quality.</li>
          <li>Indicate whether the pizza is being delivered.</li>
          <li>Review the recommended tip.</li>
          <li>
            Keep Nah to use the recommendation, or Sure! to enter a custom %.
          </li>
          <li>Choose whether to split the payment equally.</li>
          <li>Review the total and per-person amounts.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Results update automatically when inputs change. Custom tip percentages
          are not overwritten when you change service or delivery.
        </p>
      </section>

      <section id="pt-concerning" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Concerning pizza</h2>
        <p className="mt-3 text-muted-foreground">
          Sharing large pies, delivery fees (separate from tips), and equal bill
          splits all affect what each person pays. Delivery charges on the receipt
          are not the same as a tip—this calculator tips on the bill amount you
          enter. For a general gratuity tool, see the related calculator below.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/gratuity-calculator"
              className="text-primary hover:underline"
            >
              Gratuity Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="pt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PIZZA_TIP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
