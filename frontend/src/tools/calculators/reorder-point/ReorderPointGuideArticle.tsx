import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateReorderPointFromDays, formatReorderResult } from './calculation';
import { ROP_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const exact = calculateReorderPointFromDays(4, 3, 6, 10);
const items = formatReorderResult(exact);

export function ReorderPointGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Knowing when to reorder inventory helps prevent stockouts without
          overstocking. This calculator combines basic coverage, safety stock,
          supplier lead time, and daily sales into a reorder threshold in items.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/cbm-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            CBM Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/dimensional-weight-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Dimensional Weight
          </Link>
          {' · '}
          <Link
            href="/tools/freight-class-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Freight Class
          </Link>
          .
        </div>
      </section>

      <section id="rop-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the reorder point?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A reorder point is the on-hand inventory level that should trigger a
          replenishment order so stock lasts through lead time, with optional
          safety coverage for uncertainty. Accurate reorder points reduce both
          stockouts and excess inventory.
        </p>
      </section>

      <section id="rop-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the reorder point calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Basic stock</strong> — normal
            coverage in days of demand.
          </li>
          <li>
            <strong className="text-accent">Safety stock</strong> — extra buffer
            days.
          </li>
          <li>
            <strong className="text-accent">Lead time</strong> — days until a
            new order arrives.
          </li>
          <li>
            <strong className="text-accent">Unit sales</strong> — average units
            sold per day.
          </li>
          <li>
            Read the <strong className="text-accent">reorder point</strong> in
            items (rounded up).
          </li>
        </ol>
      </section>

      <section id="rop-how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the reorder point for inventory?
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">
            Standard: Reorder Point = Safety Stock + Lead Time Demand
          </p>
          <p className="font-medium">
            This calculator: ROP = (Basic + Safety + Lead) days × Daily unit
            sales
          </p>
          <p>
            When basic stock is expressed as normal coverage days, adding those
            days to safety and lead time is equivalent to converting each
            coverage block to units and summing once—do not double-count.
          </p>
        </div>
      </section>

      <section id="rop-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Worked example</h2>
        <p className="mt-3 text-muted-foreground">
          A shop sells 10 bottles per day. Basic stock 4 days, safety stock 3
          days, lead time 6 days.
        </p>
        <div className={formulaBox}>
          <p>
            ROP = (4 + 3 + 6) × 10 = {exact} → display {items} items (ceil).
          </p>
          <p>
            Place a replenishment order when inventory reaches about {items}{' '}
            items, assuming demand and lead time stay consistent. The result is
            a threshold—not an automatic purchase order.
          </p>
        </div>
      </section>

      <section id="rop-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...ROP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
