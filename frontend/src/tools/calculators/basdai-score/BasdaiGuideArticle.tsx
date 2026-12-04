import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BASDAI_FAQS } from './content';

export function BasdaiGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">What Is BASDAI?</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The Bath Ankylosing Spondylitis Disease Activity Index (BASDAI) is a
          six-question patient-reported measure of disease activity over the past
          week. It covers fatigue, spinal pain, peripheral joint pain/swelling,
          entheseal discomfort, and morning stiffness (severity and duration).
        </p>
      </section>

      <section id="formula" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          How BASDAI Is Calculated
        </h2>
        <div className="my-3 space-y-1 rounded-xl border border-border bg-brand-softTeal/40 p-4 font-mono text-xs text-accent sm:text-sm">
          <p>BASDAI = (Q1 + Q2 + Q3 + Q4 + (Q5 + Q6) / 2) / 5</p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Source: Garrett et al., Journal of Rheumatology, 1994. Each answer is
          0–10; the result is also on a 0–10 scale.
        </p>
      </section>

      <section id="interpretation" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">Interpretation</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>&lt; 4 — commonly discussed as lower disease activity</li>
          <li>≥ 4 — commonly discussed as higher / suboptimal control</li>
        </ul>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          These thresholds are educational context only and do not diagnose
          active disease or authorize treatment changes.
        </p>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Rate each of the six items for the past week (0–10).</li>
          <li>Read the BASDAI score once all items are answered.</li>
          <li>Use Reload calculator to clear selections.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...BASDAI_FAQS]} />
      </section>
    </article>
  );
}
