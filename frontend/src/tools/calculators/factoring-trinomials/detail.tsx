import type { ToolPageDetail } from '@/tools/page-detail';
import { FactoringTrinomialsGuideArticle } from './FactoringTrinomialsGuideArticle';
import { FT_FAQS, FT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Factor ax² + bx + c with automatic AC / inspection / perfect-square methods, steps, and expansion checks.',
  asideAriaLabel: 'Interactive Factoring Trinomials Calculator',
  tocItems: FT_TOC_ITEMS,
  GuideArticle: FactoringTrinomialsGuideArticle,
  faqs: FT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
