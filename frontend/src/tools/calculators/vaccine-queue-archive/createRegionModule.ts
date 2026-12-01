import type { ToolPageDetail } from '@/tools/page-detail';
import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { regionById, type VaccineQueueRegionId } from './regions';

export function buildVaccineQueueToc(
  regionId: VaccineQueueRegionId,
): readonly TableOfContentsItem[] {
  const region = regionById(regionId);
  return [
    { id: 'priority', label: region.tocPriorityLabel },
    { id: 'conditions', label: 'Underlying medical conditions' },
    {
      id: 'how',
      label: `How to use the vaccine queue calculator for ${region.displayName}?`,
    },
    { id: 'vq-faq', label: 'FAQs' },
  ];
}

export function buildVaccineQueueFaqs(
  regionId: VaccineQueueRegionId,
): readonly FAQItem[] {
  const region = regionById(regionId);
  return [
    {
      question: `Can I still check my ${region.displayName} vaccine queue position?`,
      answer: `No. The initial COVID-19 vaccination priority queue for ${region.displayName} has ended. Contact ${region.officialAuthorityLabel} for current vaccine information.`,
    },
  ];
}

export function buildVaccineQueueDetail(
  regionId: VaccineQueueRegionId,
  GuideArticle: ToolPageDetail['GuideArticle'],
): ToolPageDetail {
  const region = regionById(regionId);
  return {
    subtitleLead: `Archived ${region.displayName} COVID-19 vaccine queue — initial rollout priority lists have ended.`,
    asideAriaLabel: `Vaccine Queue Calculator for ${region.displayName} archival notice`,
    tocItems: buildVaccineQueueToc(regionId),
    GuideArticle,
    faqs: buildVaccineQueueFaqs(regionId),
    countryRules: null,
  };
}
