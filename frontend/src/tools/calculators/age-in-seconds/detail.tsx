import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeInSecondsGuideArticle } from './AgeInSecondsGuideArticle';
import { AGE_IN_SECONDS_FAQS, AGE_IN_SECONDS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate elapsed age in seconds from your date of birth to any reference date.',
  asideAriaLabel: 'Interactive Age in Seconds Calculator',
  tocItems: AGE_IN_SECONDS_TOC_ITEMS,
  GuideArticle: AgeInSecondsGuideArticle,
  faqs: AGE_IN_SECONDS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

