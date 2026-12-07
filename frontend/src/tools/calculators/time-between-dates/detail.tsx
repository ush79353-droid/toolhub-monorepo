import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeBetweenDatesGuideArticle } from './TimeBetweenDatesGuideArticle';
import { TBD_FAQS, TBD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the time between two dates in days, weeks, months, years, or working days—with optional end-date inclusion.',
  asideAriaLabel: 'Interactive Time Between Dates Calculator',
  tocItems: TBD_TOC_ITEMS,
  GuideArticle: TimeBetweenDatesGuideArticle,
  faqs: TBD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

