import { FAQAccordion } from '@/components/shared/FAQAccordion';
import Link from 'next/link';
import { SOCIAL_DISTANCING_FAQS } from './content';
import { RELATED_SIR_HREF, RELATED_SIR_LABEL } from './types';

export function SocialDistancingCoronavirusGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What is COVID-19?
        </h2>
        <p>
          COVID-19 is the disease caused by SARS-CoV-2. Early in the pandemic,
          community measures such as physical distancing were used to reduce
          close-contact transmission while vaccines and treatments were still
          being developed.
        </p>
      </section>

      <section id="prevent" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          How social distancing helped
        </h2>
        <p>
          Keeping distance, limiting gatherings, and reducing indoor crowding
          lowered contact rates. Those tactics are historical context now; this
          page no longer runs a distancing scenario model.
        </p>
      </section>

      <section id="archive" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Why this calculator is retired
        </h2>
        <p>
          Live social distancing controls were retired after the acute pandemic
          period. For epidemic teaching math, see the{' '}
          <Link
            href={RELATED_SIR_HREF}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            {RELATED_SIR_LABEL}
          </Link>
          .
        </p>
      </section>

      <section id="sd-faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQs</h2>
        <FAQAccordion items={[...SOCIAL_DISTANCING_FAQS]} />
      </section>
    </div>
  );
}
