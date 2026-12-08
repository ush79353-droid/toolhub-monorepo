import type { ToolPageDetail } from '@/tools/page-detail';
import { MolarityGuideArticle } from './MolarityGuideArticle';
import { MOLARITY_FAQS, MOLARITY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Provide any three of mass, molecular weight, volume, and concentration to solve the fourth molarity equation value.',
  asideAriaLabel: 'Interactive Molarity Calculator',
  tocItems: MOLARITY_TOC_ITEMS,
  GuideArticle: MolarityGuideArticle,
  faqs: MOLARITY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
