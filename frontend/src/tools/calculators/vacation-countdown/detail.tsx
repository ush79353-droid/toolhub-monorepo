import type { ToolPageDetail } from '@/tools/page-detail';
import { VacationCountdownGuideArticle } from './VacationCountdownGuideArticle';
import {
  VACATION_COUNTDOWN_FAQS,
  VACATION_COUNTDOWN_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Count exactly how many days, hours, minutes, and seconds remain until your vacation begins.',
  asideAriaLabel: 'Interactive Vacation Countdown Calculator',
  tocItems: VACATION_COUNTDOWN_TOC_ITEMS,
  GuideArticle: VacationCountdownGuideArticle,
  faqs: VACATION_COUNTDOWN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

