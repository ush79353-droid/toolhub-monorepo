import type { ToolPageDetail } from '@/tools/page-detail';
import { DateCountdownGuideArticle } from './DateCountdownGuideArticle';
import { DATE_COUNTDOWN_FAQS, DATE_COUNTDOWN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the time between two dates, including days, hours, minutes, and seconds.',
  asideAriaLabel: 'Interactive Date Countdown Calculator',
  tocItems: DATE_COUNTDOWN_TOC_ITEMS,
  GuideArticle: DateCountdownGuideArticle,
  faqs: DATE_COUNTDOWN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

