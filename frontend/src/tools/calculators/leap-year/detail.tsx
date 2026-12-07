import type { ToolPageDetail } from '@/tools/page-detail';
import { LeapYearGuideArticle } from './LeapYearGuideArticle';
import { LY_FAQS, LY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Check whether any year is a leap year, count leap years in a range, and find the next leap year with Gregorian rules.',
  asideAriaLabel: 'Interactive Leap Year Calculator',
  tocItems: LY_TOC_ITEMS,
  GuideArticle: LeapYearGuideArticle,
  faqs: LY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

