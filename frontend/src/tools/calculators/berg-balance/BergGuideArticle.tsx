import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BERG_FAQS } from './content';

export function BergGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          What Is the Berg Balance Scale?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The Berg Balance Scale (BBS) is a 14-item observational measure of
          functional balance. Each task is scored 0–4 for a total of 0–56.
          Higher scores indicate better performance.
        </p>
      </section>

      <section id="scoring" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Score</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Demonstrate each task, then choose the option that best matches the
          observed performance. Do not total the score until all 14 items are
          complete. Reference overview:{' '}
          <a
            href="https://www.sralab.org/rehabilitation-measures/berg-balance-scale"
            className="text-primary underline-offset-2 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Shirley Ryan AbilityLab — Berg Balance Scale
          </a>
          .
        </p>
      </section>

      <section id="interpretation" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">Interpretation</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>41–56 — commonly discussed as low fall risk</li>
          <li>21–40 — commonly discussed as medium fall risk</li>
          <li>0–20 — commonly discussed as high fall risk</li>
        </ul>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          These bands are educational context for older-adult literature and are
          not a diagnosis of fall risk.
        </p>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Score each of the 14 tasks from 0 to 4.</li>
          <li>Read the Berg total (0–56) and educational band.</li>
          <li>Use Reload calculator to clear all selections.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...BERG_FAQS]} />
      </section>
    </article>
  );
}
