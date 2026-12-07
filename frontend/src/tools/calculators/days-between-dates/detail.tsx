import type { ToolPageDetail } from '@/tools/page-detail';
import { DaysBetweenDatesGuideArticle } from './DaysBetweenDatesGuideArticle';
import {
  DAYS_BETWEEN_DATES_FAQS,
  DAYS_BETWEEN_DATES_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the time between two dates with our free Days Between Dates Calculator.',
  asideAriaLabel: 'Interactive Days Between Dates Calculator',
  tocItems: DAYS_BETWEEN_DATES_TOC_ITEMS,
  GuideArticle: DaysBetweenDatesGuideArticle,
  faqs: DAYS_BETWEEN_DATES_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

