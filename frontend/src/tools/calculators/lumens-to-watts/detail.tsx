import type { ToolPageDetail } from '@/tools/page-detail';
import { LumensToWattsGuideArticle } from './LumensToWattsGuideArticle';
import { LUMENS_TO_WATTS_FAQS, LUMENS_TO_WATTS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert lumens to watts or watts to lumens with luminous efficacy, compare LED and conventional bulbs at equal brightness, and estimate electricity use and savings.',
  asideAriaLabel: 'Interactive Lumens to Watts Calculator',
  tocItems: LUMENS_TO_WATTS_TOC_ITEMS,
  GuideArticle: LumensToWattsGuideArticle,
  faqs: LUMENS_TO_WATTS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

