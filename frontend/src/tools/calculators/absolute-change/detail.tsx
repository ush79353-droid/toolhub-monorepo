import type { ToolPageDetail } from '@/tools/page-detail';
import { AbsoluteChangeGuideArticle } from './AbsoluteChangeGuideArticle';
import { AC_FAQS, AC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find the signed change between an initial value and a final value with X = b − a, plus direction and magnitude.',
  asideAriaLabel: 'Interactive Absolute Change Calculator',
  tocItems: AC_TOC_ITEMS,
  GuideArticle: AbsoluteChangeGuideArticle,
  faqs: AC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
