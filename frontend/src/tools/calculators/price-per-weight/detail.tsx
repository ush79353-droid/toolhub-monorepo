import type { ToolPageDetail } from '@/tools/page-detail';
import { PricePerWeightGuideArticle } from './PricePerWeightGuideArticle';
import { PPW_FAQS, PPW_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate price per gram, kilogram, pound, or ounce. Compare two products and find the better unit price instantly.',
  asideAriaLabel: 'Interactive Price per Weight Calculator',
  tocItems: PPW_TOC_ITEMS,
  GuideArticle: PricePerWeightGuideArticle,
  faqs: PPW_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

