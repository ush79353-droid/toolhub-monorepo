import type { ToolPageDetail } from '@/tools/page-detail';
import { MonthsBetweenTwoDatesGuideArticle } from './MonthsBetweenTwoDatesGuideArticle';
import { MBTD_FAQS, MBTD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate completed and fractional calendar months between two dates—with an optional inclusive end date.',
  asideAriaLabel: 'Interactive Months Between Two Dates Calculator',
  tocItems: MBTD_TOC_ITEMS,
  GuideArticle: MonthsBetweenTwoDatesGuideArticle,
  faqs: MBTD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

