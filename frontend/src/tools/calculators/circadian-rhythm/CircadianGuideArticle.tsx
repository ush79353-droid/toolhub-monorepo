import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CIRCADIAN_FAQS } from './content';

export function CircadianGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          What Is a Circadian Rhythm?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Circadian rhythms are roughly 24-hour biological cycles that influence
          sleep and wake. This page keeps the Circadian Rhythm Calculator name
          while making clear that the math here is sleep-cycle timing, not a
          phase measurement.
        </p>
      </section>

      <section id="how-calc" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          How This Calculator Works
        </h2>
        <div className="my-3 space-y-1 rounded-xl border border-border bg-brand-softTeal/40 p-4 font-mono text-xs text-accent sm:text-sm">
          <p>bedtime = wake − latency − Σ(cycle lengths)</p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Default latency 15 minutes; default cycle 90 minutes. Suggestions for
          3–6 complete cycles are shown.
        </p>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Set fall-asleep latency (default 15 minutes).</li>
          <li>Enter target wake time as HH:MM.</li>
          <li>Optionally enable custom cycle lengths.</li>
          <li>Read suggested bedtimes for 3–6 cycles.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...CIRCADIAN_FAQS]} />
      </section>
    </article>
  );
}
