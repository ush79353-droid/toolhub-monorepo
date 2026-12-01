import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  buildVaccineQueueFaqs,
} from '../vaccine-queue-archive/createRegionModule';
import { regionById } from '../vaccine-queue-archive/regions';

const REGION_ID = 'northern_ireland' as const;
const region = regionById(REGION_ID);
const FAQS = buildVaccineQueueFaqs(REGION_ID);

export function VaccineQueueNorthernIrelandGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="priority" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          {region.tocPriorityLabel}
        </h2>
        <p>
          Early COVID-19 vaccination in {region.displayName} used priority
          groups defined by local public-health authorities. Those initial
          queues have ended.
        </p>
      </section>
      <section id="conditions" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Underlying medical conditions
        </h2>
        <p>
          Historical priority lists often included age and clinical risk
          factors. Current eligibility is set by{' '}
          {region.officialAuthorityLabel}.
        </p>
      </section>
      <section id="how" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          How to use the vaccine queue calculator for {region.displayName}?
        </h2>
        <p>
          This page is archival. It no longer estimates queue position or
          delivery dates. Consult{' '}
          <a
            href={region.officialAuthorityUrl}
            className="font-medium text-primary underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {region.officialAuthorityLabel}
          </a>{' '}
          for current vaccine information.
        </p>
      </section>
      <section id="vq-faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQs</h2>
        <FAQAccordion items={[...FAQS]} />
      </section>
    </div>
  );
}
