import type { ToolPageDetail } from '@/tools/page-detail';
import { CaratWeightGuideArticle } from './CaratWeightGuideArticle';
import { CW_FAQS, CW_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate diamond carat weight from shape and dimensions, with grams and optional girdle/culet adjustments.',
  asideAriaLabel: 'Interactive Carat Weight Calculator',
  tocItems: CW_TOC_ITEMS,
  GuideArticle: CaratWeightGuideArticle,
  faqs: CW_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

