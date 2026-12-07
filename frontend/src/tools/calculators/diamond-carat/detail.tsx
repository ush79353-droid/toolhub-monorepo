import type { ToolPageDetail } from '@/tools/page-detail';
import { DiamondCaratGuideArticle } from './DiamondCaratGuideArticle';
import { DIAMOND_CARAT_FAQS, DIAMOND_CARAT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate diamond carat weight from shape, length, width, and depth with our free Diamond Carat Calculator.',
  asideAriaLabel: 'Interactive Diamond Carat Calculator',
  tocItems: DIAMOND_CARAT_TOC_ITEMS,
  GuideArticle: DiamondCaratGuideArticle,
  faqs: DIAMOND_CARAT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

