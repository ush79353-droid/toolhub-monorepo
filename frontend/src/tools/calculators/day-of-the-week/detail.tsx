import type { ToolPageDetail } from '@/tools/page-detail';
import { DayOfTheWeekGuideArticle } from './DayOfTheWeekGuideArticle';
import { DOW_FAQS, DOW_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Select any Gregorian date and see which weekday it falls on—instantly, timezone-safe.',
  asideAriaLabel: 'Interactive Day of the Week Calculator',
  tocItems: DOW_TOC_ITEMS,
  GuideArticle: DayOfTheWeekGuideArticle,
  faqs: DOW_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

