import type { ToolPageDetail } from '@/tools/page-detail';
import { DayOfTheYearGuideArticle } from './DayOfTheYearGuideArticle';
import { DOY_FAQS, DOY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find out what day of the year it is for any date. Calculate the day number, days remaining, and leap-year information instantly.',
  asideAriaLabel: 'Interactive Day of the Year Calculator',
  tocItems: DOY_TOC_ITEMS,
  GuideArticle: DayOfTheYearGuideArticle,
  faqs: DOY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

