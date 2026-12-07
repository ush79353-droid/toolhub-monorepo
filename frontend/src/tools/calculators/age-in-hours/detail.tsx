import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeInHoursGuideArticle } from './AgeInHoursGuideArticle';
import { AGE_IN_HOURS_FAQS, AGE_IN_HOURS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how many hours you have lived from your date of birth to any reference date.',
  asideAriaLabel: 'Interactive Age in Hours Calculator',
  tocItems: AGE_IN_HOURS_TOC_ITEMS,
  GuideArticle: AgeInHoursGuideArticle,
  faqs: AGE_IN_HOURS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

