import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EASI_FAQS } from './content';

export function EasiGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">What Is EASI?</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The Eczema Area and Severity Index scores four body regions by area
          involvement and four clinical signs. Totals range from 0 to 72.
        </p>
      </section>

      <section id="formula" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          How EASI Is Calculated
        </h2>
        <div className="my-3 space-y-1 rounded-xl border border-border bg-brand-softTeal/40 p-4 font-mono text-xs text-accent sm:text-sm">
          <p>severity = redness + thickness + scratching + lichenification</p>
          <p>contribution = area × severity × region factor</p>
          <p>EASI = Σ contributions</p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Age ≥8 factors: head/neck 0.1, trunk 0.3, upper limbs 0.2, lower limbs
          0.4. Under 8: 0.2, 0.3, 0.2, 0.3.
        </p>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Select age group.</li>
          <li>For each region, set area (0–6) and four signs (0–3).</li>
          <li>Read the total EASI score (0–72).</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...EASI_FAQS]} />
      </section>
    </article>
  );
}
