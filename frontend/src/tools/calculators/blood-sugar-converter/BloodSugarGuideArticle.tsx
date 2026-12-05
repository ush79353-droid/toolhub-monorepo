import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BLOOD_SUGAR_FAQS } from './content';

export function BloodSugarGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          What Is This Converter?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Convert blood glucose between milligrams per deciliter (mg/dL) and
          millimoles per liter (mmol/L). This is a unit converter only — not a
          clinical interpretation tool.
        </p>
      </section>

      <section id="formula" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">Conversion Formula</h2>
        <div className="my-3 space-y-1 rounded-xl border border-border bg-brand-softTeal/40 p-4 font-mono text-xs text-accent sm:text-sm">
          <p>mg/dL = mmol/L × 18.018</p>
          <p>mmol/L = mg/dL ÷ 18.018</p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Example: 100 mg/dL ≈ 5.55 mmol/L.
        </p>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Enter glucose or converted glucose — the other field updates.</li>
          <li>Switch units; the underlying amount is preserved.</li>
          <li>Use Reload calculator to clear fields.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...BLOOD_SUGAR_FAQS]} />
      </section>
    </article>
  );
}
