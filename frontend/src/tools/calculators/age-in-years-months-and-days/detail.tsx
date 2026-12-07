import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeInYearsMonthsAndDaysGuideArticle } from './AgeInYearsMonthsAndDaysGuideArticle';
import { AGE_YMD_FAQS, AGE_YMD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate exact chronological age in years, months, and days from a date of birth and reference date.',
  asideAriaLabel:
    'Interactive Age in Years, Months, and Days Calculator',
  tocItems: AGE_YMD_TOC_ITEMS,
  GuideArticle: AgeInYearsMonthsAndDaysGuideArticle,
  faqs: AGE_YMD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

