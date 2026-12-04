import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DASI_FAQS } from './content';

export function DasiGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">What Is DASI?</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The Duke Activity Status Index (DASI) estimates functional capacity
          from twelve self-reported activities (Hlatky et al., 1989). It is an
          educational estimate, not a cardiopulmonary diagnosis.
        </p>
      </section>

      <section id="formula" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className="my-3 space-y-1 rounded-xl border border-border bg-brand-softTeal/40 p-4 font-mono text-xs text-accent sm:text-sm">
          <p>DASI = Σ weights for Yes answers (max 58.2)</p>
          <p>VO₂peak = 0.43 × DASI + 9.6</p>
          <p>METs = VO₂peak / 3.5</p>
        </div>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Answer Yes or No for each of the 12 activities.</li>
          <li>Leave Select if unanswered — that is not No.</li>
          <li>Read DASI, estimated VO₂peak, and METs.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...DASI_FAQS]} />
      </section>
    </article>
  );
}
