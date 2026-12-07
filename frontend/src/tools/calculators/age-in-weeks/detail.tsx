import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeInWeeksGuideArticle } from './AgeInWeeksGuideArticle';
import { AGE_IN_WEEKS_FAQS, AGE_IN_WEEKS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate your age in weeks from your date of birth to any reference date.',
  asideAriaLabel: 'Interactive Age in Weeks Calculator',
  tocItems: AGE_IN_WEEKS_TOC_ITEMS,
  GuideArticle: AgeInWeeksGuideArticle,
  faqs: AGE_IN_WEEKS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

