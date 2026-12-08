import type { ToolPageDetail } from '@/tools/page-detail';
import { VegetableYieldGuideArticle } from './VegetableYieldGuideArticle';
import { VEGETABLE_YIELD_FAQS, VEGETABLE_YIELD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate vegetable harvest and garden bed size from crop spacing.',
  asideAriaLabel: 'Interactive Vegetable Yield Calculator',
  tocItems: VEGETABLE_YIELD_TOC,
  GuideArticle: VegetableYieldGuideArticle,
  faqs: VEGETABLE_YIELD_FAQS,
  countryRules: null,
};
