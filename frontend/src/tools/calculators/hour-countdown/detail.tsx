import type { ToolPageDetail } from '@/tools/page-detail';
import { HourCountdownGuideArticle } from './HourCountdownGuideArticle';
import { HC_FAQS, HC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how many hours are between two dates and times—total hours, days, minutes, and seconds.',
  asideAriaLabel: 'Interactive Hour Countdown Calculator',
  tocItems: HC_TOC_ITEMS,
  GuideArticle: HourCountdownGuideArticle,
  faqs: HC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

