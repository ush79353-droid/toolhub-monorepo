import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BEIGHTON_FAQS } from './content';

export function BeightonGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          What Is the Beighton Score?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The Beighton score is a nine-point screen of joint hypermobility based
          on five examination maneuvers (four of them scored separately on each
          side). It is educational and does not replace a clinical assessment.
        </p>
      </section>

      <section id="maneuvers" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">The Nine Maneuvers</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Palms flat on the floor with knees straight (1)</li>
          <li>Little-finger passive extension beyond 90° — left and right (1 each)</li>
          <li>Thumb apposition to the forearm — left and right (1 each)</li>
          <li>Elbow hyperextension beyond 10° — left and right (1 each)</li>
          <li>Knee hyperextension beyond 10° — left and right (1 each)</li>
        </ul>
      </section>

      <section id="interpretation" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">Interpretation</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          A total of 4 or more is often discussed as suggesting generalized
          joint hypermobility in adults, but cut-offs vary by age and by the
          clinical criteria in use. This page does not diagnose hypermobility
          spectrum disorder or Ehlers–Danlos syndromes.
        </p>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>For each maneuver, choose Yes (1) or No (0).</li>
          <li>Leave Select if unanswered — that is not the same as No.</li>
          <li>Read the 0–9 total once all nine are answered.</li>
          <li>Use Reload calculator to clear answers.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...BEIGHTON_FAQS]} />
      </section>
    </article>
  );
}
