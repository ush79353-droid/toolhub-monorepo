import type { ToolPageDetail } from '@/tools/page-detail';
import { HoursAndMinutesGuideArticle } from './HoursAndMinutesGuideArticle';
import { HM_FAQS, HM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add multiple hours-and-minutes entries, get a normalized total, and convert time units with the free Hours and Minutes Calculator.',
  asideAriaLabel: 'Interactive Hours and Minutes Calculator',
  tocItems: HM_TOC_ITEMS,
  GuideArticle: HoursAndMinutesGuideArticle,
  faqs: HM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

