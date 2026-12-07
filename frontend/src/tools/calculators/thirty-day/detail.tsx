import type { ToolPageDetail } from '@/tools/page-detail';
import { ThirtyDayGuideArticle } from './ThirtyDayGuideArticle';
import { THIRTY_DAY_FAQS, THIRTY_DAY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find the date 30 days before or after any date, with include-end counting and optional working days.',
  asideAriaLabel: 'Interactive 30 Day Calculator',
  tocItems: THIRTY_DAY_TOC_ITEMS,
  GuideArticle: ThirtyDayGuideArticle,
  faqs: THIRTY_DAY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

