import type { ToolPageDetail } from '@/tools/page-detail';
import { DecimalGuideArticle } from './DecimalGuideArticle';
import { DEC_FAQS, DEC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add, subtract, multiply, and divide decimals with scaled-integer accuracy — plus round, convert, and place values.',
  asideAriaLabel: 'Interactive Decimal Calculator',
  tocItems: DEC_TOC_ITEMS,
  GuideArticle: DecimalGuideArticle,
  faqs: DEC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
