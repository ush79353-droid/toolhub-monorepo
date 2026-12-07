import type { ToolPageDetail } from '@/tools/page-detail';
import { DiamondWeightGuideArticle } from './DiamondWeightGuideArticle';
import { DW_FAQS, DW_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate diamond carat weight from shape, length/width or diameter, depth, and optional girdle correction factors.',
  asideAriaLabel: 'Interactive Diamond Weight Calculator',
  tocItems: DW_TOC_ITEMS,
  GuideArticle: DiamondWeightGuideArticle,
  faqs: DW_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

