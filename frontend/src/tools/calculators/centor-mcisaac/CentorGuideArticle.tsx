import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CENTOR_FAQS } from './content';

export function CentorGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          What Is the McIsaac Score?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The modified Centor (McIsaac) score estimates the likelihood of group A
          streptococcal pharyngitis from clinical findings plus age. It is a
          prediction rule for education — not a diagnosis or treatment order.
        </p>
      </section>

      <section id="scoring" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How Scoring Works</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>+1 fever ≥ 38 °C</li>
          <li>+1 tonsillar exudates or swelling</li>
          <li>+1 tender anterior cervical nodes</li>
          <li>+1 absence of cough</li>
          <li>Age 3–14 +1; 15–44 0; ≥45 −1</li>
        </ul>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Answer Yes/No for each clinical criterion.</li>
          <li>Select the age band.</li>
          <li>Read the total (−1 to 5) and educational band note.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...CENTOR_FAQS]} />
      </section>
    </article>
  );
}
