import type { ToolPageDetail } from '@/tools/page-detail';
import { EuToUsShoeGuideArticle } from './EuToUsShoeGuideArticle';
import { EUUS_FAQS, EUUS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert EU shoe sizes to US men’s and women’s sizes—or start from foot length—with separate adult and kids charts.',
  asideAriaLabel: 'Interactive EU to US Shoe Size Calculator',
  tocItems: EUUS_TOC_ITEMS,
  GuideArticle: EuToUsShoeGuideArticle,
  faqs: EUUS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

