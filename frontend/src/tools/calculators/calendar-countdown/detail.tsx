import type { ToolPageDetail } from '@/tools/page-detail';
import { CalendarCountdownGuideArticle } from './CalendarCountdownGuideArticle';
import {
  CALENDAR_COUNTDOWN_FAQS,
  CALENDAR_COUNTDOWN_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Count calendar days between two dates using UTC date-only arithmetic.',
  asideAriaLabel: 'Interactive Calendar Countdown Calculator',
  tocItems: CALENDAR_COUNTDOWN_TOC_ITEMS,
  GuideArticle: CalendarCountdownGuideArticle,
  faqs: CALENDAR_COUNTDOWN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

