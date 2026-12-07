import type { ToolPageDetail } from '@/tools/page-detail';
import { YearsBetweenTwoDatesGuideArticle } from './YearsBetweenTwoDatesGuideArticle';
import { YBTD_FAQS, YBTD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate decimal years between two dates using calendar days ÷ 365.25—plus completed years, days, weeks, and months.',
  asideAriaLabel: 'Interactive Years Between Two Dates Calculator',
  tocItems: YBTD_TOC_ITEMS,
  GuideArticle: YearsBetweenTwoDatesGuideArticle,
  faqs: YBTD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

