import type { ToolPageDetail } from '@/tools/page-detail';
import { AddDaysGuideArticle } from './AddDaysGuideArticle';
import { ADD_DAYS_FAQS, ADD_DAYS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add or subtract any number of days from a date, or measure exact calendar and working-day spans.',
  asideAriaLabel: 'Interactive Add Days Calculator',
  tocItems: ADD_DAYS_TOC_ITEMS,
  GuideArticle: AddDaysGuideArticle,
  faqs: ADD_DAYS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

