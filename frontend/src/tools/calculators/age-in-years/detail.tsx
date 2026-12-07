import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeInYearsGuideArticle } from './AgeInYearsGuideArticle';
import { AGE_IN_YEARS_FAQS, AGE_IN_YEARS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate chronological age in years, months, and days from a date of birth and reference date.',
  asideAriaLabel: 'Interactive Age in Years Calculator',
  tocItems: AGE_IN_YEARS_TOC_ITEMS,
  GuideArticle: AgeInYearsGuideArticle,
  faqs: AGE_IN_YEARS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
