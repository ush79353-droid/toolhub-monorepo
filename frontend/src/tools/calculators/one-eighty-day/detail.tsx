import type { ToolPageDetail } from '@/tools/page-detail';
import { OneEightyDayGuideArticle } from './OneEightyDayGuideArticle';
import { ONE_EIGHTY_DAY_FAQS, ONE_EIGHTY_DAY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find the date 180 days before or after any date, with include-end counting and optional working days.',
  asideAriaLabel: 'Interactive 180 Day Calculator',
  tocItems: ONE_EIGHTY_DAY_TOC_ITEMS,
  GuideArticle: OneEightyDayGuideArticle,
  faqs: ONE_EIGHTY_DAY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

