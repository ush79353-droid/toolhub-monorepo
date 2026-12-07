import type { ToolPageDetail } from '@/tools/page-detail';
import { DayCountdownGuideArticle } from './DayCountdownGuideArticle';
import { DAY_COUNTDOWN_FAQS, DAY_COUNTDOWN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the number of days between two dates with our free Day Countdown Calculator.',
  asideAriaLabel: 'Interactive Day Countdown Calculator',
  tocItems: DAY_COUNTDOWN_TOC_ITEMS,
  GuideArticle: DayCountdownGuideArticle,
  faqs: DAY_COUNTDOWN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

