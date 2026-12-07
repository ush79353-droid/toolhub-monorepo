import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeInMonthsGuideArticle } from './AgeInMonthsGuideArticle';
import { AGE_IN_MONTHS_FAQS, AGE_IN_MONTHS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate your completed calendar age in months from your date of birth to any reference date.',
  asideAriaLabel: 'Interactive Age in Months Calculator',
  tocItems: AGE_IN_MONTHS_TOC_ITEMS,
  GuideArticle: AgeInMonthsGuideArticle,
  faqs: AGE_IN_MONTHS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

