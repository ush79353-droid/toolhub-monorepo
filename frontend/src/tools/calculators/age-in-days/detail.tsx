import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeInDaysGuideArticle } from './AgeInDaysGuideArticle';
import { AGE_IN_DAYS_FAQS, AGE_IN_DAYS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate your exact age in days from your date of birth to any reference date.',
  asideAriaLabel: 'Interactive Age in Days Calculator',
  tocItems: AGE_IN_DAYS_TOC_ITEMS,
  GuideArticle: AgeInDaysGuideArticle,
  faqs: AGE_IN_DAYS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

