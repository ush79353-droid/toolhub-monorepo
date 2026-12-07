import type { ToolPageDetail } from '@/tools/page-detail';
import { HoursGuideArticle } from './HoursGuideArticle';
import { HOURS_FAQS, HOURS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate hours between two times, add hours, convert time units, and find weekly working hours with this free Hours Calculator.',
  asideAriaLabel: 'Interactive Hours Calculator',
  tocItems: HOURS_TOC_ITEMS,
  GuideArticle: HoursGuideArticle,
  faqs: HOURS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

