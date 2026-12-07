import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeGuideArticle } from './AgeGuideArticle';
import { AGE_FAQS, AGE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate your exact age in years, months, and days using your date of birth and any selected date—plus totals, next birthday, and optional zodiac.',
  asideAriaLabel: 'Interactive Age Calculator',
  tocItems: AGE_TOC_ITEMS,
  GuideArticle: AgeGuideArticle,
  faqs: AGE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

