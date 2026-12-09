import type { ToolPageDetail } from '@/tools/page-detail';
import { DoublingTimeGuideArticle } from './DoublingTimeGuideArticle';
import { DBL_FAQS, DBL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find how long it takes for a quantity to double at a constant growth rate — or reverse-solve the rate from a known doubling time.',
  asideAriaLabel: 'Interactive Doubling Time Calculator',
  tocItems: DBL_TOC_ITEMS,
  GuideArticle: DoublingTimeGuideArticle,
  faqs: DBL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
