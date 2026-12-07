import type { ToolPageDetail } from '@/tools/page-detail';
import { LrinecGuideArticle } from './LrinecGuideArticle';
import { LRINEC_FAQS, LRINEC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Wong LRINEC laboratory score for necrotizing soft-tissue infection risk — educational screening with limited rule-out value.',
  asideAriaLabel: 'Interactive LRINEC Score Calculator',
  tocItems: LRINEC_TOC_ITEMS,
  GuideArticle: LrinecGuideArticle,
  faqs: LRINEC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

