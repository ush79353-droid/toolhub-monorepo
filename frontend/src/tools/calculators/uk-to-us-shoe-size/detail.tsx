import type { ToolPageDetail } from '@/tools/page-detail';
import { UkToUsShoeGuideArticle } from './UkToUsShoeGuideArticle';
import { UKUS_FAQS, UKUS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert UK shoe sizes to US men’s and women’s sizes—or start from foot length—with separate adult and kids charts.',
  asideAriaLabel: 'Interactive UK to US Shoe Size Converter',
  tocItems: UKUS_TOC_ITEMS,
  GuideArticle: UkToUsShoeGuideArticle,
  faqs: UKUS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

