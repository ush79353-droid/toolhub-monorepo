import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeInMinutesGuideArticle } from './AgeInMinutesGuideArticle';
import { AGE_IN_MINUTES_FAQS, AGE_IN_MINUTES_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how many minutes you have lived from your date of birth to any reference date.',
  asideAriaLabel: 'Interactive Age in Minutes Calculator',
  tocItems: AGE_IN_MINUTES_TOC_ITEMS,
  GuideArticle: AgeInMinutesGuideArticle,
  faqs: AGE_IN_MINUTES_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

