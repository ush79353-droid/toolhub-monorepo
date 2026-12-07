import type { ToolPageDetail } from '@/tools/page-detail';
import { BirthdayCountdownGuideArticle } from './BirthdayCountdownGuideArticle';
import {
  BIRTHDAY_COUNTDOWN_FAQS,
  BIRTHDAY_COUNTDOWN_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Count down to a birthday date and time in days, hours, minutes, and seconds.',
  asideAriaLabel: 'Interactive Birthday Countdown Calculator',
  tocItems: BIRTHDAY_COUNTDOWN_TOC_ITEMS,
  GuideArticle: BirthdayCountdownGuideArticle,
  faqs: BIRTHDAY_COUNTDOWN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

