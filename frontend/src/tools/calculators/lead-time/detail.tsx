import type { ToolPageDetail } from '@/tools/page-detail';
import { LeadTimeGuideArticle } from './LeadTimeGuideArticle';
import { LEAD_TIME_FAQS, LEAD_TIME_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate manufacturing, order, and supply chain lead times with time-unit conversion, business-day calendars, completion estimates, and reduction analysis.',
  asideAriaLabel: 'Interactive Lead Time Calculator',
  tocItems: LEAD_TIME_TOC_ITEMS,
  GuideArticle: LeadTimeGuideArticle,
  faqs: LEAD_TIME_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

