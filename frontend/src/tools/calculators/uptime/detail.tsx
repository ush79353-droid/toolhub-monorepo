import type { ToolPageDetail } from '@/tools/page-detail';
import { UptimeGuideArticle } from './UptimeGuideArticle';
import { UP_FAQS, UP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert an availability percentage into daily, weekly, monthly, and yearly uptime or downtime—with clear 30-day month and 365-day year conventions.',
  asideAriaLabel: 'Interactive Uptime Calculator',
  tocItems: UP_TOC_ITEMS,
  GuideArticle: UptimeGuideArticle,
  faqs: UP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

