import type { ToolPageDetail } from '@/tools/page-detail';
import { WeightGuideArticle } from './WeightGuideArticle';
import { WEIGHT_FAQS, WEIGHT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'This calculator can convert values between the common weight and mass units. Enter a value, choose the original unit and destination unit, then calculate.',
  asideAriaLabel: 'Interactive Weight Calculator',
  tocItems: WEIGHT_TOC_ITEMS,
  GuideArticle: WeightGuideArticle,
  faqs: WEIGHT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
