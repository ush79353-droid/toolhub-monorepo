import type { ToolPageDetail } from '@/tools/page-detail';
import { CountHoursGuideArticle } from './CountHoursGuideArticle';
import { COUNT_HOURS_FAQS, COUNT_HOURS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add multiple time values in hours, minutes, and seconds to calculate your total duration.',
  asideAriaLabel: 'Interactive Count Hours Calculator',
  tocItems: COUNT_HOURS_TOC_ITEMS,
  GuideArticle: CountHoursGuideArticle,
  faqs: COUNT_HOURS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

