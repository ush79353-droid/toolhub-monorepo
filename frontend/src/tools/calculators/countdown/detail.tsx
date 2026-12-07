import type { ToolPageDetail } from '@/tools/page-detail';
import { CountdownGuideArticle } from './CountdownGuideArticle';
import { COUNTDOWN_FAQS, COUNTDOWN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the time difference between two dates in days, hours, minutes, and seconds.',
  asideAriaLabel: 'Interactive Countdown Calculator',
  tocItems: COUNTDOWN_TOC_ITEMS,
  GuideArticle: CountdownGuideArticle,
  faqs: COUNTDOWN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

