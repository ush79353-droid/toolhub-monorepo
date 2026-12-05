import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateAtLeastOneDrop,
  calculateRequiredRuns,
  formatProbabilityPercent,
} from './calculation';
import { DROP_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const p = 0.01;
const n = 100;
const atLeast = calculateAtLeastOneDrop(p, n);
const need50 = calculateRequiredRuns(p, 0.5)!;

export function DropChanceGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Drop Chance Calculator estimates how likely you are to receive an
          item at least once after many independent attempts, given a per-attempt
          drop rate. Rare items often need far more tries than a naive “1 in N
          means N tries” intuition suggests.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/poker-odds-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Poker Odds Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/dating-theory-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Dating Theory Calculator
          </Link>
          .
        </div>
      </section>

      <section id="dc-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why is it so helpful?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Under a standard independent model, each attempt has the same chance
          p. More attempts raise the cumulative chance of at least one success,
          but never guarantee a drop unless p = 100%. Games like Minecraft or
          Old School RuneScape often feel “due” after N kills—probability says
          otherwise.
        </p>
      </section>

      <section id="dc-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the drop chance calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the item&apos;s drop chance as a percent or 1-in-N.</li>
          <li>Enter the number of runs (attempts).</li>
          <li>Optionally set a target cumulative chance (e.g. 50%).</li>
          <li>Review P(at least one), P(none), and expected drops.</li>
        </ol>
      </section>

      <section id="dc-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Drop chance formula
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">
            P(at least one) = 1 − (1 − p)^n
          </p>
          <p>
            It is easier to compute the chance of missing every time,
            (1−p)^n, then subtract from 1. Expected drops = n × p.
          </p>
          <p>
            Example: p = 1%, n = 100 → ≈{' '}
            {formatProbabilityPercent(atLeast)}%. Required for ≥50%: {need50}{' '}
            attempts.
          </p>
        </div>
      </section>

      <section id="dc-osrs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          OSRS drop chance calculator — example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Hypothetical: a 1-in-100 boss drop (p = 0.01). After 100 kills,
          P(at least one) ≈ {formatProbabilityPercent(atLeast)}%—not 100%.
          Boss loot, rare tables, and pity mechanics (if any) can change the
          real model; treat this as an independent Bernoulli illustration.
        </p>
      </section>

      <section id="dc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DROP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
