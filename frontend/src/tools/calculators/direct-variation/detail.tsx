import type { ToolPageDetail } from '@/tools/page-detail';
import { DirectVariationGuideArticle } from './DirectVariationGuideArticle';
import { DV_FAQS, DV_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve y = kx for any missing variable — with a live line graph through the origin.',
  asideAriaLabel: 'Interactive Direct Variation Calculator',
  tocItems: DV_TOC_ITEMS,
  GuideArticle: DirectVariationGuideArticle,
  faqs: DV_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
