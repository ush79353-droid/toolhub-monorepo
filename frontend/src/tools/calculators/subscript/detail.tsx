import type { ToolPageDetail } from '@/tools/page-detail';
import { SubscriptGuideArticle } from './SubscriptGuideArticle';
import { SUB_FAQS, SUB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert text into Unicode subscript characters for formulas and chemistry—plus a complementary superscript section for exponents.',
  asideAriaLabel: 'Interactive Subscript Generator',
  tocItems: SUB_TOC_ITEMS,
  GuideArticle: SubscriptGuideArticle,
  faqs: SUB_FAQS,
  countryRules: null,
};
