import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AHI_FAQS } from './content';

export function AhiGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">What Is AHI?</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The Apnea-Hypopnea Index (AHI) summarizes how often breathing is
          interrupted or reduced during sleep. It counts apneas (pauses) and
          hypopneas (shallow breathing) and expresses them as events per hour of
          sleep. It is a sleep-study metric, not a stand-alone diagnosis.
        </p>
      </section>

      <section id="scale" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">OSA — AHI Scale</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>&lt; 5: Normal range</li>
          <li>5 – &lt; 15: Mild sleep apnea</li>
          <li>15 – &lt; 30: Moderate sleep apnea</li>
          <li>≥ 30: Severe sleep apnea</li>
        </ul>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          These adult educational bands follow commonly cited AASM / clinical
          thresholds for obstructive sleep apnea severity on overnight studies.
          Pediatric cut-points differ and are not shown here.
        </p>
      </section>

      <section id="formula" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Calculate AHI</h2>
        <div className="my-3 space-y-1 rounded-xl border border-border bg-brand-softTeal/40 p-4 font-mono text-xs text-accent sm:text-sm">
          <p>AHI = (apneas + hypopneas) ÷ sleep hours</p>
          <p>sleep hours = hours + minutes ÷ 60</p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Example: 20 apneas + 10 hypopneas over 6 hours → AHI = 5 events/hour
          (mild band). Source overview:{' '}
          <a
            href="https://www.ncbi.nlm.nih.gov/books/NBK563147/"
            className="text-primary underline-offset-2 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            NCBI Bookshelf NBK563147
          </a>
          .
        </p>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Enter whole-number apnea and hypopnea episode counts.</li>
          <li>Enter actual sleep time as hours and minutes (0–59).</li>
          <li>Read AHI in events/hour and the adult educational band.</li>
          <li>Use Reload calculator to clear all fields.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...AHI_FAQS]} />
      </section>
    </article>
  );
}
