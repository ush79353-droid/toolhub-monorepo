import type { ToolPageDetail } from '@/tools/page-detail';
import { CalendarGuideArticle } from './CalendarGuideArticle';
import { CAL_FAQS, CAL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate a date by adding or subtracting days, weeks, months, and years. Find future and past dates quickly using our free online calendar calculator.',
  asideAriaLabel: 'Interactive Calendar Calculator',
  tocItems: CAL_TOC_ITEMS,
  GuideArticle: CalendarGuideArticle,
  faqs: CAL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

