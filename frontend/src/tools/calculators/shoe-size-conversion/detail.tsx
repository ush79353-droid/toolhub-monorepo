import type { ToolPageDetail } from '@/tools/page-detail';
import { ShoeSizeGuideArticle } from './ShoeSizeGuideArticle';
import { SHOE_SIZE_FAQS, SHOE_SIZE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert men’s, women’s, and children’s shoe sizes between US, UK, EU, and JP/CM systems using foot length and verified charts.',
  asideAriaLabel: 'Interactive Shoe Size Conversion Calculator',
  tocItems: SHOE_SIZE_TOC_ITEMS,
  GuideArticle: ShoeSizeGuideArticle,
  faqs: SHOE_SIZE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

