import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateSimpleTaktTime,
  convertTimeToSeconds,
  formatNum,
} from './calculation';
import { TAKT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const sec = convertTimeToSeconds(3, 'hours');
const takt = calculateSimpleTaktTime(sec, 500)!;

export function TaktTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Takt time helps manufacturers sync production with customer demand by
          answering how often a finished unit should leave the line within
          available productive time.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/reorder-point-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Reorder Point
          </Link>
          {' · '}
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
          .
        </div>
      </section>

      <section id="takt-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is takt time?</h2>
        <p className="mt-3 text-muted-foreground">
          Takt time is the required production interval per unit (or batch) to
          meet demand in a period. It is the target pace—not the measured cycle
          time of a machine or operator. Actual cycle time should be equal to or
          faster than takt to avoid falling behind demand.
        </p>
      </section>

      <section id="takt-history" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          History of the takt time concept
        </h2>
        <p className="mt-3 text-muted-foreground">
          The German word <em>Takt</em> evokes rhythm and timing. The idea of
          synchronizing work to a beat became central in lean manufacturing and
          the Toyota Production System, where production is paced to customer
          demand rather than maximum machine speed alone.
        </p>
      </section>

      <section id="takt-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Takt time formula</h2>
        <div className={formulaBox}>
          <p className="font-medium">
            Takt Time = Available Production Time ÷ Consumer Demand
          </p>
          <p>
            Use productive time after breaks. For batches, also compute time per
            batch = available time ÷ ⌈demand ÷ batch size⌉—distinct from takt
            per unit.
          </p>
        </div>
      </section>

      <section id="takt-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate takt time using our calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Simple</strong> — enter available
            time and demand; result is time per unit.
          </li>
          <li>
            <strong className="text-accent">Batch</strong> — add batch size;
            review takt per unit and per batch (ceil batch count).
          </li>
          <li>
            <strong className="text-accent">Weekly</strong> — enter daily hours,
            break hours, working days, and weekly demand.
          </li>
        </ol>
      </section>

      <section id="takt-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Takt time calculation example
        </h2>
        <p className="mt-3 text-muted-foreground">
          A donut shop needs 500 donuts in three productive hours.
        </p>
        <div className={formulaBox}>
          <p>
            3 × 60 × 60 = {formatNum(sec)} seconds; {formatNum(sec)} ÷ 500 ={' '}
            {formatNum(takt)} seconds per donut.
          </p>
          <p>
            Produce about one donut every {formatNum(takt)} seconds to meet
            demand if the full three hours are productive. Keep cycle time ≤
            takt.
          </p>
        </div>
      </section>

      <section id="takt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...TAKT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
